import { parse } from '@babel/parser';
import { File } from '@babel/types';

export function parseSource(source: string): File {
  return parse(source, {
    sourceType: 'unambiguous',
    plugins: [
      'typescript',
      'jsx',
    ],
  })
}
