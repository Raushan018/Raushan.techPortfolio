"""Install generated project artwork without replacing original preview assets."""
import json
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
ART = ROOT / "public" / "project-previews" / "ai-artwork"
ART.mkdir(exist_ok=True)
manifest = json.loads((ROOT / "scripts" / "generated-project-artwork.json").read_text(encoding="utf-8"))
directory_path = ROOT / "src" / "projectDirectory.json"
projects = json.loads(directory_path.read_text(encoding="utf-8"))

for asset in manifest["assets"]:
    output = ART / f"{asset['slug']}.webp"
    with Image.open(asset["source"]) as original:
        image = original.convert("RGB")
        image.thumbnail((960, 540))
        image.save(output, "WEBP", quality=84)
    for project in projects:
        if Path(project["image"]).stem == asset["slug"]:
            project["image"] = f"/project-previews/ai-artwork/{asset['slug']}.webp"
            project["imageKind"] = "generated"

directory_path.write_text(json.dumps(projects, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"Installed {len(manifest['assets'])} project covers.")
