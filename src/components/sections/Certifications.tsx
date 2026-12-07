import { ArrowUpRight } from 'lucide-react';
import GlassCard from '../GlassCard';
import Reveal from '../Reveal';
import SectionHeading from '../SectionHeading';
import { content } from '../../data/content';

/** A credential is only shown as verified when it links somewhere real. */
function hasRealCredential(url: string) {
  const value = url.trim();
  return value.length > 0 && !value.includes('[');
}

export default function Certifications() {
  const copy = content.sections.certifications;

  return (
    <section
      aria-labelledby="certifications-heading"
      className="container-page pb-section"
    >
      <Reveal>
        <SectionHeading
          id="certifications-heading"
          label={copy.label}
          heading={copy.heading}
          subtext={copy.subtext}
        />
      </Reveal>

      <Reveal
        as="ul"
        stagger
        role="list"
        className="mt-10 grid gap-4 sm:mt-14 md:grid-cols-2 lg:grid-cols-4"
      >
        {content.certifications.map((cert) => {
          const verified = hasRealCredential(cert.credentialUrl);

          return (
            <Reveal as="li" key={cert.id} className="h-full">
              <GlassCard
                as="article"
                padding="none"
                className="ticket-card flex h-full flex-col duration-fast motion-safe:[@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:border-accent/50 [@media(hover:hover)]:hover:shadow-glow"
              >
                <div className="p-6 pb-5">
                  <p className="font-mono text-label uppercase leading-none text-accent">
                    {cert.year}
                  </p>
                  <div className="mt-4 flex h-16 w-16 items-center justify-center rounded-control border border-accent/50 bg-bg">
                    {cert.logoImage ? (
                      <img
                        src={cert.logoImage}
                        alt=""
                        width={32}
                        height={32}
                        className="h-8 w-8"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="font-mono text-base font-semibold tracking-tight text-text"
                      >
                        {cert.logoText}
                      </span>
                    )}
                  </div>
                </div>

                <div
                  aria-hidden="true"
                  className="border-t border-dashed border-white/15"
                />

                <div className="flex flex-1 flex-col gap-1.5 px-6 pb-5 pt-5">
                  <h3 className="text-title text-text">{cert.title}</h3>
                  <p className="text-sm text-muted">{cert.issuer}</p>
                </div>

                {verified ? (
                  <div className="mt-auto flex items-center justify-between gap-2 px-6 pb-6">
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${content.ui.viewCredential}: ${cert.title}`}
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-control text-sm font-medium text-text transition-[color,transform] duration-micro ease-out-strong motion-safe:active:scale-[0.97] [@media(hover:hover)]:hover:text-accent"
                    >
                      {content.ui.viewCredential}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <span className="shrink-0 font-mono text-label uppercase text-accent">
                      <span aria-hidden="true" className="mr-1">
                        ●
                      </span>
                      {content.ui.verified}
                    </span>
                  </div>
                ) : null}
              </GlassCard>
            </Reveal>
          );
        })}
      </Reveal>
    </section>
  );
}
