declare module "jest-axe" {
  export function axe(node: Element, options?: object): Promise<{ violations: unknown[] }>;
  export const toHaveNoViolations: {
    toHaveNoViolations(results: { violations: unknown[] }): { pass: boolean; message(): string; actual?: unknown };
  };
}
