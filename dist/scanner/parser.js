import { parse } from '@babel/parser';
import {} from '@babel/types';
export function parseSource(source) {
    return parse(source, {
        sourceType: 'unambiguous',
        plugins: [
            'typescript',
            'jsx',
        ],
    });
}
//# sourceMappingURL=parser.js.map