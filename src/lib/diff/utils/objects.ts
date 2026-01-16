export const objSame = (a: unknown, b: unknown): boolean => {
  return sortedStringify(a) === sortedStringify(b)
}

export const sortedStringify = (obj: unknown): string => {
  return JSON.stringify(sortObj(obj))
}

export const sortObj = <T = unknown>(obj: T): T => (
  obj === null || typeof obj !== 'object'
  ? obj
  : Array.isArray(obj)
  ? obj.map(sortObj) as T
  : Object.assign({}, 
      ...Object.entries(obj)
        .sort(([keyA], [keyB]) => keyA.localeCompare(keyB))
        .map(([k, v]) => ({ [k]: sortObj(v) }),
    ))
);