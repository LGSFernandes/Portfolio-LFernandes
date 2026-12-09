/** Leitura pontual da preferência de movimento (fora do React). Segura em ambientes sem matchMedia. */
export function prefersReducedMotion(): boolean {
  return typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;
}

/** Ponteiro fino com hover (mouse, trackpad): só nele ligamos luz e inclinação dos cards. */
export function hasFinePointer(): boolean {
  return typeof window.matchMedia === 'function'
    ? window.matchMedia('(hover: hover) and (pointer: fine)').matches
    : false;
}
