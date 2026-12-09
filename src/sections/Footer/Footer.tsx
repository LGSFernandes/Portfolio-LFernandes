import { SocialLink } from '@/components/ui/SocialLink';
import { navItems, profile, socialLinks } from '@/data/profile';

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-page grid grid-cols-1 gap-8 py-10 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="font-display text-xl font-bold tracking-tight text-fg">
            {profile.monogram}
            <span className="text-violet">.</span>{' '}
            <span className="ml-1 text-body font-medium text-fg-2">{profile.name}</span>
          </p>
          <p className="mt-2 text-small text-fg-3">{profile.footerNote}</p>
          <p className="mt-1 text-meta text-fg-3">
            © {new Date().getFullYear()} {profile.name}. Rio de Janeiro, Brasil.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:justify-items-end">
          <nav aria-label="Navegação do rodapé">
            <ul className="flex flex-wrap gap-x-1 gap-y-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="inline-flex min-h-11 items-center rounded-full px-3 text-small text-fg-2 transition-colors hover:text-fg"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="flex flex-wrap items-center gap-1">
            {socialLinks.map((link) => (
              <li key={link.id}>
                <SocialLink link={link} variant="icon" />
              </li>
            ))}
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-11 items-center rounded-full px-3 text-small text-fg-2 transition-colors hover:text-fg"
              >
                {profile.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
