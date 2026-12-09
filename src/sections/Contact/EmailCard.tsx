import { Check, Copy, Mail } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { profile } from '@/data/profile';
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';

/** E-mail com copiar (com retorno visual e para leitores de tela) e atalho para abrir o cliente de e-mail. */
export function EmailCard() {
  const { status, copy } = useCopyToClipboard();

  return (
    <div className="grid gap-3 rounded-lg border border-line bg-white/[0.03] p-4">
      <div className="flex items-center gap-3">
        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-line-strong bg-canvas/50 text-violet-soft">
          <Mail aria-hidden="true" className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="text-meta text-fg-3">E-mail</p>
          <p className="break-all text-small font-medium text-fg">{profile.email}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button
          variant="primary"
          onClick={() => copy(profile.email)}
          icon={status === 'copied' ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        >
          {status === 'copied' ? 'E-mail copiado' : 'Copiar e-mail'}
        </Button>
        <Button
          href={`mailto:${profile.email}`}
          variant="secondary"
          icon={<Mail aria-hidden="true" />}
        >
          Escrever por e-mail
        </Button>
      </div>
      <p role="status" className="min-h-[1.55em] text-small text-fg-2">
        {status === 'copied' && 'Endereço copiado para a área de transferência.'}
        {status === 'failed' &&
          'Não foi possível copiar sozinho. Selecione o endereço acima e copie manualmente.'}
      </p>
    </div>
  );
}
