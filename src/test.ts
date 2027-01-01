import { extractDefinitions } from "./scanner/extract";
import { findSourceFiles } from "./scanner/files";
import { parseSource } from "./scanner/parser";
import fs from 'node:fs/promises';

async function main() {
  const files = await findSourceFiles(process.cwd());

  for (const file of files) {
    const source = await fs.readFile(file, 'utf8');

    const ast = parseSource(source);

    const definitions = extractDefinitions(ast, source, file);

    console.log(`File: ${file}`);
    console.log('Found definitions:', definitions.length);

    console.dir(definitions, {
      depth: null,
    });
  }
}

main();
