import path from "node:path";
import { generateCSS } from "../styles/generator.js";
import { rule, utilities } from "../styles/rule.js";
function main() {
    rule("flex", "display: flex");
    const outputDir = path.resolve(process.cwd(), "../../playground/src/public");
    generateCSS(utilities, outputDir);
}
main();
//# sourceMappingURL=index.js.map