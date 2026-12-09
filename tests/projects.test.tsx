import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { MotionProvider } from '@/components/animations/MotionProvider';
import { projects } from '@/data/projects';
import { Projects } from '@/sections/Projects/Projects';

const renderProjects = (items = projects) =>
  render(
    <MotionProvider>
      <Projects items={items} />
    </MotionProvider>,
  );

describe('seção Projetos', () => {
  it('lista todos os projetos e mostra a contagem', () => {
    renderProjects();
    expect(screen.getByText(`${projects.length} projetos`)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'ExQuest' })).toBeInTheDocument();
  });

  it('filtra por categoria e marca o filtro ativo', async () => {
    const user = userEvent.setup();
    renderProjects();
    const filter = screen.getByRole('button', { name: /^Back-End/ });
    await user.click(filter);
    expect(filter).toHaveAttribute('aria-pressed', 'true');
    expect(screen.queryByRole('heading', { name: 'ExQuest' })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'ModusWeb' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Todos/ })).toHaveAttribute('aria-pressed', 'false');
  });

  it('mostra um estado vazio com saída quando a categoria não tem projetos', async () => {
    const user = userEvent.setup();
    renderProjects(projects.filter((p) => p.category !== 'mobile'));
    await user.click(screen.getByRole('button', { name: /^Mobile/ }));
    expect(screen.getByText(/Nenhum projeto em Mobile/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Ver todos os projetos' }));
    expect(screen.getByRole('heading', { name: 'ExQuest' })).toBeInTheDocument();
  });

  it('abre o detalhe do projeto, fecha com Esc e devolve o foco ao botão de origem', async () => {
    const user = userEvent.setup();
    renderProjects();
    const opener = screen.getByRole('button', { name: 'ExQuest' });
    await user.click(opener);

    const dialog = await screen.findByRole('dialog', { name: 'ExQuest' });
    expect(within(dialog).getByRole('heading', { name: 'Visão geral' })).toBeInTheDocument();
    expect(
      within(dialog).getByRole('button', { name: 'Fechar detalhes do projeto' }),
    ).toBeInTheDocument();

    // jsdom não dispara "cancel" sozinho no Esc: simula o evento do navegador
    dialog.dispatchEvent(new Event('cancel', { cancelable: true }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await waitFor(() => expect(opener).toHaveFocus());
  });

  it('fecha pelo botão Fechar', async () => {
    const user = userEvent.setup();
    renderProjects();
    await user.click(screen.getByRole('button', { name: 'ExQuest' }));
    await user.click(await screen.findByRole('button', { name: 'Fechar detalhes do projeto' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('cards sem detalhes não viram botão', () => {
    renderProjects();
    expect(screen.queryByRole('button', { name: 'Bot de Discord' })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Bot de Discord' })).toBeInTheDocument();
  });

  it('links externos abrem com rel seguro', () => {
    renderProjects();
    const links = screen.getAllByRole('link', { name: /GitHub/ });
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link.getAttribute('rel')).toContain('noopener');
      expect(link.getAttribute('rel')).toContain('noreferrer');
    }
  });
});
