// Shared motion tokens. One easing curve for every reveal so the page reads as one piece.
export const EASE = [0.22, 1, 0.36, 1] as const;
export const REVEAL = { duration: 0.9, ease: EASE };
export const SPRING = { type: "spring", stiffness: 120, damping: 22, mass: 0.9 } as const;
