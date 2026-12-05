"""Regenerate Praveen's image assets and UX/UI voiceovers for the local mirror.

The original site's WebGL character and transition sequence are kept, but the
pictures inside them are replaced with the supplied Praveen artwork. Nothing is
removed: the Nuxt runtime, GSAP, WebGL, KTX2 textures and transition frames all
stay in place.
"""

from pathlib import Path
import shutil
import struct
import subprocess
import tempfile

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter

ROOT = Path(__file__).resolve().parent
SITE = ROOT / "site"
DOWNLOADS = ROOT.parent / "Downloads"
CREATIONS = DOWNLOADS / "creations"

LOGO = SITE / "img" / "praveenlogo.png"
PX = SITE / "img" / "px"
VOICE = "Samantha"
RATE = 165

SRC_LOGO = DOWNLOADS / "praveenlogo.png"
SRC_AVATAR = CREATIONS / "praveen2.png"
SRC_PERSONAL = CREATIONS / "praveen_portfolio.png"
SRC_ROBOT = CREATIONS / "robo.png"
SRC_PROJECT = CREATIONS / "pranu.png"


# ---------------------------------------------------------------------------
# KTX2 writer. The site's KTX2Loader accepts uncompressed RGBA8 textures, so
# the supplied portraits can replace the original girl textures without adding
# a Basis encoder dependency.
# ---------------------------------------------------------------------------
def write_ktx2(path: Path, image: Image.Image, srgb: bool = True) -> None:
    image = image.convert("RGBA")
    width, height = image.size
    levels = 1
    identifier = b"\xabKTX 20\xbb\r\n\x1a\n"
    header_len = 12 + 13 * 4 + 2 * 8
    level_index_len = 24 * levels
    dfd_offset = header_len + level_index_len
    dfd_len = 92  # 28-byte DFD head + 4 x 16-byte sample descriptors
    dfd_block_size = 88  # Three.js derives the sample count from this field
    image_offset = dfd_offset + dfd_len

    vk_format = 37  # VK_FORMAT_R8G8B8A8_UNORM
    # 13 uint32 fields followed by two uint64 fields (sgd offset/length).
    header = struct.pack(
        "<13I",
        vk_format, 1, width, height, 0, 0, 1, levels, 0,
        dfd_offset, dfd_len, 0, 0,
    ) + struct.pack("<QQ", 0, 0)

    raw = image.tobytes()
    level_index = struct.pack("<QQQ", image_offset, len(raw), len(raw))

    transfer = 2 if srgb else 1  # Three.js: 2 -> sRGB, otherwise linear
    dfd = bytearray()
    # Layout parsed by the bundled Three.js KTX2Loader:
    # dfdByteLength, vendorId, descriptorType, versionNumber,
    # descriptorBlockSize, colorModel, colorPrimaries, transferFunction, flags,
    # texelBlockDimension[4], bytesPlane[8], then 16 bytes per sample.
    dfd += struct.pack("<IHHHH", dfd_len, 0, 0, 2, dfd_block_size)
    dfd += struct.pack("<BBBB", 0, 1, transfer, 0)
    dfd += struct.pack("<4B", 1, 1, 1, 1)
    dfd += struct.pack("<8B", 4, 0, 0, 0, 0, 0, 0, 0)
    for offset, channel in ((0, 0), (8, 1), (16, 2), (24, 15)):  # R,G,B,A
        dfd += struct.pack("<HBB", offset, 8, channel)
        dfd += struct.pack("<4B", 0, 0, 0, 0)  # sample position
        dfd += struct.pack("<II", 0, 255)
    assert len(dfd) == dfd_len, len(dfd)
    assert (dfd_block_size // 4 - 6) // 4 == 4

    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(identifier + header + level_index + bytes(dfd) + raw)


def fit_rgba(src: Image.Image, size: int, pad: float = 0.045) -> Image.Image:
    """Crop to the artwork's visible area and center it on a transparent square."""
    src = src.convert("RGBA")
    bbox = src.getchannel("A").getbbox() or (0, 0, src.width, src.height)
    cropped = src.crop(bbox)
    target = int(size * (1 - pad * 2))
    ratio = min(target / cropped.width, target / cropped.height)
    resized = cropped.resize(
        (max(1, round(cropped.width * ratio)), max(1, round(cropped.height * ratio))),
        Image.LANCZOS,
    )
    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    out.alpha_composite(resized, ((size - resized.width) // 2, (size - resized.height) // 2))
    return out


def depth_from(image: Image.Image) -> Image.Image:
    gray = image.convert("L")
    gray = ImageEnhance.Contrast(gray).enhance(0.75)
    rgb = Image.merge("RGBA", (gray, gray, gray, image.getchannel("A")))
    return rgb


def tint_from(image: Image.Image, color=(90, 190, 255), strength=0.55) -> Image.Image:
    overlay = Image.new("RGBA", image.size, color + (0,))
    overlay.putalpha(image.getchannel("A").point(lambda a: int(a * strength)))
    tinted = Image.alpha_composite(image, overlay)
    r, g, b, a = tinted.split()
    alpha = image.getchannel("A")
    r = r.point(lambda v: int(v * 0.75))
    g = g.point(lambda v: int(v * 0.82))
    b = b.point(lambda v: min(255, int(v * 1.05)))
    return Image.merge("RGBA", (r, g, b, alpha))


def project_art(size=(900, 600), seed=0, tint=(20, 40, 80)) -> Image.Image:
    base = Image.open(SRC_PROJECT).convert("RGBA")
    bbox = base.getchannel("A").getbbox() or (0, 0, base.width, base.height)
    base = base.crop(bbox)
    ratio = max(size[0] / base.width, size[1] / base.height) * (1.05 + seed * 0.08)
    base = base.resize((round(base.width * ratio), round(base.height * ratio)), Image.LANCZOS)
    out = Image.new("RGB", size, tint)
    paste_x = int((size[0] - base.width) * (0.28 + seed * 0.22))
    paste_y = int((size[1] - base.height) * (0.20 + seed * 0.16))
    out.paste(base, (paste_x, paste_y), base)
    glow = Image.new("RGB", size, (255, 157, 9))
    glow.putalpha(18)
    out = Image.alpha_composite(out.convert("RGBA"), glow).convert("RGB")
    return out.filter(ImageFilter.GaussianBlur(0.4))


# ---------------------------------------------------------------------------
# Brand favicons and social image.
# ---------------------------------------------------------------------------
logo = Image.open(LOGO).convert("RGBA")

for size in (16, 32, 180):
    logo.resize((size, size), Image.LANCZOS).save(SITE / "favicon" / f"favicon-{size}x{size}.png")

touch = Image.new("RGBA", (180, 180), (1, 12, 46, 255))
touch.alpha_composite(logo.resize((150, 150), Image.LANCZOS), (15, 15))
touch.convert("RGB").save(SITE / "favicon" / "apple-touch-icon.png")

og = Image.new("RGB", (1200, 630), (1, 12, 46))
mark = logo.resize((470, 470), Image.LANCZOS)
og.paste(mark, ((1200 - 470) // 2, (630 - 470) // 2), mark)
og.save(SITE / "img" / "og.png", optimize=True)
shutil.copyfile(SITE / "img" / "og.png", SITE / "og.png")


# ---------------------------------------------------------------------------
# Visible profile images. Each role uses a different supplied artwork.
# ---------------------------------------------------------------------------
PX.mkdir(parents=True, exist_ok=True)

avatar = Image.open(SRC_AVATAR).convert("RGBA").resize((420, 420), Image.LANCZOS)
avatar.convert("RGB").save(PX / "profile-avatar.jpg", quality=88, optimize=True)

personal = fit_rgba(Image.open(SRC_PERSONAL), 1000, pad=0.02)
personal_bg = Image.new("RGB", personal.size, (6, 13, 30))
personal_bg.paste(personal, (0, 0), personal)
personal_bg.save(PX / "personal-photo.jpg", quality=88, optimize=True)

robot = Image.open(SRC_ROBOT).convert("RGBA")
robot = fit_rgba(robot, 480, pad=0.02)
robot.save(PX / "brain-icon.png", optimize=True)

for name, seed, tint in (
    ("project-retail.jpg", 0, (13, 33, 69)),
    ("project-agent-hub.jpg", 1, (24, 18, 58)),
    ("project-design-system.jpg", 2, (10, 48, 62)),
):
    project_art(seed=seed, tint=tint).save(PX / name, quality=86, optimize=True)


# ---------------------------------------------------------------------------
# Replace the girl textures inside the original WebGL scenes. File paths and
# dimensions stay the same so the animation code needs no changes.
# ---------------------------------------------------------------------------
home_person = fit_rgba(Image.open(SRC_PERSONAL), 640, pad=0.035)
work_person = fit_rgba(Image.open(SRC_PROJECT), 640, pad=0.035)

home_blur = home_person.filter(ImageFilter.GaussianBlur(8)).resize((320, 320), Image.LANCZOS)
home_depth = depth_from(home_person).resize((320, 320), Image.LANCZOS)
home_normal = Image.new("RGBA", (16, 16), (128, 128, 255, 255))

write_ktx2(SITE / "webgl/home/uastc/character-2k.ktx2", home_person)
write_ktx2(SITE / "webgl/home/etc1s/character_blur.ktx2", home_blur)
write_ktx2(SITE / "webgl/home/etc1s/character_depth.ktx2", home_depth, srgb=False)
write_ktx2(SITE / "webgl/home/etc1s/character_normal.ktx2", home_normal, srgb=False)

work_blur = work_person.filter(ImageFilter.GaussianBlur(8)).resize((320, 320), Image.LANCZOS)
work_depth = depth_from(work_person).resize((320, 320), Image.LANCZOS)
work_normal = Image.new("RGBA", (16, 16), (128, 128, 255, 255))
work_scan = tint_from(work_person).resize((320, 320), Image.LANCZOS)

write_ktx2(SITE / "webgl/aleph/etc1s/character.ktx2", work_person)
write_ktx2(SITE / "webgl/aleph/etc1s/character_blur.ktx2", work_blur)
write_ktx2(SITE / "webgl/aleph/etc1s/character_depth.ktx2", work_depth, srgb=False)
write_ktx2(SITE / "webgl/aleph/etc1s/character_normal.ktx2", work_normal, srgb=False)
write_ktx2(SITE / "webgl/aleph/etc1s/character_scan.ktx2", work_scan)


# ---------------------------------------------------------------------------
# Replace the 90 transition frames with Praveen artwork. The frame count and
# filenames stay identical, so the original transition animation is preserved.
# ---------------------------------------------------------------------------
frame_size = (1280, 720)
transition_dir = SITE / "img" / "transition"
transition_dir.mkdir(parents=True, exist_ok=True)
portrait_source = Image.open(SRC_PERSONAL).convert("RGBA")
for index in range(90):
    progress = index / 89
    frame = Image.new("RGB", frame_size, (2, 10, 30))
    draw = ImageDraw.Draw(frame)
    for x in range(frame_size[0]):
        t = x / frame_size[0]
        draw.line((x, 0, x, frame_size[1]), fill=(int(3 + 8 * t), int(12 + 22 * t), int(35 + 55 * t)))

    scale = 0.92 + 0.10 * progress
    person_height = int(frame_size[1] * 1.34 * scale)
    person = fit_rgba(portrait_source, person_height, pad=0.01)
    x = int(frame_size[0] * (0.58 - 0.06 * progress) - person.width / 2)
    y = int(frame_size[1] * (0.54 - 0.02 * progress) - person.height / 2)
    frame.paste(person, (x, y), person)

    veil = Image.new("RGBA", frame_size, (255, 157, 9, 0))
    veil.putalpha(int(8 + 12 * progress))
    frame = Image.alpha_composite(frame.convert("RGBA"), veil).convert("RGB")
    frame.save(transition_dir / f"transition-{index}.webp", "WEBP", quality=68, method=4)


# ---------------------------------------------------------------------------
# Original audio carried the old mental-health script. These are original
# UX/UI lines spoken with the local system voice, ready for real recordings.
# ---------------------------------------------------------------------------
VOICES = {
    "_remote/a.storyblok.com/f/299979/x/7d2538c170/01-testimonial.mp3": (
        "Praveen took a messy, ambitious idea and turned it into a flow our "
        "users understood instantly. The handoff was the cleanest we have ever had."
    ),
    "_remote/a.storyblok.com/f/299979/x/43fe5530e0/02-testimonial.mp3": (
        "Every review brought a sharper insight. Our usability scores went up "
        "and support tickets went down within one release."
    ),
    "_remote/a.storyblok.com/f/299979/x/a64621c332/03-testimonial.mp3": (
        "The design system gave our whole team a shared language. We shipped "
        "faster without losing consistency."
    ),
    "_remote/a.storyblok.com/f/299979/x/d21fc53ea0/04-testimonial.mp3": (
        "They asked the questions nobody else asked, and the research changed "
        "our roadmap for the better."
    ),
    "_remote/a.storyblok.com/f/299979/x/2e5810e2c9/05-testimonial.mp3": (
        "Thoughtful, fast, and genuinely collaborative. Our onboarding finally "
        "feels like our brand."
    ),
    "_remote/a.storyblok.com/f/299979/x/717e575b4d/06-testimonial.mp3": (
        "Accessibility was baked in from day one. That made the whole product "
        "better for everyone."
    ),
    "_remote/a.storyblok.com/f/299979/x/46e2f0a9bd/question-01.mp3": (
        "What does success look like for you, and how will we know when we get there?"
    ),
    "_remote/a.storyblok.com/f/299979/x/117c8424d4/question-02.mp3": (
        "Where does the current experience slow you down or break your flow?"
    ),
    "_remote/a.storyblok.com/f/299979/x/cf1b1f905e/question-03.mp3": (
        "Which part of this process feels unclear or frustrating today?"
    ),
    "_remote/a.storyblok.com/f/299979/x/2cfabd7781/question-04.mp3": (
        "How do you decide what to keep, what to cut, and what to simplify?"
    ),
    "_remote/a.storyblok.com/f/299979/x/9ddd626060/question-05.mp3": (
        "What would make this feel effortless on your busiest day?"
    ),
    "_remote/a.storyblok.com/f/299979/x/836c3f0991/question-06.mp3": (
        "What do you wish the product understood about the way you actually work?"
    ),
}

if shutil.which("say") and shutil.which("ffmpeg"):
    with tempfile.TemporaryDirectory(prefix="praveen-tts-") as tmp:
        aiff = Path(tmp) / "voice.aiff"
        for rel, text in VOICES.items():
            out = SITE / rel
            if not out.parent.exists():
                continue
            subprocess.run(
                ["say", "-v", VOICE, "-r", str(RATE), "-o", str(aiff), text],
                check=True,
            )
            subprocess.run(
                [
                    "ffmpeg", "-y", "-loglevel", "error",
                    "-i", str(aiff), "-codec:a", "libmp3lame",
                    "-qscale:a", "4", str(out),
                ],
                check=True,
            )
    print("regenerated 12 voiceovers")
else:
    print("say/ffmpeg unavailable; kept existing audio")

# The original Nuxt runtime preloads these UI sounds. The mirror only ships the
# long ambient track, so generate short valid MP3 derivatives instead of letting
# the SPA fallback serve index.html as audio.
CORE_AUDIO = {
    "ambient-intro.mp3": 3,
    "ambient-loop.mp3": 4,
    "archetypes-intro.mp3": 3,
    "archetypes-loop.mp3": 4,
    "menu.mp3": 1,
    "woosh-1.mp3": 0.5,
    "woosh-2.mp3": 0.5,
    "woosh-3.mp3": 0.5,
    "treatment.mp3": 2,
}

ambient = SITE / "audio" / "ambient.mp3"
if shutil.which("ffmpeg") and ambient.exists():
    for name, seconds in CORE_AUDIO.items():
        subprocess.run(
            [
                "ffmpeg", "-y", "-loglevel", "error",
                "-ss", "0", "-t", str(seconds), "-i", str(ambient),
                "-ac", "1", "-b:a", "48k", str(SITE / "audio" / name),
            ],
            check=True,
        )
    print("generated 9 UI audio clips")
else:
    print("ffmpeg/ambient track unavailable; kept existing UI audio")

print("swapped WebGL textures and transition frames; regenerated images")
