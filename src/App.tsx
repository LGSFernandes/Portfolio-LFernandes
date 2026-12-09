import { MotionProvider } from '@/components/animations/MotionProvider';
import { BackgroundScene } from '@/components/common/BackgroundScene';
import { Header } from '@/components/navigation/Header';
import { About } from '@/sections/About/About';
import { Contact } from '@/sections/Contact/Contact';
import { Footer } from '@/sections/Footer/Footer';
import { Hero } from '@/sections/Hero/Hero';
import { Journey } from '@/sections/Journey/Journey';
import { Projects } from '@/sections/Projects/Projects';
import { Skills } from '@/sections/Skills/Skills';

export default function App() {
  return (
    <MotionProvider>
      <a
        href="#conteudo"
        className="sr-only-focusable fixed left-4 top-4 z-[var(--z-skip)] rounded-full bg-fg px-5 py-3 text-small font-semibold text-canvas"
      >
        Pular para o conteúdo
      </a>
      <BackgroundScene />
      <Header />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </MotionProvider>
  );
}
