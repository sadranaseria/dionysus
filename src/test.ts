import { extractDefinitions } from "./scanner/extract";
import { findSourceFiles } from "./scanner/files";
import { parseSource } from "./scanner/parser";
import fs from 'node:fs/promises';
import { rule } from "./styles/rule";

async function main() {
  const rulePoops = rule('flex', 'display : flex');
  console.log(rulePoops);

  const files = await findSourceFiles(process.cwd());

  for (const file of files) {
    const source = await fs.readFile(file, 'utf8');

    const ast = parseSource(source);

    const definitions = extractDefinitions(ast, source, file);

    console.log(`File: ${file}`);
    console.log('Found definitions:', definitions.length);

    definitions.forEach(d => {
      console.log(d.code)
    })

    console.dir(definitions, {
      depth: null,
    });
  }
}

main();
