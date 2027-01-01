interface Utility {
  className: string; // flex
  css: string; // display : flex
}

export function def(classes: Record<string, Utility[]>) {
  const result: Record<string, string> = {};

  for (const [key, utilities] of Object.entries(classes)) {
    result[key] = utilities.map(u => u.className).join(' ');
  }

  return result;
}
