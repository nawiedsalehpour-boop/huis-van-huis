/**
 * HUIS VAN CIJFERS — Motion Identity Tokens
 *
 * Inspired by architectural drafting, calm ledger alignment, and quiet luxury:
 * crisp initial response with a long, settled landing and zero playful bounce.
 */

export const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;
export const CURTAIN_EASE = [0.19, 1, 0.22, 1] as const;
export const INK_EASE = [0.16, 1, 0.3, 1] as const;

export const LEDGER_SPRING = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 36,
  mass: 0.9,
};

export const MAGNETIC_SPRING = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 24,
  mass: 0.45,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.16,
} as const;
