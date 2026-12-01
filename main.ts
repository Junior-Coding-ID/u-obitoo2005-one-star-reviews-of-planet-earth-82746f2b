import * as fs from "node:fs";

// Locked entry text — written byte-exact, with no trailing newline added.
const TEXT: string = "One star. Earth grows food for free, then gives every avocado a 14-second window between rock and regret.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", TEXT, "utf8");
