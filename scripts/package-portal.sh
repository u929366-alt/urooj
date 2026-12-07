#!/usr/bin/env bash
# Assemble and package the portal build for upload to cPanel.
#
# Run after `npm run build`. Produces both a .zip and a .tar.gz, because
# cPanel's File Manager scans uploads with ClamAV and whether it accepts one
# format or the other is not something we control.
#
# Two things here are not optional:
#
#   1. data/, public/uploads/ and private-uploads/ are LEFT OUT. The build
#      creates a data/hunarsaaz.db of its own, and extracting that over the
#      live app root would replace the real database — students, payments,
#      registrations — with an empty one. These three directories are written
#      at runtime and belong to the server, not to a release.
#
#   2. Nested archives and shell scripts are stripped from node_modules.
#      cPanel runs the Sanesecurity "Foxhole" signatures, which flag an
#      archive by what is inside it rather than by anything being wrong with
#      it, and a zip inside a zip trips them. thread-stream ships two in its
#      test fixtures; the upload was refused as "a virus" because of them.
#      Nothing in node_modules needs a .zip or a .sh to run under node.
set -euo pipefail
cd "$(dirname "$0")/.."

OUT="${1:-.}"
STANDALONE=.next/standalone

[ -d "$STANDALONE" ] || { echo "package-portal: no $STANDALONE — run npm run build first" >&2; exit 1; }

# Standalone omits these. Each destination is removed first, because
# `cp -r public dest/public` when dest/public already exists does not
# replace it — it copies the folder INSIDE it, giving public/public/... and
# a site whose every image 404s. Running this script twice has to be the
# same as running it once.
rm -rf "$STANDALONE/.next/static"
cp -r .next/static "$STANDALONE/.next/static"
rm -rf "$STANDALONE/public"
cp -r public "$STANDALONE/public"
mkdir -p "$STANDALONE/private-uploads/submissions"

# The secret must never leave this machine; the standalone trace pulls .env
# in if it is there.
rm -f "$STANDALONE/.env"

find "$STANDALONE/node_modules" -type f \
  \( -name '*.zip' -o -name '*.sh' -o -name '*.bat' -o -name '*.cmd' \
     -o -name '*.exe' -o -name '*.dll' -o -name '*.vbs' -o -name '*.scr' \
     -o -name '*.jar' -o -name '*.7z' -o -name '*.rar' -o -name '*.msi' \) -delete

left=$(find "$STANDALONE" -type f \( -name '*.zip' -o -name '*.sh' -o -name '*.exe' \) | wc -l)
[ "$left" -eq 0 ] || { echo "package-portal: $left archive/script file(s) still present" >&2; exit 1; }

# Catch the nesting above if it ever comes back, before 50MB goes up a slow
# connection and the images turn out to be in the wrong place.
for nested in "$STANDALONE/public/public" "$STANDALONE/.next/static/static"; do
  [ -d "$nested" ] && { echo "package-portal: $nested exists — the copy nested instead of replacing" >&2; exit 1; }
done

OUT=$(cd "$OUT" && pwd)
rm -f "$OUT/portal-build.zip" "$OUT/portal-build.tar.gz"
( cd "$STANDALONE" && zip -rq "$OUT/portal-build.zip" . \
    -x 'data/*' -x 'public/uploads/*' -x 'private-uploads/*' -x '.env' )
( cd "$STANDALONE" && tar --exclude='./data' --exclude='./public/uploads' \
    --exclude='./private-uploads' --exclude='./.env' -czf "$OUT/portal-build.tar.gz" . )

echo "package-portal: wrote $OUT/portal-build.zip and $OUT/portal-build.tar.gz"
