// Short, as last words should be: the tabs were the lifestyle and the cause.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lastWords = "I died as I lived: overheating with 47 Chrome tabs open.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, `${lastWords}\n`, "utf8");

// Read the last words back from disk before the fan gives up entirely.
const readBack = readFileSync(outputPath, "utf8").trim();
if (readBack !== lastWords) {
  throw new Error("Read-back mismatch: last words were not written correctly.");
}

console.log(readBack);
console.log(`Verified ${readBack.length} characters written to ${outputPath}`);
