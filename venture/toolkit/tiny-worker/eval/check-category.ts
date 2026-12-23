// The code check: the category is exactly right, or it is wrong. No model is asked.
export function categoryIsRight(got: string | null, expected: string): boolean {
  return got === expected;
}
