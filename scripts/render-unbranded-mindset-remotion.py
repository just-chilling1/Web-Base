"""Render unbranded mindset videos with Remotion."""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path

REMOTION = Path(r"c:\Users\Admin\Desktop\nullping\training-video-system\nullping-cash-videos\remotion")
OUT_ROOT = Path(r"D:\Work\General-Mindset-Videos\unbranded")

COMPOSITIONS = [
    ("Mindset1-ChooseYourFirstOffer", "01-choose-your-first-offer"),
    ("Mindset2-PublishAClearPage", "02-publish-a-clear-page"),
    ("Mindset3-MeasureTrafficAndResults", "03-measure-traffic-and-results"),
    ("Mindset4-ScaleWithDiscipline", "04-scale-with-discipline"),
    ("Mindset5-UseDoneForYouSystems", "05-use-done-for-you-systems"),
    ("Mindset6-BuildForFastFeedback", "06-build-for-fast-feedback"),
    ("Mindset7-AutomateRepeatableWork", "07-automate-repeatable-work"),
    ("Mindset8-EvaluateHighValueOpportunities", "08-evaluate-high-value-opportunities"),
    ("Mindset9-ProtectAccountsAndTrust", "09-protect-accounts-and-trust"),
    ("Mindset10-UnderstandLicensingAndResale", "10-understand-licensing-and-resale"),
]


def render(composition: str, slug: str) -> None:
    out_dir = OUT_ROOT / slug
    out_dir.mkdir(parents=True, exist_ok=True)
    output = out_dir / f"{slug}.mp4"
    cmd = f'npx remotion render {composition} "{output}" --concurrency=4'
    print(f"\n=== Rendering {composition} -> {output} ===", flush=True)
    subprocess.run(cmd, cwd=REMOTION, check=True, shell=True)


def main() -> int:
    start = int(sys.argv[1]) if len(sys.argv) > 1 else 2
    end = int(sys.argv[2]) if len(sys.argv) > 2 else 10
    for composition, slug in COMPOSITIONS:
        num = int(slug.split("-")[0])
        if num < start or num > end:
            continue
        render(composition, slug)
    print("\nDone.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
