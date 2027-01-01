import { type Utility } from "./interfaces.js";

const className = new Map<string, string>();

export function rule(name: string, style: string): Utility {
  className.set(name, style);

  return {
    className: name,
    style,
  };
}
