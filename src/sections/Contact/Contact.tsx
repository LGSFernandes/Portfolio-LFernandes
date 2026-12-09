import { GlassCard } from '@/components/ui/GlassCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SocialLink } from '@/components/ui/SocialLink';
import { profile, socialLinks } from '@/data/profile';
import { ContactForm } from './ContactForm';
import { EmailCard } from './EmailCard';

export function Contact() {
  return (
    <section id="contato" aria-labelledby="contato-titulo" className="section-y">
      <div className="container-page">
        <GlassCard strong className="relative overflow-hidden p-6 sm:p-10 lg:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-[radial-gradient(circle,rgb(144_101_255/0.25),transparent_68%)]"
          />
          <div className="relative grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="grid content-start gap-8 lg:col-span-5">
              <SectionHeading id="contato-titulo" title={profile.contact.title}>
                {profile.contact.text}
              </SectionHeading>
              <div className="grid gap-3">
                <EmailCard />
                <ul className="grid gap-3">
                  {socialLinks.map((link) => (
                    <li key={link.id}>
                      <SocialLink link={link} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="lg:col-span-7">
              <h3 className="mb-5 text-heading font-semibold text-fg">
                Prefere escrever por aqui?
              </h3>
              <ContactForm />
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
