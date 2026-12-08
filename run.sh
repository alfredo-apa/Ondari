#!/usr/bin/env bash
# macOS / Linux launcher. Desktop window if pywebview installs, browser otherwise.
cd "$(dirname "$0")"
if [ ! -x .venv/bin/python ]; then
  python3 -m venv .venv && .venv/bin/pip install -q -r requirements.txt
fi
exec .venv/bin/python server.py "$@"
