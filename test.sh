#!/bin/sh
# Local test for the Bitcoin call: run main.ts, then check
# /output/entry.txt against the 160-character gate.
set -eu
node main.ts
python3 -c "
import pathlib
t = pathlib.Path('/output/entry.txt').read_text(encoding='utf-8')
print('chars:', len(t))
print('content:', t)
assert 1 <= len(t) <= 160, 'length out of gate range'
assert '\n' not in t, 'not one line'
assert '\$' in t, 'no dollar price'
print('GATE PASS')
"
