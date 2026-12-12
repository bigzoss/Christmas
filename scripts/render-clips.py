"""Render the short motion panels from the comic's existing artwork."""
from argparse import ArgumentParser
from pathlib import Path
import math
import random
import shutil
import subprocess

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
RAW_ASSETS = ROOT / "raw-assets"
ASSETS = ROOT / "dist" / "assets"
SIZE = (840, 560)
WIDTH, HEIGHT = SIZE
FPS = 30
Y, X = np.mgrid[0:HEIGHT, 0:WIDTH].astype(np.float32)
Y /= HEIGHT - 1
X /= WIDTH - 1


def smooth(start, end, value):
    t = np.clip((value - start) / (end - start), 0, 1)
    return t * t * (3 - 2 * t)


def asset_path(name):
    raw = RAW_ASSETS / name
    return raw if raw.exists() else ASSETS / name


def read(name, tile=None):
    with Image.open(asset_path(name)) as image:
        if tile is not None:
            width, height = image.width // 2, image.height // 2
            left, top = (tile % 2) * width, (tile // 2) * height
            image = image.crop((left, top, left + width, top + height))
        return image.convert("RGB").resize(SIZE, Image.Resampling.LANCZOS)


def camera(image, zoom=1, dx=0, dy=0, angle=0):
    if (zoom, dx, dy, angle) == (1, 0, 0, 0):
        return image
    theta = math.radians(angle)
    a, b = math.cos(theta) / zoom, math.sin(theta) / zoom
    cx, cy = WIDTH / 2, HEIGHT / 2
    return image.transform(
        SIZE,
        Image.Transform.AFFINE,
        (a, b, cx + dx - a * cx - b * cy,
         -b, a, cy + dy + b * cx - a * cy),
        Image.Resampling.BICUBIC,
    )


def image_from(array):
    return Image.fromarray(np.uint8(np.clip(array, 0, 255)))


rng = random.Random(1224)
flakes = [(rng.uniform(0, WIDTH), rng.uniform(0, HEIGHT), rng.uniform(.6, 2.2),
           rng.uniform(.65, 1.25)) for _ in range(65)]


def blown_snow(image, time, strength):
    layer = Image.new("RGBA", SIZE)
    draw = ImageDraw.Draw(layer)
    for x, y, r, speed in flakes:
        x = (x - time * 420 * speed) % WIDTH
        y = (y + time * 36 * speed) % HEIGHT
        alpha = int((38 + r * 24) * strength)
        draw.line((x, y, x + (r + 1) * (2 + 3 * strength), y - r * .6),
                  fill=(251, 235, 216, alpha), width=max(1, round(r)))
    return Image.alpha_composite(image.convert("RGBA"), layer).convert("RGB")


def wind_frames():
    before = read("motion.webp", 0)
    after = read("motion.webp", 1)
    # Follow the scarf first, then move the dissolve across her hair and his expression.
    scarf = np.exp(-(((X - .15) / .30) ** 2 + ((Y - .80) / .26) ** 2) * 1.8)
    hair = np.exp(-(((X - .36) / .26) ** 2 + ((Y - .37) / .43) ** 2) * 1.2)
    order = .40 + .09 * X - .24 * scarf - .12 * hair
    before_px, after_px = np.asarray(before, dtype=np.float32), np.asarray(after, dtype=np.float32)
    for frame in range(39):
        t = frame / FPS
        mask = smooth(order, order + .075, t)[..., None]
        art = image_from(before_px * (1 - mask) + after_px * mask)
        energy = float(smooth(.06, .31, t) * (1 - smooth(.83, 1.04, t)))
        art = camera(art, 1 + .035 * energy, dx=6 * energy, angle=-.65 * energy)
        yield blown_snow(art, t, energy) if energy else art


def kiss_frames():
    near = read("lean.webp")
    contact = read("extra.webp", 0)
    for frame in range(31):
        t = frame / FPS
        approach = float(smooth(.01, .41, t))
        push = float(1 - smooth(.52, .94, t))
        ready = camera(near, 1 + .096 * approach, dx=10 * approach, dy=-11 * approach)
        close = camera(contact, 1 + .094 * push, dx=-4 * push, dy=-8 * push)
        # Cut at the point of contact so the faces never appear doubled.
        visual = ready if t < .43 else close
        pulse = float(smooth(.37, .44, t) * (1 - smooth(.46, .68, t)))
        if pulse:
            haze = np.exp(-(((X - .54) / .15) ** 2 + ((Y - .32) / .18) ** 2) * 1.5)
            visual = image_from(np.asarray(visual, dtype=np.float32) +
                                (haze * pulse)[..., None] * np.array([12, 5, 0]))
        yield visual


def falling_snow(image, progress, opacity):
    layer = Image.new("RGBA", SIZE)
    draw = ImageDraw.Draw(layer)
    for x, y, r, speed in flakes:
        x = WIDTH * .56 + (x - WIDTH * .49) * (.27 + .61 * progress) * speed
        y = HEIGHT * .87 - (HEIGHT - y) * (.03 + .55 * progress) * speed
        radius = r * (1 + 1.3 * progress)
        alpha = int(170 * opacity)
        draw.ellipse((x - radius, y - radius, x + radius, y + radius), fill=(252, 241, 226, alpha))
    return Image.alpha_composite(image.convert("RGBA"), layer.filter(ImageFilter.GaussianBlur(.5))).convert("RGB")


def fall_frames():
    ride, empty, down = read("extra.webp", 1), read("motion.webp", 3), read("fall.webp")
    for frame in range(43):
        t = frame / FPS
        tilt = float(smooth(.07, .39, t))
        drift = camera(ride, 1 + .22 * tilt, dx=22 * tilt, dy=8 * tilt, angle=7.5 * tilt)
        hit = math.sin(math.pi * float(smooth(.79, 1.08, t)))
        landed = camera(down, 1 + .042 * hit, dy=4 * hit)
        visual = drift if t < .40 else empty if t < .80 else landed
        crossing = float(smooth(.31, .39, t) * (1 - smooth(.41, .51, t)))
        if crossing:
            visual = Image.blend(visual, visual.filter(ImageFilter.GaussianBlur(5)), crossing)
        spray = float(smooth(.61, .90, t))
        alpha = float(smooth(.61, .74, t) * (1 - smooth(.95, 1.27, t)))
        yield falling_snow(visual, spray, alpha) if alpha else visual


def tree_frames():
    off = np.asarray(read("christmas-tree-unlit.webp"), dtype=np.float32)
    on = np.asarray(read("christmas-tree.webp"), dtype=np.float32)
    order = .08 + .80 * (1 - Y) + .025 * np.sin(X * 34)
    star = np.exp(-(((X - .322) / .075) ** 2 + ((Y - .065) / .135) ** 2) * 1.5)
    for frame in range(46):
        time = frame / FPS
        # Only the lights are revealed in the traveling band. The final star lands last.
        mask = smooth(order, order + .23, time)
        glint = float(smooth(.83, 1.03, time) * (1 - smooth(1.06, 1.39, time)))
        art = off + (on - off) * mask[..., None]
        art += star[..., None] * np.array([27, 14, 4]) * glint
        yield image_from(art)


def encode(ffmpeg, name, frames):
    target = ASSETS / ("clip-" + name + ".mp4")
    args = [
        str(ffmpeg), "-hide_banner", "-loglevel", "error", "-y", "-f", "rawvideo",
        "-pixel_format", "rgb24", "-video_size", f"{WIDTH}x{HEIGHT}", "-framerate", str(FPS),
        "-i", "pipe:0", "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "25",
        "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(target),
    ]
    with subprocess.Popen(args, stdin=subprocess.PIPE) as process:
        for frame in frames:
            process.stdin.write(frame.tobytes())
        process.stdin.close()
        if process.wait():
            raise RuntimeError(f"Could not render {target.name}")
    print(f"{target.name} {target.stat().st_size:,} bytes")


def resolve_ffmpeg(explicit):
    if explicit:
        return explicit
    found = shutil.which("ffmpeg")
    if found:
        return found
    import imageio_ffmpeg
    return imageio_ffmpeg.get_ffmpeg_exe()


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--ffmpeg", default=None)
    parser.add_argument("--only", nargs="+", default=["wind", "kiss", "fall"],
                        choices=["wind", "kiss", "fall", "tree"])
    args = parser.parse_args()
    ffmpeg = resolve_ffmpeg(args.ffmpeg)
    renderers = {"wind": wind_frames, "kiss": kiss_frames, "fall": fall_frames, "tree": tree_frames}
    for name in args.only:
        encode(ffmpeg, name, renderers[name]())


if __name__ == "__main__":
    main()
