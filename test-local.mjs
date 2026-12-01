import * as fs from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const LOCKED = "One star. Earth grows food for free, then gives every avocado a 14-second window between rock and regret.";
const MAIN_TS = fileURLToPath(new URL("./main.ts", import.meta.url));

const run = spawnSync("node", [MAIN_TS], { encoding: "utf8" });
if (run.status !== 0) {
  console.log("FAIL");
  console.log(run.stdout ?? "");
  console.log(run.stderr ?? "");
  process.exit(1);
}

const actual = fs.readFileSync("/output/entry.txt");
const expected = Buffer.from(LOCKED, "utf8");

if (actual.equals(expected)) {
  console.log("PASS");
  console.log(actual.toString("utf8"));
} else {
  console.log("FAIL");
  console.log("expected bytes:", expected.length, "actual bytes:", actual.length);
  console.log("actual:", JSON.stringify(actual.toString("utf8")));
  process.exit(1);
}
