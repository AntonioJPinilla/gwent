// shared/src/core/utils/id.ts
let _counter = 0;

export function generateId(prefix = "id"): string {
  return `${prefix}_${Date.now()}_${++_counter}`;
}