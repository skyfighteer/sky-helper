export function mergeArrays<T>(...arrays: (T | T[])[]): T[] {
    return arrays.flat(Infinity) as T[];
}

export function deDuplicateArray<T>(array: T[]): T[] {
  return [...new Set(array)];
}