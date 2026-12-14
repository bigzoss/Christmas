function createTreeParticles(art, bulbs, lamp) {
  const sampleSize = 250;
  const sample = document.createElement('canvas');
  sample.width = sample.height = sampleSize;
  const source = sample.getContext('2d', {willReadFrequently: true});
  if (!source) return null;
  source.drawImage(art, 0, 0, sampleSize, sampleSize);
  const pixels = source.getImageData(0, 0, sampleSize, sampleSize).data;

  // Limit the sample to the painted branches and trunk, outside the moon and snowbank.
  const silhouette = new Path2D('M 497 97 L 554 151 525 158 585 187 557 209 636 227 607 255 673 288 626 304 700 348 658 383 759 433 720 455 683 476 795 557 745 581 801 611 750 648 844 700 803 737 748 755 858 819 824 855 700 869 531 874 552 934 459 939 461 880 254 878 113 835 160 794 200 765 137 727 180 685 240 658 164 612 234 579 191 552 270 513 213 481 290 446 247 405 326 370 299 323 356 282 342 256 405 224 373 200 444 162 Z');
  const colors = [
    '#4e7c68', '#84b99b', '#b3d8bc', '#effbf4',
    '#eaa65c', '#ffdb8c', '#fff2bd', '#ee9083'
  ];
  const particles = [];

  let seed = 1224;
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  for (let row = 100; row < 940; row += 7) {
    for (let column = 130; column < 865; column += 7) {
      const x = column + random() * 7;
      const y = row + random() * 7;
      if (!source.isPointInPath(silhouette, x, y)) continue;
      const index = 4 * (Math.floor(y / 4) * sampleSize + Math.floor(x / 4));
      const r = pixels[index], g = pixels[index + 1], b = pixels[index + 2];
      const brightness = .27 * r + .6 * g + .13 * b;
      if ((b > g * 1.09 && r < g * .91) || (brightness < 44 && random() < .68)) continue;

      const ornament = r > 50 && r > g * 1.23 && r > b * 1.22;
      const snow = b > r && brightness > 99;
      const warm = !ornament && bulbs.some(bulb => Math.hypot(bulb.x - x, bulb.y - y) < 43);
      const glint = random();
      let color = brightness > 85 ? 2 : brightness > 59 ? 1 : 0;
      if (snow && glint > .58) color = 3;
      if (warm) color = glint > .91 ? 6 : glint > .33 ? 5 : 4;
      if (ornament) color = 7;
      const particle = {
        x, y, color, alpha: .48 + .47 * glint,
        radius: (warm ? 1.55 : 1.25) + 2.2 * glint * glint,
        phase: random() * 2 * Math.PI,
        lift: (10 + random() * 28) * (.6 + y / 1600),
        sway: (x - 500) * (.045 + random() * .055)
      };
      // Give each painted needle depth within its tier of branches.
      const extent = y > 879 ? 45 : (y - 90) * .45 + 27;
      const depth = Math.sqrt(Math.max(0, extent ** 2 - (x - 498) ** 2));
      particle.z = depth * Math.sin(random() * Math.PI * 2);
      particles.push(particle);
    }
  }
  if (particles.length < 300) return null;
  const lights = Array.from({length: 142}, (_, i) => {
    const t = i / 142, a = t * Math.PI * 9 - .48;
    const r = 340 * (1 - t) ** .89;
    return {x: r * Math.sin(a), z: r * Math.cos(a), y: 824 - 715 * t, a};
  });
  const flakes = Array.from({length: 80}, () => [1000 * random(), 1000 * random(), 1 + random() * 2]);
  return function drawParticles(ctx, seconds, motion, angle, scatter, flare) {
    const blend = Math.min(1, seconds / 1.25);
    const wave = motion ? Math.sin(Math.PI * blend) : 0;
    const c = Math.cos(angle), s = Math.sin(angle);
    ctx.fillStyle = '#fff8e7';
    for (const [x, y, size] of flakes) {
      ctx.globalAlpha = .18 * size;
      ctx.fillRect(x + 10 * Math.sin(y + seconds), (y + seconds * size * 9) % 1000, size, size);
    }
    for (const p of particles) {
      const dx = p.x - 498, z = p.z * c - dx * s;
      const beat = motion ? Math.sin(p.phase + seconds * 2.7) : 0;
      const spread = scatter * p.lift * 6;
      const x = 498 + dx * c + p.z * s + wave * p.sway + spread * Math.cos(p.phase);
      const y = p.y - p.lift * wave + spread * Math.sin(p.phase);
      const r = p.radius * (1 + z / 1050);
      ctx.globalAlpha = Math.min(1, blend * p.alpha * (.88 + z / 1150 + .19 * beat));
      ctx.fillStyle = colors[p.color];
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    for (const l of lights) {
      const z = l.z * c - l.x * s;
      ctx.globalAlpha = (z < 0 ? .14 : .94) * (1 - scatter * .76);
      const x = 498 + (l.x * c + l.z * s) * (1 + scatter);
      const y = l.y + z * .09 + scatter * 145 * Math.sin(l.a * 23);
      const size = 62 + 13 * Math.sin(l.a * 11 + seconds * 2);
      ctx.drawImage(lamp, x - size / 2, y - size / 2, size, size);
    }
    if (flare < 1) {
      ctx.globalAlpha = 1 - flare;
      for (let i = 0; i < 56; i++) {
        const a = i * 2.4, r = (70 + i * 4) * Math.sqrt(flare);
        ctx.drawImage(lamp, 477 + r * Math.cos(a), 55 + r * Math.sin(a) + 185 * flare ** 2, 42, 42);
      }
    }
    ctx.globalAlpha = 1;
  };
}
