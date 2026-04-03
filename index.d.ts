declare function desislug(
  text: string,
  options?: {
    lower?: boolean;
    strict?: boolean;
  }
): string;

export = desislug;