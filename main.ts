import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your iceberg is ninety percent underwater and a hundred percent uninsured. This cube is the starter home — small, solid, and entirely above the waterline.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
