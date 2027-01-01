import {} from "./interfaces.js";
export function def(classes) {
    const result = {};
    for (const [key, utilities] of Object.entries(classes)) {
        result[key] = utilities.map(u => u.className).join(' ');
    }
    return result;
}
//# sourceMappingURL=define.js.map