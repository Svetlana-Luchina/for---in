export function orderByProps(obj, sortOrder) {
  const sortedKeys = [];
  const added = new Set();

  for (const key of sortOrder) {
    if (key in obj && !added.has(key)) {
      sortedKeys.push(key);
      added.add(key);
    }
  }

  const remainingKeys = [];
  for (const key in obj) {
    if (!added.has(key)) {
      remainingKeys.push(key);
    }
  }
  remainingKeys.sort(); 

  const result = [];
  const allKeys = [...sortedKeys, ...remainingKeys];
  for (const key of allKeys) {
    result.push({ key, value: obj[key] });
  }
  return result;
}