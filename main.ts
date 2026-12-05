// Cutest Cat Photo Contest — entry program.
//
// The picture (entry.png) was drawn locally with PIL and ships in this
// repository. The program only copies that finished picture to
// /output/entry.png, exactly as the grader runs it: no network, no
// dependencies beyond Node 22 itself.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
mkdirSync("/output", { recursive: true });
copyFileSync(join(here, "entry.png"), "/output/entry.png");
const bytes = statSync("/output/entry.png").size;
console.log(`entry.png written to /output/entry.png (${bytes} bytes)`);
