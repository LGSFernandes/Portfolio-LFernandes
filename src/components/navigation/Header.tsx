import { Menu, X } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { navItems, profile } from '@/data/profile';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useScrolled } from '@/hooks/useScrolled';
import { cn } from '@/lib/cn';
import { NavigationLink } from './NavigationLink';

const sectionIds = navItems.map((item) => item.id);

export function Header() {
  const active = useActiveSection(sectionIds);
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);

  const closeMenu = useCallback((restoreFocus: boolean) => {
    setMenuOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  // Posição do indicador animado sob o link ativo (desktop)
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const link = list.querySelector<HTMLElement>(`a[href="#${active}"]`);
      setPill(link ? { x: link.offsetLeft, w: link.offsetWidth } : null);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [active]);

  // Esc fecha o menu móvel; clique fora também
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenu(true);
    };
    const onPointer = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) closeMenu(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [menuOpen, closeMenu]);

  return (
    <header
      ref={headerRef}
      className={cn(
        'fixed inset-x-0 top-0 z-[var(--z-header)] border-b transition-[background-color,border-color,box-shadow] duration-250',
        scrolled || menuOpen
          ? 'border-line bg-canvas/70 shadow-e1 backdrop-blur-xl backdrop-saturate-150'
          : 'border-transparent bg-transparent',
      )}
    >
      <div className="container-page flex h-[var(--header-h)] items-center justify-between gap-4">
        <a
          href="#inicio"
          aria-label={`${profile.monogram}. ${profile.name}, ir para o início`}
          className="font-display text-xl font-bold tracking-tight text-fg"
        >
          {profile.monogram}
          <span className="text-violet">.</span>
        </a>

        <nav aria-label="Navegação principal" className="hidden md:block">
          <ul ref={listRef} className="glass relative flex items-center gap-1 rounded-full p-1">
            {pill && (
              <li
                aria-hidden="true"
                className="absolute left-0 top-1 z-0 h-[calc(100%-0.5rem)] rounded-full bg-white/[0.09] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)] transition-[transform,width] duration-300 ease-out motion-reduce:transition-none"
                style={{ width: pill.w, transform: `translateX(${pill.x}px)` }}
              />
            )}
            {navItems.map((item) => (
              <li key={item.id}>
                <NavigationLink id={item.id} label={item.label} active={active === item.id} />
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="menu-movel"
          className="glass inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-small font-medium text-fg md:hidden"
        >
          {menuOpen ? (
            <X aria-hidden="true" className="size-4" />
          ) : (
            <Menu aria-hidden="true" className="size-4" />
          )}
          <span>{menuOpen ? 'Fechar menu' : 'Menu'}</span>
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <m.nav
            id="menu-movel"
            aria-label="Navegação principal (celular)"
            className="border-t border-line md:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="container-page grid grid-cols-1 gap-1 py-3">
              {navItems.map((item) => (
                <li key={item.id}>
                  <NavigationLink
                    id={item.id}
                    label={item.label}
                    active={active === item.id}
                    onClick={() => closeMenu(false)}
                    className={cn(
                      'w-full rounded-lg px-3 text-body',
                      active === item.id && 'bg-white/[0.07]',
                    )}
                  />
                </li>
              ))}
            </ul>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
