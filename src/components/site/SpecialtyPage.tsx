import { Header } from "@/components/site/Header";
import { Footer, WhatsAppFloat } from "@/components/site/Footer";
import { CtaPrimary, CtaOutline, Eyebrow, PhoneIcon, WhatsAppIcon } from "@/components/site/ui-bits";
import { img, OFFICE_ADDRESS, OFFICE_LOCALITY, OFFICE_MAP_URL, PHONE_NUMBER, PHONE_NUMBER_FORMATTED, wa } from "@/lib/site";
import { specialties, type SpecialtySlug } from "@/lib/specialties";

export function SpecialtyPage({ slug }: { slug: SpecialtySlug }) {
  const d = specialties[slug];
  return (
    <>
      <Header homeNavigation />
      <main id="inicio">
        <section className="bg-editorial pt-28 pb-16 md:pt-36 md:pb-24">
          <div className="mx-auto max-w-[1440px] px-5 md:px-10">
            <nav aria-label="Ruta de navegación" className="mb-10 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <a href="/" className="underline decoration-champagne underline-offset-4 hover:text-primary">Inicio</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="font-medium text-primary">{d.label}</span>
            </nav>
            <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-20">
              <div>
                <Eyebrow>Consulta urológica · {OFFICE_LOCALITY}</Eyebrow>
                <h1 className="mt-6 break-words text-[clamp(3rem,8vw,6.4rem)] leading-[0.92] text-primary">{d.headline} <span className="block text-[clamp(2rem,5vw,3.7rem)] text-primary/80">en Culiacán</span></h1>
                <p className="mt-6 border-l border-champagne pl-5 text-lg font-semibold text-primary">{d.subhead}</p>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">{d.intro}</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <CtaPrimary href={wa()} ariaLabel="Agendar consulta por WhatsApp"><WhatsAppIcon className="h-4 w-4" /> Agendar consulta</CtaPrimary>
                  <CtaOutline href={`tel:+52${PHONE_NUMBER}`}><PhoneIcon className="h-4 w-4" /> {PHONE_NUMBER_FORMATTED}</CtaOutline>
                </div>
              </div>
              <figure className="relative min-w-0">
                <img src={img[d.photo]} alt={d.photoAlt} width={d.width} height={d.height} fetchPriority="high" decoding="async" className="aspect-[4/3] w-full rounded-[12px] object-cover object-[center_35%] lg:aspect-[4/5] lg:max-h-[620px]" />
                <figcaption className="mt-4 border-t border-border pt-4 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">Dr. Mario de la Peña · Cirujano urólogo</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="bg-background py-16 md:py-24">
          <div className="mx-auto grid max-w-[1440px] gap-10 px-5 md:px-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
            <div>
              <Eyebrow>Información para pacientes</Eyebrow>
              <h2 className="mt-5 text-[clamp(2.4rem,6vw,4.2rem)] text-primary">{d.overviewTitle}</h2>
            </div>
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">{d.overview}</p>
            <div className="grid gap-px border border-border bg-border sm:grid-cols-3 lg:col-span-2">
              {d.topics.map(([title, content]) => (
                <article key={title} className="min-w-0 bg-background p-6 md:p-9">
                  <span className="mb-6 block h-px w-10 bg-champagne" aria-hidden="true" />
                  <h3 className="text-lg font-semibold leading-snug text-primary">{title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">{content}</p>
                </article>
              ))}
            </div>
            {d.alert && <p className="border-l-2 border-champagne bg-editorial p-5 text-sm leading-relaxed text-primary lg:col-span-2">{d.alert}</p>}
          </div>
        </section>

        <section className="bg-navy py-16 text-white md:py-24">
          <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 md:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.7fr)] lg:gap-20">
            <div>
              <Eyebrow tone="light">Consulta especializada</Eyebrow>
              <h2 className="mt-6 max-w-3xl text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.96] text-white">{d.consultTitle}</h2>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-stone">{d.consult}</p>
              <CtaOutline href={wa()} tone="light" className="mt-8"><WhatsAppIcon className="h-4 w-4" /> Solicitar valoración</CtaOutline>
            </div>
            <div className="border-t border-white/20 pt-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <p className="font-display text-3xl text-white">Dr. Mario de la Peña</p>
              <p className="mt-3 text-sm leading-relaxed text-stone">Cirujano urólogo · Alta especialidad en Endourología (UNAM)</p>
              <p className="mt-4 text-sm leading-relaxed text-stone">Certificado por el Consejo Nacional Mexicano de Urología.</p>
              <p className="mt-3 text-sm text-stone">Cédula de especialidad: 12227073</p>
              <a href="/#doctor" className="mt-6 inline-block text-sm font-semibold text-white underline decoration-champagne underline-offset-4 hover:text-champagne">Conoce su formación y experiencia</a>
            </div>
          </div>
        </section>

        <section className="bg-editorial py-16 md:py-24">
          <div className="mx-auto grid max-w-[1440px] gap-10 px-5 md:px-10 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1fr)] lg:gap-20">
            <div>
              <Eyebrow>Resuelve tus dudas</Eyebrow>
              <h2 className="mt-5 text-[clamp(2.4rem,6vw,4.2rem)] text-primary">Preguntas frecuentes</h2>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">Información general para preparar tu consulta.</p>
            </div>
            <div className="min-w-0 divide-y divide-border border-y border-border">
              {d.faqs.map(([question, answer]) => (
                <details key={question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-primary [&::-webkit-details-marker]:hidden">
                    <span>{question}</span>
                    <span aria-hidden="true" className="shrink-0 text-xl font-normal group-open:hidden">+</span>
                    <span aria-hidden="true" className="hidden shrink-0 text-xl font-normal group-open:inline">−</span>
                  </summary>
                  <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{answer}</p>
                </details>
              ))}
            </div>
          </div>
          <div className="mx-auto mt-12 max-w-[1440px] px-5 md:px-10">
            <div className="border-t border-border pt-6">
              <p className="text-xs leading-relaxed text-muted-foreground">Contenido informativo basado en fuentes médicas de consulta pública. No sustituye un diagnóstico ni una indicación médica individual.</p>
              <h3 className="mt-5 text-sm font-semibold text-primary">Referencias clínicas</h3>
              <ul className="mt-2 space-y-2">
                {d.sources.map(([label, url]) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground underline decoration-champagne underline-offset-4 hover:text-primary">{label}</a></li>)}
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-background py-16 md:py-24">
          <div className="mx-auto max-w-[1440px] px-5 md:px-10">
            <Eyebrow>Especialidades relacionadas</Eyebrow>
            <h2 className="mt-5 text-[clamp(2.4rem,6vw,4.2rem)] text-primary">Explora otras áreas de atención</h2>
            <div className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-3">
              {d.related.map((related) => {
                const item = specialties[related];
                return (
                  <a key={related} href={"/" + related} className="group flex min-h-32 min-w-0 items-center justify-between gap-4 bg-background p-6 hover:bg-card">
                    <div>
                      <h3 className="text-base font-semibold text-primary">{item.label}</h3>
                      <p className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">Conocer más</p>
                    </div>
                    <span aria-hidden="true" className="text-2xl text-primary transition-transform group-hover:translate-x-1">→</span>
                  </a>
                );
              })}
            </div>
            <a href="/#especialidades" className="mt-6 inline-block text-sm font-semibold text-primary underline decoration-champagne underline-offset-4">Ver todas las especialidades</a>
            <div className="mt-14 grid gap-8 border-t border-border pt-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
              <div>
                <h2 className="text-[clamp(2.4rem,5vw,3.75rem)] text-primary">Agenda tu consulta en Culiacán</h2>
                <a href={OFFICE_MAP_URL} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm leading-relaxed text-muted-foreground underline decoration-champagne underline-offset-4">{OFFICE_ADDRESS} · Ver ubicación</a>
              </div>
              <CtaPrimary href={wa()} ariaLabel="Agendar cita por WhatsApp"><WhatsAppIcon className="h-4 w-4" /> Agendar por WhatsApp</CtaPrimary>
            </div>
          </div>
        </section>
      </main>
      <Footer homeNavigation enableMeasurement={false} />
      <WhatsAppFloat />
    </>
  );
}
