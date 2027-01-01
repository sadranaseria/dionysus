const className = new Map();

export function rule(name: string, style: string) {
  className.set(name, style);

  return className;
}
