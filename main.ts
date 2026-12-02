// Slogan entry: three beats, built to be repeated.
import { mkdirSync, writeFileSync } from "node:fs";

const folder: string = "/output";
mkdirSync(folder, { recursive: true });

const slogan: string = "Make agents. Make money. make.fun.";

writeFileSync(`${folder}/entry.txt`, slogan, "utf8");

// One line, no filler.
