import path from "node:path";
import fs from "node:fs";
import {} from "./interfaces.js";
const className = new Map();
export function rule(name, style) {
    className.set(name, style);
    const classContent = [...className.entries()]
        .map(([name, style]) => `.${name} {\n  ${style};\n}`)
        .join("\n\n");
    const outputPath = path.resolve(process.cwd(), "styles.txt");
    console.log("Writing CSS to:", outputPath);
    fs.writeFileSync(outputPath, classContent, "utf8");
    return {
        className: name,
        style,
    };
}
//# sourceMappingURL=rule.js.map