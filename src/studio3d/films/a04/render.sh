#!/bin/bash
# A04 "Slow, Slow, Together": draw the whole film (or some shots), one Blender per shot, at low priority.
#   bash src/studio3d/films/a04/render.sh OUT_DIR [S1 S2 ...]        (default: every shot)
# Environment: A04_LOOK (the kit's look), A04_SAMPLES (samples per picture), FRAMES (default "all"),
# RES (default 1280x720), QUALITY (default final).
# Finished pictures are skipped, so a stopped render resumes. Times per picture go to OUT_DIR/render-log.txt.
set -u
REPO="$(cd "$(dirname "$0")/../../../.." && pwd)"
B=/home/user/tools/blender-5.2.5-linux-x64/blender
OUT="$1"; shift
SHOTS="${*:-S1 S2 S3 S4 S5 S6 S7 S8 S9 S10 S11 S12 S13 S14 S15 S16 S17}"
mkdir -p "$OUT"
for S in $SHOTS; do
  echo "SHOT $S start $(date +%T) load $(cut -d' ' -f1 /proc/loadavg)" >> "$OUT/render-log.txt"
  nice -n 5 "$B" -b --factory-startup --python-exit-code 1 --python "$REPO/src/studio3d/films/a04/film.py" -- \
    --out "$OUT" --frames "${FRAMES:-all}" --shots "$S" --quality "${QUALITY:-final}" --res "${RES:-1280x720}" 2>&1 \
    | grep -E "^(FRAME|COPY|BUILD|SHOT|HARNESS)|Error|Traceback" >> "$OUT/render-log.txt"
  echo "SHOT $S end $(date +%T) status ${PIPESTATUS[0]}" >> "$OUT/render-log.txt"
done
echo "ALL DONE $(date +%T)" >> "$OUT/render-log.txt"
