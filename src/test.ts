import { def } from "./styles/define";
import * as t from '../src/styles/thyrsus';
import { findSourseFiles } from "./scanner/files";

const styles = def({
  wrapper: [
    t.flex(),
  ],
});

console.log(styles.wrapper);


async function main() {
  const definitions = await findSourseFiles(process.cwd());

  console.log('Found definitions:', definitions.length);

  console.dir(definitions, {
    depth: null,
  });
}

main();
