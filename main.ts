import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const horoscope =
  "Pisces: Romance stays quiet this week, but your on-call phone will find you at 3 a.m. like an ex who kept your number.";

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, horoscope, "utf8");
