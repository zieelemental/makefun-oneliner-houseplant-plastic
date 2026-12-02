import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line from a drama-queen houseplant: the owner keeps watering the
// plastic plant beside it while the real one stays thirsty, so the plant
// files a complaint with receipts instead of asking politely.
const ENTRY =
  "You watered the plastic plant again. I am real, I am thirsty, and I am keeping receipts.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
