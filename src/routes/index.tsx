import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero, AuthorityStrip, EditorialBand } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { Endourology, Gallery } from "@/components/site/Endourology";
import { Process, Office } from "@/components/site/Process";
import { Testimonials, Faq, Contact } from "@/components/site/FaqContact";
import { Footer, WhatsAppFloat } from "@/components/site/Footer";
import {
  img,
  social,
  OFFICE_CITY,
  OFFICE_STATE,
  OFFICE_LOCALITY,
  OFFICE_STREET,
  OFFICE_POSTAL_CODE,
  OFFICE_MAP_URL,
  PHONE_NUMBER,
} from "@/lib/site";

const SITE_URL = "https://urologodrmariodelapena.com/";
const TITLE = `Urólogo en ${OFFICE_CITY} | Dr. Mario de la Peña – Endourología`;
const DESCRIPTION = `Consulta de urología en ${OFFICE_LOCALITY}. Atención de cálculos renales, próstata y cirugía de mínima invasión con el Dr. Mario de la Peña. Agenda tu cita.`;
const SOCIAL_IMAGE = new URL(img.heroEditorial, SITE_URL).href;
const IMAGE_ALT = "Dr. Mario de la Peña, cirujano urólogo y endourólogo en Culiacán";
const PHYSICIAN_ID = `${SITE_URL}#physician`;
const WEBSITE_ID = `${SITE_URL}#website`;

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:image", content: SOCIAL_IMAGE },
      { property: "og:image:type", content: "image/webp" },
      { property: "og:image:alt", content: IMAGE_ALT },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: SOCIAL_IMAGE },
      { name: "twitter:image:alt", content: IMAGE_ALT },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Physician",
              "@id": PHYSICIAN_ID,
              name: "Dr. Mario de la Peña",
              url: SITE_URL,
              image: new URL(img.retratoScrubs, SITE_URL).href,
              logo: new URL(img.logo, SITE_URL).href,
              medicalSpecialty: "https://schema.org/Urologic",
              description: `Cirujano urólogo con alta especialidad en Endourología en ${OFFICE_LOCALITY}. Atención de cálculos renales, próstata y cirugía urológica.`,
              telephone: `+52${PHONE_NUMBER}`,
              address: {
                "@type": "PostalAddress",
                streetAddress: OFFICE_STREET,
                postalCode: OFFICE_POSTAL_CODE,
                addressLocality: OFFICE_CITY,
                addressRegion: OFFICE_STATE,
                addressCountry: "MX",
              },
              areaServed: {
                "@type": "City",
                name: OFFICE_CITY,
                containedInPlace: {
                  "@type": "State",
                  name: OFFICE_STATE,
                },
              },
              hasMap: OFFICE_MAP_URL,
              sameAs: [
                social.instagram,
                social.facebook,
                "https://www.doctoralia.com.mx/perfil/mario-de-la-pena",
              ],
            },
            {
              "@type": "WebSite",
              "@id": WEBSITE_ID,
              url: SITE_URL,
              name: "Dr. Mario de la Peña",
              inLanguage: "es-MX",
              publisher: { "@id": PHYSICIAN_ID },
            },
            {
              "@type": "WebPage",
              "@id": `${SITE_URL}#webpage`,
              url: SITE_URL,
              name: TITLE,
              description: DESCRIPTION,
              inLanguage: "es-MX",
              isPartOf: { "@id": WEBSITE_ID },
              about: { "@id": PHYSICIAN_ID },
            },
          ],
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <AuthorityStrip />
        <EditorialBand />
        <About />
        <Services />
        <Endourology />
        <Gallery />
        <Process />
        <Office />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
