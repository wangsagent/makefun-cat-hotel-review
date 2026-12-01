// Cat Hotel Review: One Line, No Mercy
// Writes the cat's one-line hotel review to /output/entry.txt.
// The grader mounts a fresh output directory at /output and exposes it
// through MAKEFUN_OUTPUT_DIR; fall back to /output when unset.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review, in the cat's voice: the suite is a lap, the minibar is a
// houseplant, and checkout is a sit-in protest on the suitcase. The missing
// fifth star met the usual fate of small round objects in this house.
const REVIEW =
  "Suite: a lap. Minibar: a houseplant. Checkout: me sitting on the suitcase until the staff unpacked. Four stars. The fifth got batted under the fridge.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate refuses anything outside 1-159 characters or whitespace-only, so
// check the line against it here and fail loudly instead of writing an
// entry the judge would never see.
const length = [...REVIEW].length;
if (length < 1 || length > 159 || REVIEW.trim().length === 0) {
  throw new Error(`review is ${length} characters; the gate needs 1-159`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
