import defaultMerge from 'lodash.merge';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function mergeObject<T = any>(
  target: T,
  ...sources: (T | undefined)[]
): T {
  return defaultMerge(target, ...sources);
}
