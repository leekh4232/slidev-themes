"""책 컴포넌트(Reading · Shelf · Night)에 넣을 그림을 WebP 로 굽는다. 책의 쪽에 얹을 그림은 붓이 갈라진 가장자리, 쪽의 기울기, 종이의 결을 입힌다.

사용법(저장소 루트에서):
  uv run --no-project --with numpy --with pillow --with scipy python tools/book_art.py <그림 폴더> <저장 폴더> [--from-top <이름> ...]

예(덱 옆의 art/ 에 굽기):
  uv run --no-project --with numpy --with pillow --with scipy python tools/book_art.py ~/그림 ~/덱/art --from-top moon lake

그림 폴더의 png · jpg 를 이름과 모양으로 나눠 굽는다
  item-<이름>.png     <저장 폴더>/item/<이름>.webp    물건 그림(바탕이 투명한 png). Reading 의 item
  세로로 긴 그림      <저장 폴더>/page/<이름>.webp    책의 왼쪽 쪽에 맞춘 1920×1080 투명 그림. Reading 의 art
                      <저장 폴더>/cover/<이름>.webp   책 표지에 넣는 작은 그림. Shelf 의 books
  가로로 긴 그림      <저장 폴더>/scene/<이름>.webp   화면을 채우는 1920×1080 그림. Night 의 art

- 세로 그림은 쪽의 비율(너비 ÷ 높이 0.87)로 위아래를 고르게 자른다. 위를 살릴 그림은 확장자를 뺀 이름을 --from-top 에 적는다
- 종이의 결은 공용 바탕 그림 _core/assets/book/desk.webp 에서 읽는다. 그 그림을 바꾸면 PAGE 의 네 귀도 고치고 다시 굽는다
- 덱에서 불러 쓰는 법은 매뉴얼 https://hossam.kr/slidev-themes/seoga.html#book
"""
import argparse
import unicodedata
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

DESK = Path(__file__).resolve().parent.parent / "_core/assets/book/desk.webp"
W, H, K = 1920, 1080, 1.5  # 자리는 슬라이드 1280×720으로 적는다
PAGE = [(160, 34), (626, 32), (634, 614), (92, 620)]  # 왼쪽 위부터 시계 방향. 바탕 그림의 왼쪽 쪽에 맞춤
RATIO = 0.87  # 쪽의 너비 ÷ 높이


def noise(shape, sigma, seed):
    """평균 0, 폭이 1쯤인 부드러운 얼룩."""
    field = ndimage.gaussian_filter(np.random.default_rng(seed).normal(size=shape), sigma, mode="wrap")
    return field / field.std()


def ragged(width, height, seed=7):
    """마른 붓으로 칠한 듯 가장자리가 갈라지고 귀가 둥근 가림판(0~1)."""
    y, x = np.mgrid[0:height, 0:width].astype(np.float32)
    round_ = 130
    dx, dy = np.minimum(x, width - 1 - x) - 34, np.minimum(y, height - 1 - y) - 32
    corner = round_ - np.hypot(np.clip(round_ - dx, 0, None), np.clip(round_ - dy, 0, None))
    inside = np.minimum(np.minimum(dx, dy), corner)
    big = noise((height, width), 46, seed) * 12 + noise((height, width), 14, seed + 4) * 5
    slant = ndimage.rotate(noise((height * 2, width * 2), (2.4, 34), seed + 1), 24, reshape=False, mode="wrap")
    brush = slant[height // 2 : height // 2 + height, width // 2 : width // 2 + width] * 8  # 비스듬히 갈라진 붓 자국
    fine = noise((height, width), 1.4, seed + 3) * 2.5
    return np.clip((inside + big + brush + fine) / 9, 0, 1) ** 0.8


def onto_page(art):
    """네모난 그림을 쪽의 네 귀에 맞춰 편다."""
    corners = [(0, 0), (art.width, 0), art.size, (0, art.height)]
    rows, target = [], []
    for (x, y), (u, v) in zip([(a * K, b * K) for a, b in PAGE], corners):
        rows += [[x, y, 1, 0, 0, 0, -u * x, -u * y], [0, 0, 0, x, y, 1, -v * x, -v * y]]
        target += [u, v]
    return art.transform((W, H), Image.Transform.PERSPECTIVE, np.linalg.solve(np.array(rows, float), np.array(target, float)), Image.Resampling.BICUBIC)


def grain_of(desk):
    """바탕에서 종이의 결만."""
    paper = ndimage.gaussian_filter(np.asarray(desk.convert("L"), np.float32), 0.8)
    return np.clip(paper / ndimage.gaussian_filter(paper, 30), 0.85, 1.1)


def bound(art, grain, edge, from_top):
    """책에 그려진 것처럼 만든 그림."""
    tall = min(art.height, round(art.width / RATIO))
    top = 0 if from_top else (art.height - tall) // 2
    art = art.crop((0, top, art.width, top + tall)).resize((900, 1046), Image.Resampling.LANCZOS)
    art.putalpha(edge)
    page = np.asarray(onto_page(art), np.float32)
    colors = page[..., :3] * (0.45 + 0.55 * grain[..., None])
    return Image.fromarray(np.dstack([np.clip(colors, 0, 255), page[..., 3] * 0.985]).astype(np.uint8))


def save(image, folder, name):
    folder.mkdir(parents=True, exist_ok=True)
    image.save(folder / f"{name}.webp", quality=90, method=6)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("pictures", type=Path, help="그림 폴더")
    ap.add_argument("out", type=Path, help="저장 폴더")
    ap.add_argument("--from-top", nargs="+", default=[], metavar="이름", help="쪽의 비율로 자를 때 위를 살리는 그림")
    a = ap.parse_args()

    nfc = lambda text: unicodedata.normalize("NFC", text)  # macOS 파일 이름은 한글이 풀려 있을 수 있다
    pictures = {nfc(path.stem): path for path in sorted(a.pictures.expanduser().iterdir()) if path.suffix.lower() in (".png", ".jpg", ".jpeg")}
    from_top = {nfc(name) for name in a.from_top}
    if unknown := from_top - pictures.keys():
        ap.error(f"--from-top 에 적은 그림이 폴더에 없음: {', '.join(sorted(unknown))}")

    out = a.out.expanduser()
    grain, edge = grain_of(Image.open(DESK)), Image.fromarray((ragged(900, 1046) * 255).astype(np.uint8))
    for name, path in pictures.items():
        art = Image.open(path)
        if name.startswith("item-"):
            art = art.convert("RGBA")
            art = art.crop(art.getchannel("A").point(lambda a: 255 * (a > 40)).getbbox())  # 옅은 티끌은 세지 않는다
            art.thumbnail((480, 480), Image.Resampling.LANCZOS)
            save(art, out / "item", name.removeprefix("item-"))
        elif art.width > art.height:
            save(art.convert("RGB").resize((W, H), Image.Resampling.LANCZOS), out / "scene", name)
        else:
            art = art.convert("RGB")
            save(bound(art, grain, edge, name in from_top), out / "page", name)
            art.thumbnail((450, 600), Image.Resampling.LANCZOS)
            save(art, out / "cover", name)
        print("만듦", name)


if __name__ == "__main__":
    main()
