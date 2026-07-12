#!/usr/bin/env bash
set -euo pipefail

if [ -z "${JAVA_HOME:-}" ] || ! command -v java >/dev/null 2>&1; then
  if command -v brew >/dev/null 2>&1; then
    for formula in openjdk@21 openjdk@17 openjdk@11 openjdk; do
      brew_prefix="$(brew --prefix "$formula" 2>/dev/null || true)"
      if [ -n "$brew_prefix" ] && [ -x "$brew_prefix/bin/java" ]; then
        export JAVA_HOME="$brew_prefix"
        export PATH="$JAVA_HOME/bin:$PATH"
        break
      fi
    done
  fi
fi

if ! command -v java >/dev/null 2>&1; then
  echo "Java 11+ é necessário para os emuladores Firebase."
  echo "Instale com: brew install openjdk@17"
  echo "Depois execute: export JAVA_HOME=\"\$(brew --prefix openjdk@17)\""
  exit 1
fi

exec firebase emulators:start --import=.firebase-data --export-on-exit=.firebase-data "$@"
