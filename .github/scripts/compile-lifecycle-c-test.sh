#!/usr/bin/env bash
# Canonical build for the native runtime lifecycle + crossfeed C test.
# Used by both the x86_64 (native-c) and ARM64 (native-arm64) jobs of
# test-suite.yml so the source list lives in exactly one place — when a
# src/*.c file is added to this test, edit it here only.
# Usage (run from source/native_audio_runtime):
#   compile-lifecycle-c-test.sh <compiler> <output-path>
#
# NOTE (N01-05): src/automix_neon.S and src/neon_kernels.S are compiled
# unconditionally below, including by the x86_64 native-c job. That is
# safe ONLY because both Dump sources are fully #ifdef __aarch64__-
# guarded — verified in the Dump tree: automix_neon.S wraps all code
# in #ifdef __aarch64__ (line 4) … #endif, and neon_kernels.S does the
# same (line 19) … #endif, so on x86_64 both assemble to (near-)empty
# objects. If either source changes, re-verify the guard before
# relying on this: an unguarded .S file would break the x86_64 build.
set -euo pipefail
CC="${1:?compiler required}"
OUT="${2:?output path required}"
"$CC" -D_POSIX_C_SOURCE=200809L -DNAR_NATIVE_RUNTIME_TEST_HOOKS \
  -std=c11 -O1 -g -UNDEBUG -fsanitize=address,undefined -fno-sanitize-recover=all \
  -fno-omit-frame-pointer -Isrc -Itest \
  test/native_runtime_lifecycle_c_test.c \
  src/native_audio_runtime.c src/audio_buffer.c src/dsp_pipeline.c \
  src/gain_processor.c src/replaygain_processor.c src/biquad_filter.c \
  src/comp_processor.c src/crossfeed_processor.c src/limiter_processor.c \
  src/soft_clipper_processor.c src/loudness_processor.c \
  src/bg_composite.c src/automix_analyzer.c src/analyzer_util.c \
  src/analyzer_fft.c src/analyzer_key.c src/analyzer_chords.c \
  src/analyzer_features.c src/analyzer_phrase.c src/analyzer_tempo.c \
  src/automix_neon.S \
  src/automix_live_tracker.c \
  src/automix_phase_lock.c src/automix_planner.c src/automix_tone_processor.c \
  src/neon_kernels.S \
  -lm -pthread -ldl -o "$OUT"
