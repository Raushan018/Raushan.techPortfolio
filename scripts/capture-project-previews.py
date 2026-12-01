"""Download public demo screenshots and GitHub previews as local WebP assets."""
import concurrent.futures
import io
import json
from pathlib import Path
import re
import sys
import urllib.request

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / "public" / "project-previews"
DEST.mkdir(exist_ok=True)
repositories = json.loads((ROOT / "src" / "projectDirectory.json").read_text())
LOCAL_IMAGES = {
    "Movie-Party": "public/sync.png",
    "Underwater-image-enhancement": "src/assets/images/underwater.png",
    "ElevateX-smart-lift-The-Future-of-Crowd---Aware-Elevators": "src/assets/images/elevatex-blueprint.webp",
}
# These demos return an incomplete loading screen to the capture service.
SOURCE_PREVIEWS = {"ESchool", "Hotel_Booking", "Raushan.techPortfolio"}


def capture(repo):
    name = repo["repository"]
    if repo.get("imageKind") == "generated":
        return {"repository": name, "image": repo["image"], "kind": "generated", "source": "AI-generated project artwork"}
    slug = re.sub(r"[^a-z0-9-]+", "-", name.lower()).strip("-")
    target = DEST / f"{slug}.webp"
    kind = "demo" if repo.get("demo") and name not in SOURCE_PREVIEWS else "repository"
    source = repo["demo"] if kind == "demo" else f"https://github.com/Raushan018/{name}"
    url = (
        f"https://image.thum.io/get/width/1200/crop/750/noanimate/{source}"
        if kind == "demo"
        else f"https://opengraph.githubassets.com/portfolio-preview/Raushan018/{name}"
    )
    try:
        if name in LOCAL_IMAGES:
            image = Image.open(ROOT / LOCAL_IMAGES[name]).convert("RGB")
            image.thumbnail((1200, 750))
            image.save(target, "WEBP", quality=85)
            return {"repository": name, "image": f"/project-previews/{slug}.webp", "kind": "project", "source": LOCAL_IMAGES[name]}
        if target.exists() and name not in sys.argv[1:]:
            return {"repository": name, "image": f"/project-previews/{slug}.webp", "kind": kind, "source": source}
        cached = DEST / f"{slug}.png"
        if cached.exists():
            raw = cached.read_bytes()
        else:
            if name in sys.argv[1:] and kind == "demo":
                url = url.replace("/noanimate/", "/wait/5/noanimate/")
            request = urllib.request.Request(url, headers={"User-Agent": "PortfolioPreview/1.0"})
            with urllib.request.urlopen(request, timeout=55) as response:
                raw = response.read()
        image = Image.open(io.BytesIO(raw)).convert("RGB")
        image.thumbnail((1200, 750))
        image.save(target, "WEBP", quality=85)
        return {"repository": name, "image": f"/project-previews/{slug}.webp", "kind": kind, "source": source}
    except Exception as error:
        return {"repository": name, "error": str(error), "source": source}


with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:
    results = list(pool.map(capture, repositories))
(DEST / "manifest.json").write_text(json.dumps(results, indent=2) + "\n")
for result in results:
    print(result["repository"], result.get("error", result["kind"] if "kind" in result else "failed"), flush=True)
