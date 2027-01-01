import fs from "node:fs";
import path from "node:path";
export function generateCSS(utilities, outputDir) {
    const css = [...utilities.entries()]
        .map(([name, style]) => `.${name} { ${style} }`)
        .join("\n");
    fs.mkdirSync(outputDir, { recursive: true });
    const outputPath = path.join(outputDir, "styles.css");
    fs.writeFileSync(outputPath, css);
    console.log("Dionysus CSS generated:", outputPath);
}
//# sourceMappingURL=generator.js.map