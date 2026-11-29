// Shared, mutable scroll/scene state. Written by the DOM scroll layer,
// read every frame by the WebGL scene. Never triggers React renders.
export const rig = {
  stage: 0, // 0..CHAPTERS-1, continuous
  pointerX: 0,
  pointerY: 0,
  reduced: false,
  lite: false,
};

export const CHAPTERS = [
  "power",
  "about",
  "deadlettersbot",
  "kairos",
  "livescope",
  "tinyredis",
  "zynon",
  "shelfsense",
  "stack",
  "ship",
] as const;
