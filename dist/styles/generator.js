import fs from "node:fs";
import path from "node:path";
export function generateCSS(utilities) {
    const css = [...utilities.entries()]
        .map(([name, style]) => `.${name} {\n  ${style};\n}`)
        .join("\n\n");
    const outputPath = path.resolve(process.cwd(), "src/styles.css");
    fs.writeFileSync(outputPath, css, "utf8");
}
//# sourceMappingURL=generator.js.map