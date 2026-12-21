#!/usr/bin/env bash
# Canonical build for the EQ 10-band + biquad C suites (T-10, PR #352
# audit): the eq10 suite ran only in the x86_64 native-c job, so the
# ARM64 job compiled the processor (debug APK) without ever executing
# its measured-response suite on the target architecture. The ARM64
# job builds and runs both suites through this script so the source
# lists live in exactly one place, mirroring Dump's canonical runner
# (native_audio_runtime/tool/run_c_tests.sh).
# Usage (run from source/native_audio_runtime):
#   compile-eq10-c-test.sh <compiler words, e.g. "ccache gcc"> <eq10-output> <biquad-output>
set -euo pipefail
CC_WORDS="${1:?compiler required}"
EQ10_OUT="${2:?eq10 output path required}"
BIQUAD_OUT="${3:?biquad output path required}"
read -ra CC_ARR <<< "$CC_WORDS"
C_FLAGS=(
  -D_POSIX_C_SOURCE=200809L
  -std=c11 -O1 -g -UNDEBUG
  -fsanitize=address,undefined -fno-sanitize-recover=all
  -fno-omit-frame-pointer -Isrc -Itest
  -Wall -Wextra -Wno-unused-parameter
)
"${CC_ARR[@]}" "${C_FLAGS[@]}" \
  test/eq10_processor_c_test.c \
  src/native_audio_runtime.c src/audio_buffer.c src/dsp_pipeline.c \
  src/biquad_filter.c src/eq10_processor.c \
  -lm -pthread -o "$EQ10_OUT"
"${CC_ARR[@]}" "${C_FLAGS[@]}" \
  test/biquad_filter_c_test.c \
  src/biquad_filter.c \
  -lm -o "$BIQUAD_OUT"
