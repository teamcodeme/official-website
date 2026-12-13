/** Entrance animation: the element swings up into place in 3D as it scrolls into view. */
export const reveal3d = (delay = 0) => ({
  initial: { opacity: 0, y: 40, rotateX: 25 },
  whileInView: { opacity: 1, y: 0, rotateX: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  style: { transformPerspective: 1000 },
});
