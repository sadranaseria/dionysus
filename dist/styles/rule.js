import {} from "./interfaces.js";
const className = new Map();
export function rule(name, style) {
    className.set(name, style);
    return {
        className: name,
        style,
    };
}
//# sourceMappingURL=rule.js.map