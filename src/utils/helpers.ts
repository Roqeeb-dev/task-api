export function generateId(lastId: number) {
  if (lastId === 0) return 1;

  return lastId + 1;
}
