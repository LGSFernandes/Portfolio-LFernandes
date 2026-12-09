import { ArrowDown, Mail } from 'lucide-react';
import { m, type Variants } from 'motion/react';
import { BrandIcon } from '@/components/ui/BrandIcon';
import { Button } from '@/components/ui/Button';
import { getSocialLink, profile } from '@/data/profile';
import { HeroComposition } from './HeroComposition';

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export function Hero() {
  const github = getSocialLink('github');
  const leetcode = getSocialLink('leetcode');

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative flex items-center pb-16 pt-[calc(var(--header-h)+2.5rem)] lg:min-h-[min(100svh,58rem)] lg:pb-24"
    >
      <div className="container-page grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <m.div className="lg:col-span-7" variants={container} initial="hidden" animate="show">
          <m.p variants={item} className="font-mono text-meta tracking-[0.22em] text-violet-soft">
            {profile.hero.eyebrow}
          </m.p>
          <m.h1 variants={item} id="hero-title" className="mt-4 text-display font-bold text-fg">
            {profile.name}
            <span className="text-violet">.</span>
          </m.h1>
          <m.p
            variants={item}
            className="mt-5 max-w-xl font-display text-headline font-medium text-fg"
          >
            {profile.hero.headline}
          </m.p>
          <m.p variants={item} className="mt-5 max-w-xl text-lead text-fg-2">
            {profile.hero.subtitle}
          </m.p>
          <m.p variants={item} className="mt-3 max-w-xl text-fg-3">
            {profile.hero.complement}
          </m.p>

          <m.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <Button
              href="#projetos"
              variant="primary"
              size="lg"
              iconEnd={<ArrowDown aria-hidden="true" />}
            >
              Explorar projetos
            </Button>
            <Button
              href="#contato"
              variant="secondary"
              size="lg"
              icon={<Mail aria-hidden="true" />}
            >
              Entrar em contato
            </Button>
          </m.div>

          <m.div variants={item} className="mt-4 flex flex-wrap gap-2">
            <Button href={github.url} external variant="ghost" icon={<BrandIcon id="github" />}>
              GitHub
            </Button>
            <Button href={leetcode.url} external variant="ghost" icon={<BrandIcon id="leetcode" />}>
              LeetCode
            </Button>
          </m.div>
        </m.div>

        <m.div
          className="lg:col-span-5"
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <HeroComposition />
        </m.div>
      </div>
    </section>
  );
}
