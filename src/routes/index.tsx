import { createFileRoute } from "@tanstack/react-router";
import {
  Header, Hero, MarqueeBanner, Services, Process,
  Breakdowns, About, Reviews, Faq, Team, Contacts, Footer,
} from "@/components/landing/sections";

const SITE_URL = "https://figma-embody.lovable.app";
const TITLE = "TeleFix — Ремонт телевизоров в Мурино | Гарантия 12 месяцев";
const DESCRIPTION = "Ремонт телевизоров Samsung, LG, Sony, Philips и других марок в Мурино. Выезд мастера за 60 минут, бесплатная диагностика, гарантия 12 месяцев. Звоните 8 (812) 720-09-52.";
const OG_IMAGE = `${SITE_URL}/android-chrome-512.png`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:url", content: SITE_URL },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-paper text-ink">
      <Header />
      <Hero />
      <MarqueeBanner />
      <Services />
      <Process />
      <Breakdowns />
      <About />
      <Reviews />
      <Faq />
      <Team />
      <Contacts />
      <Footer />
    </main>
  );
}
