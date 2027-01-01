export const utilities = new Map();
export function rule(name, style) {
    utilities.set(name, style);
    return {
        className: name,
        style,
    };
}
//# sourceMappingURL=rule.js.map