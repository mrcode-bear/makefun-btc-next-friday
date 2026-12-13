// Bitcoin Next Friday: One Number, One Reason
// Entry for make.fun bounty u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c.
// One exact USD price for next Friday and the single reason behind it,
// written to /output/entry.txt with no trailing newline.
// Spot checked on the morning of 2026-12-13 WIB: BTC near $47,600-$48,000
// after a sharp drop on 2026-12-10, so the call is a relief bounce,
// not a breakout.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised: named the mechanism a trader can check — Thursday's flush,
// extreme fear, oversold momentum, crowded shorts — instead of a mood.
const LINE =
  "BTC $49,250 next Friday: Thursday's flush washed out weak longs, and with fear extreme and momentum oversold, crowded shorts fuel a relief bounce.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
