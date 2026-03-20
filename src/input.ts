export const keys: Set<string> = new Set();
window.addEventListener('keydown', (e: KeyboardEvent) => keys.add(e.code));
window.addEventListener('keyup', (e: KeyboardEvent) => keys.delete(e.code));
