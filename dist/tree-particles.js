function createTreeParticles(art, bulbs) {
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
  const sparks = [];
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
      particles.push(particle);
      if ((warm || snow || ornament) && glint > .84 && random() < .19) {
        sparks.push({x, y, color, speed: .63 + random() * .37, phase: random() * 2 * Math.PI});
      }
    }
  }
  if (particles.length < 300) return null;

  return function drawParticles(ctx, seconds, motion) {
    const blend = Math.min(1, seconds / 1.25);
    const wave = motion ? Math.sin(Math.PI * blend) : 0;
    const shimmer = motion ? Math.min(1, Math.max(0, (4 - seconds) / 1.8)) : 0;
    for (const particle of particles) {
      const {x, y, phase, radius, alpha, color, sway, lift} = particle;
      const beat = Math.sin(phase + seconds * 2.7);
      ctx.globalAlpha = Math.min(1, blend * alpha * (1 + .18 * beat * shimmer));
      ctx.fillStyle = colors[color];
      ctx.beginPath();
      ctx.arc(x + wave * sway + beat * shimmer * 1.6, y - lift * wave, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    if (motion) {
      const fade = Math.max(0, Math.sin(Math.PI * Math.min(1, seconds / 3)));
      for (const spark of sparks) {
        const step = seconds * spark.speed;
        const x = spark.x + Math.sin(spark.phase + step) * step * 22;
        const y = spark.y - step * 54;
        ctx.fillStyle = colors[spark.color];
        ctx.globalAlpha = fade * (.54 + .3 * Math.sin(spark.phase + step * 4));
        ctx.beginPath();
        ctx.arc(x, y, 2.5 - step * .4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  };
}
