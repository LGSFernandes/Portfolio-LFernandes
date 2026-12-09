import { X } from 'lucide-react';
import { type ReactNode, useCallback, useEffect, useRef } from 'react';
import { prefersReducedMotion } from '@/lib/motion';
import { Tooltip } from './Tooltip';

interface ModalProps {
  labelledBy: string;
  onClose: () => void;
  children: ReactNode;
}

const EXIT_MS = 180;

/**
 * Diálogo modal sobre o elemento nativo <dialog>: o navegador cuida do foco preso, da tecla Escape
 * e de tornar o fundo inerte. Aqui entram a animação de saída, o clique fora e o aviso ao dono do estado.
 * Quem abre o modal devolve o foco ao botão de origem em `onClose`.
 */
export function Modal({ labelledBy, onClose, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closing = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const requestClose = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || closing.current) return;
    closing.current = true;
    dialog.dataset.closing = 'true';
    window.setTimeout(
      () => {
        dialog.close();
        onClose();
      },
      prefersReducedMotion() ? 0 : EXIT_MS,
    );
  }, [onClose]);

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: clique fora é só um atalho de mouse; o teclado fecha com Esc e pelo botão Fechar
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby={labelledBy}
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) requestClose();
      }}
    >
      <div className="project-dialog-panel glass glass-strong relative flex max-h-full w-full max-w-4xl flex-col overflow-hidden rounded-2xl">
        <div className="absolute right-3 top-3 z-10 sm:right-4 sm:top-4">
          <Tooltip label="Fechar (Esc)">
            <button
              type="button"
              onClick={requestClose}
              aria-label="Fechar detalhes do projeto"
              className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong bg-canvas/70 text-fg transition-colors hover:bg-surface-2"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </Tooltip>
        </div>
        <div className="overflow-y-auto overscroll-contain">{children}</div>
      </div>
    </dialog>
  );
}
