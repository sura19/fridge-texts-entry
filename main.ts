import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "3am. Your Sunday meal prep is watching you eat takeout over the sink. It said nothing. I will.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
