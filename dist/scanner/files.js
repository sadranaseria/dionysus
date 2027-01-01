import fg from 'fast-glob';
export async function findSourceFiles(cwd) {
    return fg('**/*.{ts,tsx,js,jsx}', {
        cwd,
        absolute: true,
        onlyFiles: true,
        ignore: [
            '**/node_modules/**',
            '**/.next/**',
            '**/dist/**',
            '**/build/**',
            '**/.git/**',
        ],
    });
}
//# sourceMappingURL=files.js.map