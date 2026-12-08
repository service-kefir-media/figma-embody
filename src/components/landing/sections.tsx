import heroImg from "@/assets/figma/hero.jpg";
import breakdownsImg from "@/assets/figma/breakdowns.jpg";
import aboutImg from "@/assets/figma/about.jpg";
import team1 from "@/assets/figma/team-1.jpg";
import team2 from "@/assets/figma/team-2.jpg";
import team3 from "@/assets/figma/team-3.jpg";
import team4 from "@/assets/figma/team-4.jpg";
import * as React from "react";
import {
  ShieldIcon, ClockIcon, CheckCircleIcon, ArrowRightIcon, PhoneIcon, MapPinIcon,
  TvIcon, ZapIcon, LightbulbIcon, CpuIcon, SettingsIcon, HomeIcon, AwardIcon,
  StarIcon, PlusIcon,
  ThermometerIcon, DropletIcon, AlertIcon, FileTextIcon, ToolIcon, CheckCircleIcon as CopyIcon,
} from "./icons";
import { Reveal } from "./reveal";
import { BlurText } from "./blur-text";
import { Counter } from "./counter";
import { ReviewsCarousel } from "./reviews-carousel";

const PHONE = "8 (812) 720-09-52";
const PHONE_TEL = PHONE.replace(/\D/g, "");

/* ----------------------------- shared bits ----------------------------- */

function SectionEyebrow({ num, label, dark = false }: { num: string; label: string; dark?: boolean }) {
  const color = dark ? "text-muted-paper" : "text-muted-ink";
  const line = dark ? "bg-line-dark" : "bg-line-light";
  return (
    <div className="flex items-center gap-3 h-4">
      <span className={`font-mono text-[12px] tracking-[0.1em] uppercase ${color}`}>{num}</span>
      <span className={`h-px w-12 ${line}`} />
      <span className={`text-[12px] tracking-[0.1em] uppercase ${color}`}>{label}</span>
    </div>
  );
}

function CopyPhoneButton({ className = "", label }: { className?: string; label?: string }) {
  const [copied, setCopied] = React.useState(false);
  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(PHONE);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* noop */
    }
  };
  return (
    <button
      type="button"
      onClick={onCopy}
      aria-label="Скопировать номер телефона"
      className={className}
    >
      {copied ? "Номер скопирован" : (label ?? `Скопировать ${PHONE}`)}
    </button>
  );
}

/* ------------------------------- Header ------------------------------- */

export function Header() {
  const links = [
    ["Услуги", "#services"],
    ["Как работаем", "#process"],
    ["О компании", "#about"],
    ["Команда", "#team"],
    ["Контакты", "#contacts"],
  ];
  return (
    <header className="bg-ink border-b border-line-darker">
      <div className="mx-auto max-w-[1440px] px-5 md:px-20">
        <div className="flex items-center justify-between gap-6 px-0 md:px-6 h-20">
          <a href="/" className="flex items-center gap-2 shrink-0" aria-label="TeleFix — главная">
            <span className="bg-paper rounded-md size-8 flex items-center justify-center">
              <TvIcon className="size-4 text-ink" />
            </span>
            <span className="font-mono text-[20px] tracking-[-0.025em] text-paper">TELEFIX</span>
          </a>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Главное меню">
            {links.map(([label, href]) => (
              <a key={href} href={href} className="link-underline text-[14px] font-medium tracking-[0.025em] text-[oklch(0.7_0_0)] hover:text-paper transition-colors">
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a href={`tel:${PHONE_TEL}`} className="hidden md:flex items-center gap-2 text-[14px] text-paper hover:text-accent-blue transition-colors">
              <PhoneIcon className="size-3.5" />
              <span>{PHONE}</span>
            </a>
            <a href={`tel:${PHONE_TEL}`} className="btn-anim bg-paper text-ink h-10 px-5 flex items-center text-[14px] font-medium hover:bg-[oklch(0.92_0_0)]">
              Позвонить
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

/* -------------------------------- Hero -------------------------------- */

export function Hero() {
  return (
    <section className="bg-ink relative overflow-hidden">
      <div
        aria-hidden
        className="absolute right-[-100px] top-24 size-[600px] rounded-full opacity-40 blur-[120px] pointer-events-none"
        style={{ background: "var(--accent-blue-bg)" }}
      />
      <div className="mx-auto max-w-[1440px] px-5 md:px-20 relative">
        <div className="px-0 md:px-6 pt-16 md:pt-24 pb-12 md:pb-16">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-12 items-start">
            {/* Left column */}
            <div className="lg:pt-[37px]">
              <Reveal variant="up">
                <div className="border border-line-dark inline-flex items-center gap-2 h-[34px] px-4">
                  <span className="size-2.5 rounded-full bg-accent-green opacity-60 animate-pulse-soft" />
                  <span className="text-[12px] tracking-[0.1em] uppercase text-[oklch(0.7_0_0)]">
                    Работаем ежедневно с 7:00 до 23:00
                  </span>
                </div>
              </Reveal>

              <h1 className="font-mono text-paper mt-16 leading-[0.95] tracking-[-0.025em] text-[48px] sm:text-[64px] lg:text-[88px]">
                <Reveal as="span" variant="up" delay={80} className="block">РЕМОНТ</Reveal>
                <Reveal as="span" variant="up" delay={180} className="block">ТЕЛЕВИЗОРОВ</Reveal>
                <Reveal as="span" variant="up" delay={280} className="block text-[#444] text-[20px] sm:text-[24px] lg:text-[28px] mt-3 font-mono">
                  В МУРИНО
                </Reveal>
              </h1>

              <BlurText
                as="p"
                delay={380}
                stagger={45}
                className="mt-8 max-w-[448px] text-[16px] leading-[1.625] text-[#888]"
                text="Профессиональный ремонт телевизоров всех марок и производителей. Диагностика бесплатно. Гарантия на все работы — 12 месяцев."
              />

              <Reveal delay={460}>
                <div className="mt-10 flex flex-wrap gap-3">
                  <a href={`tel:${PHONE_TEL}`} className="btn-anim group bg-paper text-ink h-[54px] px-8 inline-flex items-center justify-center gap-3 text-[14px] font-medium hover:bg-[oklch(0.92_0_0)]">
                    Позвонить мастеру
                    <ArrowRightIcon className="size-4 btn-arrow" />
                  </a>
                  <CopyPhoneButton
                    className="btn-anim border border-line-dark text-paper h-[54px] px-8 inline-flex items-center justify-center text-[14px] hover:bg-[oklch(0.22_0_0)] hover:border-paper"
                  />
                </div>
              </Reveal>

              <div className="mt-12 pt-10 border-t border-line-darker grid grid-cols-3 gap-6">
                {[
                  ["5+", "лет опыта"],
                  ["3000+", "ремонтов"],
                  ["98%", "довольных"],
                ].map(([num, label], i) => (
                  <Reveal key={label} variant="up" delay={550 + i * 100}>
                    <div className="font-mono text-paper text-[28px] sm:text-[32px] leading-none">{num}</div>
                    <div className="mt-2 text-[12px] tracking-[0.1em] uppercase text-[#555]">{label}</div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Right column — TV image */}
            <Reveal variant="scale" delay={150} className="relative h-[400px] sm:h-[500px] lg:h-[560px]">
              <div className="absolute inset-0 lg:left-6 overflow-hidden group">
                <img
                  src={heroImg}
                  alt="Современный телевизор после ремонта"
                  className="size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  width={832}
                  height={1120}
                />
                <div
                  className="absolute inset-0 opacity-60"
                  style={{
                    backgroundImage:
                      "linear-gradient(0deg, rgb(17,17,17) 0%, rgba(8,8,8,0.75) 12.5%, rgba(2,2,2,0.5) 25%, rgba(0,0,0,0.25) 37.5%, rgba(0,0,0,0) 50%)",
                  }}
                />
              </div>

              <div className="absolute -left-2 sm:-left-8 top-10 bg-accent-blue-bg border border-accent-blue-border h-[70px] w-[150px] px-5 py-4 flex items-center gap-3 animate-float">
                <ShieldIcon className="size-[18px] text-accent-blue shrink-0" />
                <div>
                  <div className="font-mono text-paper text-[14px] leading-5">ГАРАНТИЯ</div>
                  <div className="text-[12px] text-accent-blue leading-4">12 месяцев</div>
                </div>
              </div>

              {/* Wider badge so "за 60 минут" stays on one line */}
              <div className="absolute right-2 sm:right-[-16px] top-[55%] bg-[oklch(0.20_0_0)] border border-[oklch(0.27_0_0)] h-[70px] w-[180px] px-5 py-4 flex items-center gap-3 animate-float-delayed">
                <ClockIcon className="size-[18px] text-accent-yellow shrink-0" />
                <div className="min-w-0">
                  <div className="font-mono text-paper text-[14px] leading-5">ВЫЕЗД</div>
                  <div className="text-[12px] text-accent-yellow leading-4 whitespace-nowrap">за 60 минут</div>
                </div>
              </div>

              <div className="absolute left-1/2 -translate-x-1/2 bottom-2 sm:bottom-4 bg-[oklch(0.20_0_0)] border border-[oklch(0.27_0_0)] h-[42px] px-5 flex items-center gap-3 w-[211px] animate-float">
                <CheckCircleIcon className="size-4 text-[oklch(0.7_0_0)] shrink-0" />
                <span className="text-[12px] text-[oklch(0.7_0_0)]">Диагностика бесплатно</span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- Marquee ------------------------------- */

export function MarqueeBanner() {
  const items = [
    "ПРОФЕССИОНАЛЬНЫЙ РЕМОНТ",
    "ГАРАНТИЯ 12 МЕСЯЦЕВ",
    "ВЫЕЗД ЗА 60 МИНУТ",
    "ДИАГНОСТИКА БЕСПЛАТНО",
    "БОЛЕЕ 50 БРЕНДОВ",
    "ЕЖЕДНЕВНО 7:00–23:00",
    "ОФИЦИАЛЬНАЯ ГАРАНТИЯ",
    "ОПЫТ 5 ЛЕТ",
  ];
  const list = [...items, ...items];
  return (
    <div className="bg-accent-blue-bg border-y border-accent-blue-border overflow-hidden h-[62px] flex items-center">
      <div className="flex animate-marquee shrink-0 whitespace-nowrap">
        {list.map((t, i) => (
          <span key={i} className="flex items-center px-8 gap-4 font-mono text-paper text-[12px] tracking-[0.1em] uppercase">
            {t}
            <span className="text-[#2a4a80] text-[18px]">×</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ----------------------------- Services ------------------------------ */

const SERVICES = [
  { icon: TvIcon, title: "ЗАМЕНА МАТРИЦЫ", desc: "Замена экрана и матрицы телевизора любого размера. Подбираем оригинальные комплектующие.", price: "от 3 500 ₽", time: "1–2 дня" },
  { icon: ZapIcon, title: "РЕМОНТ БЛОКА ПИТАНИЯ", desc: "Устранение неисправностей блока питания: телевизор не включается, отключается, моргает индикатор.", price: "от 1 200 ₽", time: "1 день" },
  { icon: LightbulbIcon, title: "ЗАМЕНА ПОДСВЕТКИ", desc: "Замена LED-ламп и ленты подсветки. Тёмные полосы, тусклое изображение — устраним за день.", price: "от 2 000 ₽", time: "1–2 дня" },
  { icon: CpuIcon, title: "РЕМОНТ МАТЕРИНСКОЙ ПЛАТЫ", desc: "Замена и восстановление компонентов главной платы: тюнер, процессор, разъёмы.", price: "от 1 800 ₽", time: "1–3 дня" },
  { icon: SettingsIcon, title: "SMART TV И ПО", desc: "Ошибки операционной системы, сброс настроек, установка приложений и обновление прошивки.", price: "от 1 050 ₽", time: "в день обращения" },
  { icon: AwardIcon, title: "КАЛИБРОВКА И НАСТРОЙКА", desc: "Профессиональная калибровка изображения, настройка каналов и подключения внешних устройств.", price: "от 1 000 ₽", time: "в день обращения" },
  { icon: HomeIcon, title: "ВЫЕЗДНАЯ ДИАГНОСТИКА", desc: "Мастер приедет домой, определит неисправность и даст точную смету.", price: "Бесплатно", time: "за 60 минут" },
  { icon: ShieldIcon, title: "ГАРАНТИЙНЫЙ РЕМОНТ", desc: "Повторный ремонт в рамках гарантийного срока выполняется бесплатно.", price: "12 мес. гарантия", time: "по записи" },
];

export function Services() {
  return (
    <section id="services" className="bg-paper-2 py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-20">
        <div className="px-0 md:px-6">
          <Reveal>
            <SectionEyebrow num="01" label="Услуги" />
          </Reveal>
          <Reveal delay={80}>
            <div className="mt-5 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <h2 className="font-mono text-ink text-[40px] sm:text-[48px] lg:text-[56px] leading-[1] tracking-[-0.01em]">
                ЧТО МЫ<br />РЕМОНТИРУЕМ
              </h2>
              <BlurText
                className="text-[16px] leading-[1.625] text-[oklch(0.45_0_0)] lg:text-right max-w-[384px]"
                text="Ремонтируем телевизоры Samsung, LG, Sony, Philips, Hisense, TCL и других производителей"
              />
            </div>
          </Reveal>

          <div className="mt-16 bg-paper-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-paper-3">
              {SERVICES.map(({ icon: Icon, title, desc, price, time }, i) => (
                <Reveal key={title} variant="up" delay={(i % 4) * 80}>
                  <div className="group card-lift bg-paper-2 hover:bg-paper p-8 lg:p-10 lg:pb-12 min-h-[298px] lg:min-h-[340px] flex flex-col">
                    {/* Square icon container — fixed equal width & height */}
                    <div className="size-10 aspect-square border border-paper-3 bg-[oklch(0.94_0.003_100)] flex items-center justify-center shrink-0">
                      <Icon className="size-[18px] text-ink icon-pop" />
                    </div>
                    <h3 className="font-mono text-ink text-[14px] mt-14">{title}</h3>
                    <p className="mt-3 text-[14px] leading-[1.625] text-[oklch(0.45_0_0)] flex-1">{desc}</p>
                    <div className="mt-6 flex items-center justify-between">
                      <span className="font-mono text-ink text-[18px]">{price}</span>
                      <span className="text-[12px] text-muted-ink">{time}</span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={100}>
            <div className="mt-12 flex justify-center">
              <a href={`tel:${PHONE_TEL}`} className="btn-anim bg-ink text-paper h-[52px] px-10 inline-flex items-center text-[14px] font-medium hover:bg-[oklch(0.25_0_0)]">
                Позвонить и получить консультацию
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Process ------------------------------ */

const STEPS = [
  { n: "01", icon: PhoneIcon, title: "ЗВОНОК", desc: "Позвоните нам по телефону. Опишите проблему — мы сориентируем по срокам и стоимости." },
  { n: "02", icon: ToolIcon, title: "ДИАГНОСТИКА", desc: "Мастер приедет к вам домой и проведёт бесплатную диагностику телевизора." },
  { n: "03", icon: FileTextIcon, title: "СМЕТА", desc: "Предоставим точную смету на ремонт. Работа без скрытых платежей." },
  { n: "04", icon: SettingsIcon, title: "РЕМОНТ", desc: "Выполняем ремонт в удобное для вас время — на месте или в нашем сервисе." },
  { n: "05", icon: ShieldIcon, title: "ГАРАНТИЯ", desc: "Передаём готовый телевизор. Выдаём гарантийный талон на 12 месяцев." },
];

export function Process() {
  return (
    <section id="process" className="bg-ink py-32 text-paper">
      <div className="mx-auto max-w-[1440px] px-5 md:px-20">
        <div className="px-0 md:px-6">
          <Reveal><SectionEyebrow num="02" label="Порядок работы" dark /></Reveal>
          <Reveal delay={80}>
            <h2 className="font-mono text-paper text-[40px] sm:text-[48px] lg:text-[56px] leading-[1] tracking-[-0.01em] mt-5">
              КАК МЫ<br />РАБОТАЕМ
            </h2>
          </Reveal>

          <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
            {STEPS.map(({ n, icon: Icon, title, desc }, i) => (
              <Reveal key={n} variant="up" delay={i * 100} className={`${i < STEPS.length - 1 ? "lg:border-r lg:border-line-darker" : ""} ${i > 0 ? "lg:pl-8" : ""} pb-10 lg:pb-0 lg:pr-8`}>
                <div className="group">
                  <div className="font-mono text-[#222] text-[58px] leading-none transition-colors duration-500 group-hover:text-accent-blue">{n}</div>
                  <div className="mt-6 size-10 aspect-square border border-[oklch(0.22_0_0)] flex items-center justify-center transition-colors group-hover:border-paper">
                    <Icon className="size-[18px] text-paper icon-pop" />
                  </div>
                  <h3 className="font-mono text-paper text-[14px] mt-12">{title}</h3>
                  <p className="mt-3 text-[14px] leading-[1.625] text-muted-paper">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={100}>
            <div className="mt-20 border border-line-darker p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6 transition-colors hover:border-paper">
              <div>
                <h3 className="font-mono text-paper text-[20px]">СЛОЖНЫЙ СЛУЧАЙ?</h3>
                <p className="mt-2 text-[14px] text-muted-paper max-w-[600px]">
                  Мы беремся за любые неисправности. Если другие не смогли — позвоните нам.
                </p>
              </div>
              <a href={`tel:${PHONE_TEL}`} className="btn-anim bg-paper text-ink h-11 px-8 inline-flex items-center text-[14px] font-medium shrink-0">
                {PHONE}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- Breakdowns ---------------------------- */

const BREAKDOWNS = [
  { icon: ZapIcon, pct: "32% случаев", title: "ПЕРЕПАДЫ НАПРЯЖЕНИЯ", desc: "Нестабильное напряжение в сети — одна из самых частых причин выхода из строя блока питания." },
  { icon: ThermometerIcon, pct: "28% случаев", title: "ПЕРЕГРЕВ КОМПОНЕНТОВ", desc: "Забитая пылью вентиляция нарушает теплоотвод. Перегрев приводит к деградации микросхем." },
  { icon: AlertIcon, pct: "18% случаев", title: "МЕХАНИЧЕСКИЕ ПОВРЕЖДЕНИЯ", desc: "Удары, падения, давление на экран — приводят к трещинам матрицы." },
  { icon: DropletIcon, pct: "10% случаев", title: "ПОПАДАНИЕ ВЛАГИ", desc: "Конденсат, разлитые жидкости или повышенная влажность вызывают коррозию плат." },
  { icon: ClockIcon, pct: "8% случаев", title: "ИЗНОС КОМПОНЕНТОВ", desc: "Электролитические конденсаторы и светодиоды подсветки имеют ограниченный ресурс." },
  { icon: CpuIcon, pct: "4% случаев", title: "ЗАВОДСКОЙ БРАК", desc: "Некоторые серии телевизоров имеют известные конструктивные дефекты." },
];

export function Breakdowns() {
  return (
    <section className="bg-paper py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-20">
        <div className="px-0 md:px-6">
          <Reveal><SectionEyebrow num="03" label="Причины поломок" /></Reveal>
          <Reveal delay={80}>
            <div className="mt-5 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <h2 className="font-mono text-ink text-[40px] sm:text-[48px] lg:text-[56px] leading-[1] tracking-[-0.01em]">
                ПОЧЕМУ<br />ЛОМАЮТСЯ ТВ?
              </h2>
              <BlurText
                className="text-[14px] leading-[1.625] text-[oklch(0.45_0_0)] lg:text-right max-w-[384px]"
                text="Знание причины позволяет не только устранить поломку, но и предотвратить её повторение"
              />
            </div>
          </Reveal>

          <div className="mt-16 bg-paper-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px">
              {BREAKDOWNS.map(({ icon: Icon, pct, title, desc }, i) => (
                <Reveal key={title} variant="up" delay={(i % 3) * 100}>
                  <div className="group card-lift bg-paper hover:bg-paper-2 p-10 h-[272px] flex flex-col">
                    <div className="flex items-start justify-between">
                      <div className="size-10 aspect-square border border-paper-3 flex items-center justify-center shrink-0">
                        <Icon className="size-[18px] text-ink icon-pop" />
                      </div>
                      <span className="border border-paper-3 h-[26px] px-3 inline-flex items-center text-[12px] text-[oklch(0.45_0_0)]">{pct}</span>
                    </div>
                    <h3 className="font-mono text-ink text-[14px] mt-8">{title}</h3>
                    <p className="mt-3 text-[14px] leading-[1.625] text-[oklch(0.45_0_0)]">{desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal variant="scale" delay={100}>
            <div className="mt-8 relative overflow-hidden h-[280px] group">
              <img src={breakdownsImg} alt="Инструменты и компоненты для ремонта" className="absolute inset-0 size-full object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-110" loading="lazy" />
              <div className="absolute inset-0 bg-ink/70" />
              <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
                <p className="font-mono text-paper text-[24px] sm:text-[32px] tracking-[-0.01em]">ЛЮБАЯ ПОЛОМКА — НЕ ПРИГОВОР</p>
                <p className="mt-3 text-[14px] text-[oklch(0.7_0_0)] max-w-[600px]">
                  Мы восстанавливаем 97% телевизоров, которые к нам приносят
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- About -------------------------------- */

export function About() {
  return (
    <section id="about" className="bg-paper-2 py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-20">
        <div className="px-0 md:px-6">
          <Reveal><SectionEyebrow num="04" label="О компании" /></Reveal>
          <div className="mt-9 grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left */}
            <Reveal variant="left">
              <div>
                <h2 className="font-mono text-ink text-[36px] sm:text-[42px] lg:text-[48px] leading-[1] tracking-[-0.01em]">
                  TELEFIX —<br />НАДЁЖНЫЙ<br />СЕРВИС
                </h2>
                <div className="mt-8 space-y-5 text-[14px] leading-[1.625] text-[oklch(0.45_0_0)]">
                  <BlurText
                    text="TeleFix — профессиональный сервисный центр по ремонту телевизоров в Мурино (Ленинградская область). Мы работаем с 2019 года и за это время завоевали доверие тысяч клиентов благодаря честному подходу, прозрачным ценам и высокому качеству ремонта."
                  />
                  <BlurText
                    text="Наши мастера имеют профильное техническое образование и регулярно проходят переподготовку по новейшим технологиям производства телевизионной техники. Мы ремонтируем телевизоры всех типов — LED, OLED, QLED, ЖК — любых размеров и производителей."
                  />
                  <BlurText
                    text="Сервисный центр расположен по адресу: Петровский бульвар, 6к2 в Мурино. Удобный график работы — ежедневно с 7:00 до 23:00, без выходных и праздников."
                  />
                  <BlurText
                    text="Каждый ремонт сопровождается официальной гарантией 12 месяцев и пакетом документов: договор, чек, гарантийный талон."
                  />
                </div>
                <div className="mt-10 flex flex-wrap gap-3">
                  {["Официальное ИП", "Гарантийный талон", "Договор на работы", "Чек об оплате"].map(t => (
                    <span key={t} className="border border-line-light h-[34px] px-4 inline-flex items-center text-[12px] text-[oklch(0.45_0_0)] transition-colors hover:border-ink hover:text-ink">{t}</span>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Right */}
            <Reveal variant="right" delay={120}>
              <div>
                <div className="h-[340px] overflow-hidden group">
                  <img src={aboutImg} alt="Сервисный центр TeleFix в Мурино" className="size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" loading="lazy" />
                </div>
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-px bg-paper-3">
                  {[
                    { icon: AwardIcon, num: 5, suffix: "+", label: "лет на рынке", sub: "Работаем с 2019 года" },
                    { icon: SettingsIcon, num: 3000, suffix: "+", label: "ремонтов", sub: "За всё время работы" },
                    { icon: TvIcon, num: 50, suffix: "+", label: "брендов", sub: "Samsung, LG, Sony и др." },
                    { icon: MapPinIcon, num: 1, suffix: "", label: "сервис-центр", sub: "Мурино, Петровский бул., 6к2" },
                  ].map(({ icon: Icon, num, suffix, label, sub }, i) => (
                    <Reveal key={label} variant="up" delay={200 + i * 80}>
                      <div className="group card-lift bg-paper-2 hover:bg-paper p-6 h-[156px]">
                        <Icon className="size-4 text-ink icon-pop" />
                        <div className="font-mono text-ink text-[28px] sm:text-[36px] mt-3 leading-none">
                          <Counter to={num} suffix={suffix} duration={3000} />
                        </div>
                        <div className="mt-2 text-[14px] text-ink">{label}</div>
                        <div className="mt-1 text-[12px] text-[oklch(0.45_0_0)]">{sub}</div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Reviews ------------------------------- */

const REVIEWS = [
  { source: "Google", text: "Обратился с проблемой — телевизор Samsung перестал включаться. Мастер приехал в течение часа, диагностику сделали бесплатно, а ремонт занял всего 2 дня. Цена оказалась даже ниже, чем озвучивали по телефону. Гарантию выдали официально. Рекомендую!", initials: "МС", name: "Михаил Соколов", date: "Март 2025" },
  { source: "Яндекс", text: "Обращалась в TeleFix с подсветкой LG — экран был тёмный полосами. Мастер всё подробно объяснил, заменил LED-ленту. Работа выполнена аккуратно, телевизор как новый. Спасибо!", initials: "ЕФ", name: "Елена Фомина", date: "Февраль 2025" },
  { source: "2ГИС", text: "Сдавал Sony на матрицу — разбил случайно. Думал уже выбрасывать. В TeleFix нашли оригинальную деталь, поменяли за 2 дня. Качество отличное.", initials: "АП", name: "Андрей Петров", date: "Январь 2025" },
  { source: "Google", text: "Телевизор Philips после грозы просто отказывался включаться. Мастер приехал на следующее утро, выяснил, что выгорел блок питания. Заменили за день, всё работает. Очень профессионально.", initials: "ИК", name: "Игорь Карпов", date: "Декабрь 2024" },
  { source: "Яндекс", text: "Хорошие ребята, не стали накручивать цену. Smart TV Hisense зависал постоянно — оказалось, проблема с прошивкой. Обновили, настроили, объяснили, как пользоваться. Беру на заметку.", initials: "ОВ", name: "Ольга Васильева", date: "Ноябрь 2024" },
  { source: "2ГИС", text: "Обращался с TCL — пропал звук. Думал, серьёзная поломка. Оказалось, нужна была замена усилителя. Сделали за 1 день, гарантию выдали. Спасибо мастеру Алексею!", initials: "ВК", name: "Виктор Корнеев", date: "Октябрь 2024" },
];

export function Reviews() {
  return (
    <section id="reviews" className="bg-ink py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-20">
        <div className="px-0 md:px-6">
          <div className="flex flex-col gap-6">
            <div>
              <SectionEyebrow num="05" label="Отзывы" dark />
              <h2 className="font-mono text-paper text-[40px] sm:text-[48px] lg:text-[56px] leading-[1] tracking-[-0.01em] mt-5">
                ЧТО ГОВОРЯТ<br />КЛИЕНТЫ
              </h2>
            </div>

            <div className="mt-10">
              <ReviewsCarousel reviews={REVIEWS} />
            </div>
          </div>

          <div className="mt-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 pt-8 border-t border-line-darker">
            <div className="flex items-center gap-4">
              <span className="font-mono text-paper text-[40px] sm:text-[48px] leading-none">4.9</span>
              <div>
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <StarIcon key={i} className="size-3 text-accent-yellow" />
                  ))}
                </div>
                <div className="mt-1 text-[12px] text-muted-paper">Средняя оценка · 200+ отзывов</div>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              {["Google", "Яндекс", "2ГИС"].map(s => (
                <span key={s} className="border border-line-dark h-[34px] px-4 inline-flex items-center text-[14px] text-paper">{s}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- FAQ --------------------------------- */

const FAQ = [
  {
    q: "Сколько стоит диагностика телевизора?",
    a: "Диагностика телевизора абсолютно бесплатна. Мастер приедет к вам домой, осмотрит телевизор и назовёт точную стоимость ремонта. Вы платите только за фактически выполненные работы и запасные части. Если по результатам диагностики ремонт окажется нецелесообразным, вы ничего не платите.",
  },
  {
    q: "Как быстро мастер приедет?",
    a: "В среднем мастер приезжает в течение 60 минут после вашего звонка по Мурино и ближайшим районам. В часы пик или при большой загрузке возможна задержка до 1,5–2 часов — мы заранее предупредим. Работаем ежедневно с 7:00 до 23:00, без выходных и праздников.",
  },
  {
    q: "Даёте ли гарантию на ремонт?",
    a: "Да, на все виды работ мы предоставляем официальную гарантию 12 месяцев. Гарантия распространяется как на установленные нами запчасти, так и на сами работы. При повторном выходе из строя по нашей вине ремонт выполняется бесплатно. Гарантийный талон выдаётся вместе с чеком и договором.",
  },
  {
    q: "Какие марки телевизоров ремонтируете?",
    a: "Мы работаем со всеми основными производителями: Samsung, LG, Sony, Philips, Panasonic, Hisense, TCL, Xiaomi, Toshiba, Sharp, Haier, BBK, Dexp, Hyundai, Polar, Mystery и многие другие. В нашей базе более 50 брендов и более 1500 моделей. Ремонтируем как современные OLED/QLED, так и старые ЖК и плазменные телевизоры.",
  },
  {
    q: "Что делать, если телевизор не включается совсем?",
    a: "Сначала проверьте подключение к розетке и работоспособность самой розетки, а также отсоедините все внешние устройства. Попробуйте включить телевизор кнопкой на корпусе, а не пультом. Если телевизор всё равно не реагирует — позвоните нам. В большинстве случаев это неисправность блока питания, которую мы устраняем за 1 день.",
  },
  {
    q: "Нужно ли везти телевизор в сервис?",
    a: "В большинстве случаев — нет. До 80% поломок мастер устраняет прямо у вас дома: замена блока питания, подсветки, перепрошивка, настройка Smart TV. Транспортировка в сервис требуется только для сложных работ (например, замена матрицы или плотный пайочный ремонт платы). В этом случае мы сами заберём телевизор и привезём обратно.",
  },
  {
    q: "Ремонтируете телевизоры по гарантии?",
    a: "Да, мы выполняем постгарантийный ремонт телевизоров любых производителей. Если ваш телевизор находится на заводской гарантии, обращение в сторонний сервис может её аннулировать — рекомендуем сначала уточнить условия у производителя. Наша собственная 12-месячная гарантия даётся на все наши работы.",
  },
  {
    q: "Как оплатить ремонт?",
    a: "Принимаем оплату наличными мастеру после выполнения работ, переводом по СБП на карту, а также банковской картой. На все работы выдаём чек, договор и гарантийный талон. Никакой предоплаты до начала ремонта — вы платите только после того, как телевизор заработал.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="bg-paper-2 py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-20">
        <div className="px-0 md:px-6">
          <SectionEyebrow num="06" label="FAQ" />
          <h2 className="font-mono text-ink text-[40px] sm:text-[48px] lg:text-[56px] leading-[1] tracking-[-0.01em] mt-5">
            ЧАСТЫЕ<br />ВОПРОСЫ
          </h2>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <div className="border-t border-line-light">
                {FAQ.map((item, i) => (
                  <Reveal key={i} variant="up" delay={i * 50}>
                    <details className="group border-b border-line-light transition-colors hover:bg-paper" {...(i === 0 ? { open: true } : {})}>
                      <summary className="list-none cursor-pointer py-6 flex items-center justify-between gap-4 px-2 -mx-2">
                        <span className="text-ink text-[15px] font-medium transition-colors group-hover:text-accent-blue">{item.q}</span>
                        <span className="size-6 border border-line-light flex items-center justify-center shrink-0 transition-transform duration-300 group-open:rotate-180 group-hover:border-ink">
                          <PlusIcon className="size-3 text-ink group-open:hidden" />
                          <span className="hidden group-open:block">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14" /></svg>
                          </span>
                        </span>
                      </summary>
                      <div className="pb-6 px-2 -mx-2 text-[14px] leading-[1.625] text-[oklch(0.45_0_0)] animate-in fade-in slide-in-from-top-2 duration-500">{item.a}</div>
                    </details>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={100}>
                <div className="mt-10 border border-line-light p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6 transition-colors hover:border-ink">
                  <div>
                    <p className="font-mono text-ink text-[18px]">ОСТАЛИСЬ ВОПРОСЫ?</p>
                    <p className="mt-1 text-[14px] text-[oklch(0.45_0_0)]">Позвоните нам — ответим на любой вопрос бесплатно</p>
                  </div>
                  <a href={`tel:${PHONE_TEL}`} className="btn-anim border border-ink text-ink h-11 px-8 inline-flex items-center text-[14px] shrink-0 hover:bg-ink hover:text-paper">
                    {PHONE}
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- Team -------------------------------- */

const TEAM = [
  { img: team1, name: "АЛЕКСЕЙ СМИРНОВ", role: "Старший мастер", years: "12 лет опыта", spec: "Матрицы, OLED/QLED" },
  { img: team2, name: "ДМИТРИЙ КОЗЛОВ", role: "Мастер по питанию", years: "8 лет опыта", spec: "Блоки питания, инверторы" },
  { img: team3, name: "ИВАН ВОЛКОВ", role: "Специалист Smart TV", years: "6 лет опыта", spec: "ПО, прошивки, сети" },
  { img: team4, name: "СЕРГЕЙ НОВИКОВ", role: "Выездной мастер", years: "9 лет опыта", spec: "Полевые ремонты, монтаж" },
];

export function Team() {
  return (
    <section id="team" className="bg-paper py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-20">
        <div className="px-0 md:px-6">
          <SectionEyebrow num="07" label="Команда" />
          <div className="mt-5 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="font-mono text-ink text-[40px] sm:text-[48px] lg:text-[56px] leading-[1] tracking-[-0.01em]">
              НАШИ<br />СПЕЦИАЛИСТЫ
            </h2>
            <BlurText
              className="text-[14px] leading-[1.625] text-[oklch(0.45_0_0)] lg:text-right max-w-[320px]"
              text="Каждый мастер имеет профильное образование и проходит регулярное обучение"
            />
          </div>

          {/* Compact horizontal cards: small photo + info side-by-side */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-px bg-paper-3 border border-paper-3">
            {TEAM.map((m, i) => (
              <Reveal key={m.name} variant="up" delay={i * 100}>
                <article className="group card-lift bg-paper hover:bg-paper-2 p-6 flex gap-5 items-start h-full">
                  <div className="size-24 sm:size-28 shrink-0 overflow-hidden bg-paper-3">
                    <img
                      src={m.img}
                      alt={`Мастер ${m.name}`}
                      className="size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                      loading="lazy"
                      width={512}
                      height={640}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-mono text-ink text-[14px] transition-colors group-hover:text-accent-blue">{m.name}</h3>
                    <p className="mt-2 text-[13px] text-[oklch(0.45_0_0)]">{m.role}</p>
                    <div className="mt-4 flex flex-col gap-1.5">
                      <span className="border border-line-light h-[24px] px-2.5 inline-flex items-center text-[11px] text-[oklch(0.45_0_0)] w-fit">{m.years}</span>
                      <span className="text-[11px] text-[oklch(0.45_0_0)]">{m.spec}</span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={100}>
            <div className="mt-12 border border-line-light p-8 transition-colors hover:border-ink">
              <p className="font-mono text-ink text-[14px]">СЕРТИФИКАЦИЯ И ОБУЧЕНИЕ</p>
              <p className="mt-3 text-[14px] leading-[1.625] text-[oklch(0.45_0_0)] max-w-[700px]">
                Все мастера TeleFix регулярно проходят профессиональное обучение в авторизованных центрах Samsung, LG и Sony. Мы используем оригинальные комплектующие и сертифицированное диагностическое оборудование.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Contacts ------------------------------ */

export function Contacts() {
  return (
    <section id="contacts" className="bg-ink py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-20">
        <div className="px-0 md:px-6">
          <SectionEyebrow num="08" label="Контакты" dark />
          <h2 className="font-mono text-paper text-[40px] sm:text-[48px] lg:text-[56px] leading-[1] tracking-[-0.01em] mt-5">
            СВЯЖИТЕСЬ<br />С НАМИ
          </h2>
          <BlurText
            className="mt-6 text-[15px] leading-[1.625] text-muted-paper max-w-[600px]"
            text="Самый быстрый способ — позвонить или скопировать номер. Мы не используем мессенджеры и формы обратной связи: ваш звонок — это уже заявка."
          />

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Left — info */}
            <Reveal variant="left">
              <div>
                <div className="border-t border-[oklch(0.13_0_0)]">
                  {[
                    { icon: PhoneIcon, label: "Телефон", main: PHONE, sub: "Звоните в любое время — с 7:00 до 23:00" },
                    { icon: ClockIcon, label: "График работы", main: "Ежедневно 7:00–23:00", sub: "Без выходных и праздников" },
                    { icon: MapPinIcon, label: "Адрес", main: "Петровский бул., 6к2", sub: "Мурино, Ленинградская обл., 188666" },
                  ].map(({ icon: Icon, label, main, sub }) => (
                    <div key={label} className="group border-b border-[oklch(0.13_0_0)] flex gap-5 p-6 transition-colors hover:bg-[oklch(0.16_0_0)]">
                      <div className="size-10 aspect-square border border-line-dark flex items-center justify-center shrink-0 transition-colors group-hover:border-paper">
                        <Icon className="size-[17px] text-paper icon-pop" />
                      </div>
                      <div>
                        <div className="text-[12px] tracking-[0.1em] uppercase text-muted-paper">{label}</div>
                        <div className="mt-1 text-[18px] text-paper">{main}</div>
                        <div className="mt-1 text-[12px] text-muted-paper">{sub}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-10 group border border-line-dark min-h-[200px] flex flex-col items-center justify-center text-center px-6 py-6 transition-colors hover:border-paper">
                  <MapPinIcon className="size-4 text-accent-blue animate-pulse-soft" />
                  <p className="mt-3 text-[14px] text-paper">Петровский бул., 6к2, Мурино</p>
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href="https://yandex.ru/maps/?text=Мурино%20Петровский%20бульвар%206к2"
                      target="_blank"
                      rel="noreferrer"
                      className="btn-anim border border-line-dark h-[34px] px-4 inline-flex items-center text-[14px] text-paper hover:bg-[oklch(0.22_0_0)]"
                    >
                      Яндекс.Карты →
                    </a>
                    <a
                      href="https://maps.app.goo.gl/q9jFVs7i9HChxmgR8"
                      target="_blank"
                      rel="noreferrer"
                      className="btn-anim border border-line-dark h-[34px] px-4 inline-flex items-center text-[14px] text-paper hover:bg-[oklch(0.22_0_0)]"
                    >
                      Google Maps →
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right — call-to-call card (no form) */}
            <Reveal variant="right" delay={120}>
              <div className="border border-line-darker p-10 transition-colors hover:border-paper flex flex-col h-full">
                <p className="font-mono text-paper text-[20px]">ОСНОВНОЙ СПОСОБ СВЯЗИ</p>
                <p className="mt-2 text-[14px] text-muted-paper">
                  Один звонок — и мастер выезжает. Без форм, мессенджеров и долгих переписок.
                </p>

                <div className="mt-10 flex flex-col items-start gap-6">
                  <a
                    href={`tel:${PHONE_TEL}`}
                    className="font-mono text-paper text-[32px] sm:text-[40px] lg:text-[48px] leading-none tracking-[-0.02em] hover:text-accent-blue transition-colors"
                  >
                    {PHONE}
                  </a>
                  <p className="text-[12px] tracking-[0.1em] uppercase text-muted-paper">Звонки бесплатно по всей России</p>
                </div>

                <div className="mt-auto pt-10 flex flex-col sm:flex-row gap-3">
                  <a
                    href={`tel:${PHONE_TEL}`}
                    className="btn-anim group flex-1 bg-paper text-ink h-[54px] px-6 inline-flex items-center justify-center gap-3 text-[14px] font-medium hover:bg-[oklch(0.92_0_0)]"
                  >
                    <PhoneIcon className="size-4" />
                    Позвонить сейчас
                    <ArrowRightIcon className="size-4 btn-arrow" />
                  </a>
                  <CopyPhoneButton
                    label="Скопировать номер"
                    className="btn-anim flex-1 border border-line-dark text-paper h-[54px] px-6 inline-flex items-center justify-center gap-3 text-[14px] hover:bg-[oklch(0.22_0_0)] hover:border-paper"
                  />
                </div>

                <div className="mt-8 grid grid-cols-3 gap-px bg-line-darker border border-line-darker">
                  {[
                    { icon: ClockIcon, t: "60 мин", s: "выезд" },
                    { icon: ShieldIcon, t: "12 мес", s: "гарантия" },
                    { icon: CopyIcon, t: "0 ₽", s: "диагностика" },
                  ].map(({ icon: Icon, t, s }) => (
                    <div key={s} className="bg-ink p-4 flex flex-col items-center text-center gap-1">
                      <Icon className="size-4 text-accent-blue" />
                      <div className="font-mono text-paper text-[14px] mt-1">{t}</div>
                      <div className="text-[11px] text-muted-paper uppercase tracking-[0.1em]">{s}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- Footer ------------------------------- */

export function Footer() {
  return (
    <footer className="bg-ink-2 border-t border-ink">
      <div className="mx-auto max-w-[1440px] px-5 md:px-20">
        <div className="px-0 md:px-6 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-paper rounded-md size-8 flex items-center justify-center">
                <TvIcon className="size-4 text-ink" />
              </span>
              <span className="font-mono text-paper text-[20px] tracking-[-0.025em]">TELEFIX</span>
            </div>
            <p className="mt-5 text-[14px] leading-[1.625] text-[#444]">
              Профессиональный ремонт телевизоров в Мурино. С 2019 года.
            </p>
            <a href={`tel:${PHONE_TEL}`} className="mt-6 inline-flex items-center gap-2 text-[14px] text-paper">
              <PhoneIcon className="size-3.5" />
              <span className="font-mono">{PHONE}</span>
            </a>
          </div>

          <div>
            <p className="text-[12px] tracking-[0.1em] uppercase text-line-dark">Навигация</p>
            <nav className="mt-5 grid grid-cols-2 gap-y-3 gap-x-4" aria-label="Подвал — навигация">
              {[
                ["Услуги", "#services"],
                ["Как работаем", "#process"],
                ["О компании", "#about"],
                ["Отзывы", "#reviews"],
                ["FAQ", "#faq"],
                ["Команда", "#team"],
                ["Контакты", "#contacts"],
              ].map(([l, h]) => (
                <a key={l} href={h} className="text-[14px] text-muted-paper hover:text-paper transition-colors">{l}</a>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-[12px] tracking-[0.1em] uppercase text-line-dark">Контакты</p>
            <div className="mt-5 space-y-4">
              <div className="flex gap-3">
                <MapPinIcon className="size-3.5 text-muted-paper mt-1 shrink-0" />
                <p className="text-[14px] leading-[1.5] text-muted-paper">
                  Петровский бул., 6к2,<br />Мурино, Ленинградская обл., 188666
                </p>
              </div>
              <div className="flex gap-3">
                <ClockIcon className="size-3.5 text-muted-paper mt-1 shrink-0" />
                <p className="text-[14px] leading-[1.5] text-muted-paper">
                  Ежедневно 7:00–23:00<br />Без выходных
                </p>
              </div>
            </div>
          </div>

          <div>
            <p className="text-[12px] tracking-[0.1em] uppercase text-line-dark">Вызов мастера</p>
            <p className="mt-5 text-[14px] leading-[1.625] text-muted-paper">
              Мастер приедет в течение часа. Диагностика бесплатна.
            </p>
            <a href={`tel:${PHONE_TEL}`} className="mt-6 w-full bg-paper text-ink h-11 inline-flex items-center justify-center text-[14px] font-medium hover:bg-[oklch(0.92_0_0)] transition-colors">
              Позвонить
            </a>
          </div>
        </div>

        <div className="px-0 md:px-6 py-8 border-t border-ink flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-[12px] text-line-dark">© 2019–2026 TeleFix. Все права защищены.</p>
          <div className="flex flex-wrap gap-6">
            <a href={`tel:${PHONE_TEL}`} className="text-[12px] text-muted-paper hover:text-paper transition-colors">Связаться: {PHONE}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
