import path from "node:path";
import fs from "node:fs";
import { type Utility } from "./interfaces.js";

const className = new Map<string, string>();

export function rule(name: string, style: string): Utility {
  className.set(name, style);

  const classContent = [...className.entries()]
    .map(([name, style]) => `.${name} {\n  ${style};\n}`)
    .join("\n\n");

  const outputPath = path.resolve(process.cwd(), "src", "styles.css");

  fs.writeFileSync(outputPath, classContent, "utf8");

  return {
    className: name,
    style,
  };
}
