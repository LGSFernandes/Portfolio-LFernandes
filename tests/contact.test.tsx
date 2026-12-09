import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { profile } from '@/data/profile';
import { buildMailto, getFormEndpoint, validateContact } from '@/lib/contact';
import { ContactForm } from '@/sections/Contact/ContactForm';
import { EmailCard } from '@/sections/Contact/EmailCard';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

const valid = { name: 'Ana Souza', email: 'ana@exemplo.com', message: 'Gostei muito do ExQuest!' };

describe('validação do contato', () => {
  it('aceita dados válidos e remove espaços das pontas', () => {
    const result = validateContact({ ...valid, name: '  Ana Souza  ' });
    expect(result).toEqual({ ok: true, data: valid });
  });

  it('devolve um erro por campo, com instrução de correção', () => {
    const result = validateContact({ name: 'A', email: 'sem-arroba', message: 'curta' });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(Object.keys(result.errors).sort()).toEqual(['email', 'message', 'name']);
      expect(result.errors.email).toMatch(/e-mail válido/);
    }
  });

  it('monta o mailto com assunto e corpo codificados', () => {
    const url = buildMailto(valid);
    expect(url.startsWith(`mailto:${profile.email}?subject=`)).toBe(true);
    expect(url).toContain(encodeURIComponent('Gostei muito do ExQuest!'));
  });

  it('só aceita endpoint do Formspree por https', () => {
    expect(getFormEndpoint()).toBeUndefined();
    vi.stubEnv('VITE_FORMSPREE_ENDPOINT', 'http://inseguro.exemplo/f/abc');
    expect(getFormEndpoint()).toBeUndefined();
    vi.stubEnv('VITE_FORMSPREE_ENDPOINT', 'https://formspree.io/f/abc');
    expect(getFormEndpoint()).toBe('https://formspree.io/f/abc');
  });
});

async function fillAndSubmit(user: ReturnType<typeof userEvent.setup>, data = valid) {
  await user.type(screen.getByLabelText('Seu nome'), data.name);
  await user.type(screen.getByLabelText('Seu e-mail'), data.email);
  await user.type(screen.getByLabelText('Mensagem'), data.message);
  await user.click(screen.getByRole('button', { name: /Preparar e-mail|Enviar mensagem/ }));
}

describe('formulário de contato', () => {
  it('sem endpoint, abre o e-mail (mailto) em vez de fingir o envio', async () => {
    const navigate = vi.fn();
    const user = userEvent.setup();
    render(<ContactForm navigate={navigate} />);
    await fillAndSubmit(user);
    expect(navigate).toHaveBeenCalledTimes(1);
    expect(navigate.mock.calls[0]?.[0]).toMatch(/^mailto:/);
    expect(screen.getByText(/Abrindo seu aplicativo de e-mail/)).toBeInTheDocument();
  });

  it('com campos inválidos, mostra erros, não navega e foca o primeiro campo com erro', async () => {
    const navigate = vi.fn();
    const user = userEvent.setup();
    render(<ContactForm navigate={navigate} />);
    await user.click(screen.getByRole('button', { name: 'Preparar e-mail' }));
    expect(navigate).not.toHaveBeenCalled();
    const name = screen.getByLabelText('Seu nome');
    expect(name).toHaveAttribute('aria-invalid', 'true');
    expect(name).toHaveFocus();
    expect(name).toHaveAccessibleDescription(/pelo menos 2 letras/);
  });

  it('limpa o erro do campo quando a pessoa volta a digitar', async () => {
    const user = userEvent.setup();
    render(<ContactForm navigate={vi.fn()} />);
    await user.click(screen.getByRole('button', { name: 'Preparar e-mail' }));
    const name = screen.getByLabelText('Seu nome');
    await user.type(name, 'A');
    expect(name).not.toHaveAttribute('aria-invalid');
  });

  it('com Formspree configurado, envia os dados de verdade e confirma', async () => {
    vi.stubEnv('VITE_FORMSPREE_ENDPOINT', 'https://formspree.io/f/abc');
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal('fetch', fetchMock);
    const navigate = vi.fn();
    const user = userEvent.setup();
    render(<ContactForm navigate={navigate} />);
    await fillAndSubmit(user);
    await screen.findByText(/Mensagem enviada/);
    expect(fetchMock).toHaveBeenCalledWith(
      'https://formspree.io/f/abc',
      expect.objectContaining({ method: 'POST', body: JSON.stringify(valid) }),
    );
    expect(navigate).not.toHaveBeenCalled();
    expect(screen.getByLabelText('Seu nome')).toHaveValue('');
  });

  it('se o envio falhar, avisa com alternativa e mantém o que a pessoa escreveu', async () => {
    vi.stubEnv('VITE_FORMSPREE_ENDPOINT', 'https://formspree.io/f/abc');
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }));
    const user = userEvent.setup();
    render(<ContactForm navigate={vi.fn()} />);
    await fillAndSubmit(user);
    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(profile.email);
    expect(screen.getByLabelText('Mensagem')).toHaveValue(valid.message);
  });
});

function setup(writeText: () => Promise<void>) {
  const user = userEvent.setup();
  // userEvent instala o próprio clipboard no setup: sobrescreve depois dele
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
  return user;
}

describe('copiar e-mail', () => {
  it('copia o endereço e avisa visualmente e por leitor de tela', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    const user = setup(writeText);
    render(<EmailCard />);
    await user.click(screen.getByRole('button', { name: 'Copiar e-mail' }));
    expect(writeText).toHaveBeenCalledWith(profile.email);
    expect(await screen.findByRole('button', { name: 'E-mail copiado' })).toBeInTheDocument();
    expect(screen.getByText(/Endereço copiado/)).toBeInTheDocument();
  });

  it('informa quando não consegue copiar', async () => {
    const user = setup(vi.fn().mockRejectedValue(new Error('negado')));
    document.execCommand = vi.fn().mockReturnValue(false);
    render(<EmailCard />);
    await user.click(screen.getByRole('button', { name: 'Copiar e-mail' }));
    expect(await screen.findByText(/Não foi possível copiar/)).toBeInTheDocument();
  });
});
