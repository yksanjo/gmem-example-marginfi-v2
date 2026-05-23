// Ad-hoc recall against the prebuilt gmem.db.
//
//   node recall.mjs "drift integration"
//   node recall.mjs "liquidate" Instruction

import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { Store } from "@yksanjo/gmem/dist/db.js";

const here = dirname(fileURLToPath(import.meta.url));
process.env.GMEM_DB = resolve(here, "gmem.db");

const query = process.argv[2];
if (!query) {
  console.error("usage: node recall.mjs <query> [Kind1] [Kind2] ...");
  process.exit(1);
}
const kinds = process.argv.slice(3);

const store = new Store();
const results = store.recall(query, kinds.length ? kinds : undefined, 10);
console.log(JSON.stringify(results, null, 2));
store.close();
