#!/usr/bin/env bash
# AEON Component UI Kit / build
# No bundler, no dependencies. Concatenate in cascade order.
#
# --- why the link carries a hash -------------------------------------------
# index.html used to point at a fixed URL, dist/aeon.css. HTML and CSS are
# cached separately by the browser, so they expire at different moments: a
# reader could hold fresh markup against a stale stylesheet and see a layout
# that exists in neither version. The link now carries ?v=<hash>, which binds
# the two. If the markup is new, the stylesheet is new.
#
# The hash is derived from src/, never from the output. A banner that contains
# the hash would change the hash that it contains, and no build would ever be
# reproducible.
#
# --- why this script does not rewrite index.html ---------------------------
# index.html is the artifact this kit demonstrates. It stays authored, not
# generated. So the ?v= token is edited by hand, and this script's job is to
# refuse to build when the hand-edit and the sources disagree. A build that
# cannot be wrong is worth more than a build that saves one keystroke.

set -euo pipefail
cd "$(dirname "$0")"

VER="0.5.0"
OUT="dist/aeon.css"

# stable order, independent of the cascade order used for the body
HASH=$(find src/tokens src/base src/components src/patterns -name '*.css' -print0 \
       | sort -z | xargs -0 cat | sha1sum | cut -c1-8)

BANNER="/*!
 * AEON Component UI Kit v${VER}
 * Dark-only control surface. Zero radius, zero shadow, zero decoration.
 * build ${HASH}
 * Generated file - edit src/ and run ./build.sh
 */"

{
  echo "$BANNER"
  echo
  echo "/* ===== tokens ===================================================== */"
  cat src/tokens/color.css
  cat src/tokens/type.css
  cat src/tokens/space.css
  cat src/tokens/motion.css

  echo
  echo "/* ===== base ======================================================= */"
  for f in src/base/*.css; do
    echo "/* --- $(basename "$f") --- */"
    cat "$f"
  done

  echo
  echo "/* ===== components ================================================= */"
  for f in src/components/*.css; do
    echo "/* --- $(basename "$f") --- */"
    cat "$f"
  done

  echo
  echo "/* ===== patterns =================================================== */"
  for f in src/patterns/*.css; do
    echo "/* --- $(basename "$f") --- */"
    cat "$f"
  done
} > "$OUT"

# --- contract check --------------------------------------------------------
# Three strings in index.html must agree with this build. They are hand-edited,
# so they can drift; silent drift ships a page that claims a version it is not.
# Fail loudly instead.

fail=0

check() {
  local what="$1" needle="$2"
  if grep -qF "$needle" index.html; then
    printf '  ok    %s\n' "$what"
  else
    printf '  FAIL  %s\n        index.html must contain: %s\n' "$what" "$needle"
    fail=1
  fi
}

echo
echo "contract v${VER} / ${HASH}"
check "stylesheet url" "dist/aeon.css?v=${HASH}"
check "appbar version" "brand-build\">${VER}<"
check "statusbar stamp" "AEON ${VER} &middot; BUILD ${HASH}"

if [ "$fail" -ne 0 ]; then
  echo
  echo "build refused: index.html and src/ disagree."
  echo "the stylesheet changed, or the version moved. update index.html:"
  echo "  <link rel=\"stylesheet\" href=\"dist/aeon.css?v=${HASH}\">"
  echo "  <span class=\"brand-build\">${VER}</span>"
  echo "  <span>AEON ${VER} &middot; BUILD ${HASH}</span>"
  exit 1
fi

echo
echo "built $OUT  ($(wc -l < "$OUT") lines, $(du -h "$OUT" | cut -f1))"
