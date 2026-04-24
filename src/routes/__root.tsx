import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";

const SITE_URL = "https://figma-embody.lovable.app";
const TITLE = "TeleFix — Ремонт телевизоров в Мурино | Гарантия 12 месяцев";
const DESCRIPTION = "Профессиональный ремонт телевизоров всех марок в Мурино. Бесплатная диагностика, выезд мастера за 60 минут, официальная гарантия 12 месяцев. Звоните: 8 (812) 720-09-52.";
const OG_IMAGE = `${SITE_URL}/android-chrome-512.png`;

const localBusinessLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "TeleFix",
  description: DESCRIPTION,
  url: SITE_URL,
  telephone: "+78127200952",
  image: OG_IMAGE,
  priceRange: "₽₽",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Петровский бульвар, 6к2",
    addressLocality: "Мурино",
    addressRegion: "Ленинградская область",
    postalCode: "188666",
    addressCountry: "RU",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 60.0444,
    longitude: 30.4514,
  },
  openingHoursSpecification: [{
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
    opens: "07:00",
    closes: "23:00",
  }],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "200",
  },
  areaServed: { "@type": "Place", name: "Мурино, Ленинградская область" },
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    { "@type": "Question", name: "Сколько стоит диагностика телевизора?", acceptedAnswer: { "@type": "Answer", text: "Диагностика телевизора абсолютно бесплатна. Мастер приедет к вам домой, осмотрит телевизор и назовёт точную стоимость ремонта. Вы платите только за фактически выполненные работы и запасные части." } },
    { "@type": "Question", name: "Как быстро мастер приедет?", acceptedAnswer: { "@type": "Answer", text: "В среднем мастер приезжает в течение 60 минут после вашего звонка по Мурино и ближайшим районам. Работаем ежедневно с 7:00 до 23:00." } },
    { "@type": "Question", name: "Даёте ли гарантию на ремонт?", acceptedAnswer: { "@type": "Answer", text: "Да, на все виды работ мы предоставляем официальную гарантию 12 месяцев. Гарантийный талон выдаётся вместе с чеком и договором." } },
    { "@type": "Question", name: "Какие марки телевизоров ремонтируете?", acceptedAnswer: { "@type": "Answer", text: "Samsung, LG, Sony, Philips, Panasonic, Hisense, TCL, Xiaomi, Toshiba, Sharp, Haier, BBK, Dexp и другие — более 50 брендов." } },
    { "@type": "Question", name: "Нужно ли везти телевизор в сервис?", acceptedAnswer: { "@type": "Answer", text: "В большинстве случаев — нет. До 80% поломок мастер устраняет прямо у вас дома." } },
    { "@type": "Question", name: "Как оплатить ремонт?", acceptedAnswer: { "@type": "Answer", text: "Принимаем наличные, перевод по СБП и оплату картой. Оплата только после выполнения работ — никакой предоплаты." } },
  ],
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Главная", item: SITE_URL },
  ],
};

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Страница не найдена</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          К сожалению, такой страницы не существует или она была перемещена.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            На главную
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#111111" },
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "keywords", content: "ремонт телевизоров Мурино, ремонт ТВ Мурино, замена матрицы, ремонт подсветки, Smart TV, Samsung, LG, Sony, выезд мастера, диагностика бесплатно" },
      { name: "author", content: "TeleFix" },
      { name: "robots", content: "index, follow" },
      { property: "og:locale", content: "ru_RU" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:site_name", content: "TeleFix" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "canonical", href: SITE_URL },
      { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
      { rel: "icon", type: "image/png", sizes: "16x16", href: "/favicon-16.png" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32.png" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(localBusinessLd),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(faqLd),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(breadcrumbLd),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return <Outlet />;
}
