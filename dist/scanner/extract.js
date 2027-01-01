import traverse from '@babel/traverse';
import * as t from '@babel/types';
export function extractDefinitions(ast, source, file) {
    const definitions = [];
    traverse(ast, {
        CallExpression(path) {
            const { callee, arguments: args } = path.node;
            if (!t.isMemberExpression(callee) ||
                !t.isIdentifier(callee.property, { name: 'def' }) ||
                !t.isIdentifier(callee.object)) {
                return;
            }
            const binding = path.scope.getBinding(callee.object.name);
            if (!binding || !binding.path.isImportSpecifier()) {
                return;
            }
            const importDeclaration = binding.path.parentPath;
            if (!importDeclaration.isImportDeclaration() ||
                importDeclaration.node.source.value !== 'dionysus' ||
                !t.isIdentifier(binding.path.node.imported, { name: 'dionysus' })) {
                return;
            }
            const argument = args[0];
            if (!argument || !t.isExpression(argument)) {
                return;
            }
            if (argument.start == null || argument.end == null) {
                return;
            }
            definitions.push({
                file,
                start: argument.start,
                end: argument.end,
                code: source.slice(argument.start, argument.end),
            });
        },
    });
    return definitions;
}
//# sourceMappingURL=extract.js.map