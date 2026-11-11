export const stage = {
  progress: 0,
  pointerX: 0,
  pointerY: 0,
};

let ready = false;
const waiters: Array<() => void> = [];

export function markReady() {
  if (ready) return;
  ready = true;
  waiters.splice(0).forEach((fn) => fn());
}

export function onReady(fn: () => void) {
  if (ready) fn();
  else waiters.push(fn);
}
