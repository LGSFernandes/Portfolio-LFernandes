import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MotionProvider } from '@/components/animations/MotionProvider';
import { Header } from '@/components/navigation/Header';
import { navItems } from '@/data/profile';

afterEach(() => vi.unstubAllGlobals());

const renderHeader = () =>
  render(
    <MotionProvider>
      <Header />
    </MotionProvider>,
  );

describe('cabeçalho', () => {
  it('tem links para todas as seções', () => {
    renderHeader();
    const nav = screen.getByRole('navigation', { name: 'Navegação principal' });
    for (const item of navItems) {
      expect(nav.querySelector(`a[href="#${item.id}"]`)).not.toBeNull();
    }
  });

  it('abre e fecha o menu móvel com o botão e com Esc, devolvendo o foco', async () => {
    const user = userEvent.setup();
    renderHeader();
    const toggle = screen.getByRole('button', { name: 'Menu' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');

    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('navigation', { name: /celular/ })).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(toggle).toHaveFocus();
  });

  it('marca a seção visível como atual (aria-current) via IntersectionObserver', () => {
    let callback: IntersectionObserverCallback = () => {};
    class FakeObserver {
      constructor(cb: IntersectionObserverCallback) {
        callback = cb;
      }
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return [];
      }
    }
    vi.stubGlobal('IntersectionObserver', FakeObserver);
    for (const item of navItems) {
      const section = document.createElement('section');
      section.id = item.id;
      document.body.appendChild(section);
    }
    renderHeader();
    const target = document.getElementById('projetos') as HTMLElement;
    act(() => {
      callback(
        [{ isIntersecting: true, target } as unknown as IntersectionObserverEntry],
        {} as IntersectionObserver,
      );
    });
    const nav = screen.getByRole('navigation', { name: 'Navegação principal' });
    expect(nav.querySelector('a[href="#projetos"]')).toHaveAttribute('aria-current', 'location');
    expect(nav.querySelector('a[href="#inicio"]')).not.toHaveAttribute('aria-current');
    for (const item of navItems) document.getElementById(item.id)?.remove();
  });
});
