import { LoaderCircle, Send } from 'lucide-react';
import { type FormEvent, useRef, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { profile } from '@/data/profile';
import { cn } from '@/lib/cn';
import {
  buildMailto,
  type ContactErrors,
  type ContactField,
  getFormEndpoint,
  validateContact,
} from '@/lib/contact';

type Status =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'sent' }
  | { kind: 'mailto' }
  | { kind: 'error'; message: string };

const fields: Array<{ name: ContactField; label: string; type: string; autoComplete: string }> = [
  { name: 'name', label: 'Seu nome', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Seu e-mail', type: 'email', autoComplete: 'email' },
];

const inputClass =
  'w-full rounded-lg border bg-canvas/50 px-4 py-3 text-body text-fg placeholder:text-fg-3 transition-colors duration-250 hover:border-line-strong focus:border-violet focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan';

interface ContactFormProps {
  /** Troca a navegação para mailto: (útil em testes). */
  navigate?: (url: string) => void;
}

/**
 * Formulário de contato transparente: com VITE_FORMSPREE_ENDPOINT envia de verdade pelo Formspree;
 * sem ele, abre o aplicativo de e-mail com a mensagem pronta (mailto:). Nada é simulado.
 */
export function ContactForm({ navigate = (url) => window.location.assign(url) }: ContactFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const endpoint = getFormEndpoint();

  const clearError = (name: ContactField) =>
    setErrors((current) => (current[name] ? { ...current, [name]: undefined } : current));

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form)) as Record<ContactField, string>;
    const result = validateContact({
      name: values.name ?? '',
      email: values.email ?? '',
      message: values.message ?? '',
    });

    if (!result.ok) {
      setErrors(result.errors);
      setStatus({ kind: 'idle' });
      const first = (['name', 'email', 'message'] as const).find((name) => result.errors[name]);
      if (first) form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setErrors({});

    if (!endpoint) {
      navigate(buildMailto(result.data));
      setStatus({ kind: 'mailto' });
      return;
    }

    setStatus({ kind: 'sending' });
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(result.data),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      form.reset();
      setStatus({ kind: 'sent' });
    } catch {
      setStatus({
        kind: 'error',
        message: `Não foi possível enviar agora. Tente de novo em instantes ou escreva para ${profile.email}.`,
      });
    }
  }

  const sending = status.kind === 'sending';

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className="grid gap-5"
      aria-label="Enviar mensagem"
    >
      {fields.map((field) => {
        const errorId = `${field.name}-erro`;
        return (
          <div key={field.name} className="grid gap-2">
            <label htmlFor={`campo-${field.name}`} className="text-small font-medium text-fg">
              {field.label}
            </label>
            <input
              id={`campo-${field.name}`}
              name={field.name}
              type={field.type}
              autoComplete={field.autoComplete}
              required
              aria-invalid={errors[field.name] ? true : undefined}
              aria-describedby={errors[field.name] ? errorId : undefined}
              onChange={() => clearError(field.name)}
              className={cn(inputClass, errors[field.name] ? 'border-[#ff8a9b]' : 'border-line')}
            />
            {errors[field.name] && (
              <p id={errorId} className="text-small text-[#ff9aa8]">
                {errors[field.name]}
              </p>
            )}
          </div>
        );
      })}

      <div className="grid gap-2">
        <label htmlFor="campo-message" className="text-small font-medium text-fg">
          Mensagem
        </label>
        <textarea
          id="campo-message"
          name="message"
          rows={5}
          required
          maxLength={1500}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? 'message-erro' : undefined}
          onChange={() => clearError('message')}
          className={cn(
            inputClass,
            'resize-y',
            errors.message ? 'border-[#ff8a9b]' : 'border-line',
          )}
        />
        {errors.message && (
          <p id="message-erro" className="text-small text-[#ff9aa8]">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={sending}
          icon={
            sending ? (
              <LoaderCircle aria-hidden="true" className="animate-spin" />
            ) : (
              <Send aria-hidden="true" />
            )
          }
        >
          {sending ? 'Enviando...' : endpoint ? 'Enviar mensagem' : 'Preparar e-mail'}
        </Button>
        <p className="max-w-xs text-meta text-fg-3">
          {endpoint
            ? 'A mensagem é enviada pelo Formspree e chega no meu e-mail.'
            : 'Sem serviço de envio configurado: ao enviar, seu aplicativo de e-mail abre com a mensagem pronta.'}
        </p>
      </div>

      <div role="status" aria-live="polite" className="min-h-[1.55em] text-small">
        {status.kind === 'sent' && (
          <p className="toast-in text-cyan">
            Mensagem enviada. Obrigado pelo contato, respondo em breve.
          </p>
        )}
        {status.kind === 'mailto' && (
          <p className="toast-in text-fg-2">
            Abrindo seu aplicativo de e-mail com a mensagem pronta. Se nada abrir, copie meu
            endereço ao lado e escreva direto.
          </p>
        )}
        {status.kind === 'error' && (
          <p role="alert" className="toast-in text-[#ff9aa8]">
            {status.message}
          </p>
        )}
      </div>
    </form>
  );
}
