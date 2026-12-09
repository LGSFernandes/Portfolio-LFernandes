import * as z from 'zod/mini';
import { profile } from '@/data/profile';

export const contactSchema = z.object({
  name: z
    .string()
    .check(
      z.trim(),
      z.minLength(2, 'Informe seu nome, com pelo menos 2 letras.'),
      z.maxLength(80, 'Use no máximo 80 caracteres no nome.'),
    ),
  email: z.email('Informe um e-mail válido, como nome@exemplo.com.'),
  message: z
    .string()
    .check(
      z.trim(),
      z.minLength(10, 'Escreva uma mensagem com pelo menos 10 caracteres.'),
      z.maxLength(1500, 'Use no máximo 1500 caracteres na mensagem.'),
    ),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;
export type ContactErrors = Partial<Record<ContactField, string>>;

export type ContactValidation =
  | { ok: true; data: ContactInput }
  | { ok: false; errors: ContactErrors };

export function validateContact(input: Record<ContactField, string>): ContactValidation {
  const result = contactSchema.safeParse(input);
  if (result.success) return { ok: true, data: result.data };
  const errors: ContactErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as ContactField | undefined;
    if (field && !errors[field]) errors[field] = issue.message;
  }
  return { ok: false, errors };
}

/** Monta o link mailto: com assunto e corpo já preenchidos. */
export function buildMailto(data: ContactInput): string {
  const subject = `Contato pelo portfólio: ${data.name}`;
  const body = `${data.message}\n\n${data.name}\n${data.email}`;
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Endereço do Formspree, se configurado. Só aceita https para não enviar dados a lugar nenhum por engano. */
export function getFormEndpoint(): string | undefined {
  const value = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim();
  return value?.startsWith('https://') ? value : undefined;
}
