import { createFileRoute } from "@tanstack/react-router";
import {
  Header, Hero, MarqueeBanner, Services, Process,
  Breakdowns, About, Reviews, Faq, Team, Contacts, Footer,
} from "@/components/landing/sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TeleFix — Ремонт телевизоров в Мурино | Гарантия 12 месяцев" },
      { name: "description", content: "Профессиональный ремонт телевизоров всех марок в Мурино. Бесплатная диагностика, выезд за 60 минут, гарантия 12 месяцев. Тел: 8 (812) 720-09-52" },
      { property: "og:title", content: "TeleFix — Ремонт телевизоров в Мурино" },
      { property: "og:description", content: "Профессиональный ремонт телевизоров. Диагностика бесплатно. Гарантия 12 месяцев." },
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
