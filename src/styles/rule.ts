export const utilities = new Map<string, string>();

export function rule(name: string, style: string) {
  utilities.set(name, style);

  return {
    className: name,
    style,
  };
}
