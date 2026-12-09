import { type PointerEvent, useCallback, useRef } from 'react';
import { hasFinePointer, prefersReducedMotion } from '@/lib/motion';

/**
 * Luz que acompanha o mouse e inclinação sutil, só em ponteiro fino e sem preferência por menos movimento.
 * Escreve variáveis CSS no próprio elemento (--mx, --my, --rx, --ry), sem re-renderizar o React.
 */
export function useCardPointer(maxTilt = 3) {
  const frame = useRef(0);

  const onPointerMove = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (event.pointerType !== 'mouse' || !hasFinePointer()) return;
      const element = event.currentTarget;
      const { clientX, clientY } = event;
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        const rect = element.getBoundingClientRect();
        const x = (clientX - rect.left) / rect.width;
        const y = (clientY - rect.top) / rect.height;
        element.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
        element.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
        if (!prefersReducedMotion()) {
          element.style.setProperty('--ry', `${((x - 0.5) * 2 * maxTilt).toFixed(2)}deg`);
          element.style.setProperty('--rx', `${((0.5 - y) * 2 * maxTilt).toFixed(2)}deg`);
        }
      });
    },
    [maxTilt],
  );

  const onPointerLeave = useCallback((event: PointerEvent<HTMLElement>) => {
    cancelAnimationFrame(frame.current);
    event.currentTarget.style.setProperty('--rx', '0deg');
    event.currentTarget.style.setProperty('--ry', '0deg');
  }, []);

  return { onPointerMove, onPointerLeave };
}
