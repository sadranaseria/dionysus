import { findSourceFiles } from "./scanner/files";
import { parseSource } from "./scanner/parser";
import fs from 'node:fs/promises';

async function main() {
  const files = await findSourceFiles(process.cwd());

  for (const file of files) {
    const source = await fs.readFile(file, 'utf8');

    const ast = parseSource(source);

    console.log(`ast : ${ast}`);

    console.log(`File: ${file}`);

    console.dir(files, {
      depth: null,
    });
  }
}

main();
