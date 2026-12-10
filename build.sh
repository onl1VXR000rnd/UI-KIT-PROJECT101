#!/usr/bin/env bash
# AEON Component UI Kit / build
# No bundler, no dependencies. Concatenate in cascade order.

set -euo pipefail
cd "$(dirname "$0")"

OUT="dist/aeon.css"
BANNER='/*!
 * AEON Component UI Kit v0.3.0
 * Dark-only control surface. Zero radius, zero shadow, zero decoration.
 * Generated file - edit src/ and run ./build.sh
 */'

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

echo "built $OUT  ($(wc -l < "$OUT") lines, $(du -h "$OUT" | cut -f1))"
