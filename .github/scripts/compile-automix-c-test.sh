#!/usr/bin/env bash
# Canonical build for the AutoMix C suite. Used by both the x86_64
# (native-c) and ARM64 (native-arm64) jobs of test-suite.yml so the base
# source list lives in exactly one place; architecture-specific sources
# (the NEON .S files) are passed as extra arguments by the ARM64 job.
# Usage (run from source/native_audio_runtime):
#   compile-automix-c-test.sh <compiler words, e.g. "ccache clang"> <output-path> [extra sources...]
set -euo pipefail
CC_WORDS="${1:?compiler required}"
OUT="${2:?output path required}"
shift 2
C_FLAGS=(
  -std=c11 -O1 -g -fno-omit-frame-pointer -UNDEBUG
  -fsanitize=address,undefined -fno-sanitize-recover=all -Wall -Wextra -pthread
  -I src -Itest
)
C_SOURCES=(
  test/automix_native_c_test.c
  src/automix_analyzer.c src/analyzer_util.c src/analyzer_fft.c
  src/analyzer_key.c src/analyzer_chords.c src/analyzer_features.c src/analyzer_phrase.c src/analyzer_tempo.c
  src/automix_planner.c
  src/automix_phase_lock.c src/automix_tone_processor.c
  src/automix_live_tracker.c
  "$@"
)
read -ra CC_ARR <<< "$CC_WORDS"
OBJECTS=()
# N01-09: objects go in a private temp dir (not fixed /tmp names), and the
# object name carries a hash of the full source path so two sources sharing
# a basename in different directories cannot overwrite each other.
OBJ_DIR="$(mktemp -d)"
trap 'rm -rf "$OBJ_DIR"' EXIT
for source_file in "${C_SOURCES[@]}"; do
  path_hash="$(printf '%s' "$source_file" | sha256sum | cut -c1-12)"
  object_file="$OBJ_DIR/automix-c-test-${path_hash}-$(basename "${source_file%.*}").o"
  "${CC_ARR[@]}" "${C_FLAGS[@]}" -c "$source_file" -o "$object_file"
  OBJECTS+=("$object_file")
done
"${CC_ARR[@]}" "${C_FLAGS[@]}" "${OBJECTS[@]}" -lm -o "$OUT"
