"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Menu,
  X,
  ArrowRight,
  BellRing,
  CalendarDays,
  CheckCircle2,
  Repeat,
  ShieldCheck,
  Calculator,
  Smartphone,
  Clock3,
  AlertCircle,
  ClipboardList,
  MessageSquareText,
  RefreshCw,
  MonitorSmartphone,
  type LucideIcon,
} from "lucide-react";
import {
  gsap,
  registerVitrineGsap,
  useGSAP,
} from "./_lib/gsap";

registerVitrineGsap();

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[#0F766E]/20 bg-[#E0FDF8] px-4 py-1.5 text-[12px] font-bold uppercase tracking-widest text-[#0F766E]">
      {children}
    </span>
  );
}

function SectionHeading({
  eyebrow,
  title,
  desc,
  center = false,
}: {
  eyebrow?: string;
  title: string;
  desc?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "text-center" : ""}>
      {eyebrow ? (
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
          {eyebrow}
        </p>
      ) : null}

      <h2 tabIndex={-1} className="mt-4 text-3xl font-black leading-tight tracking-tight text-[#10201E] md:text-5xl">
        {title}
      </h2>

      {desc ? (
        <p
          className={`mt-5 text-lg leading-8 text-[#5F706D] ${
            center ? "mx-auto max-w-3xl" : "max-w-3xl"
          }`}
        >
          {desc}
        </p>
      ) : null}
    </div>
  );
}

function StatCard({
  value,
  label,
  sub,
}: {
  value: string;
  label: string;
  sub?: string;
}) {
  return (
    <div className="rounded-[28px] border border-[#D7E8E3] bg-white p-6 shadow-[0_18px_50px_-35px_rgba(15,118,110,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0F766E]/25">
      <p className="text-3xl font-black tracking-tight text-[#10201E] md:text-4xl">
        {value}
      </p>
      <p className="mt-2 font-bold text-[#10201E]">{label}</p>
      {sub ? (
        <p className="mt-1 text-xs leading-relaxed text-[#5F706D]">{sub}</p>
      ) : null}
    </div>
  );
}

function FeatureCard({
  title,
  desc,
  icon: Icon,
}: {
  title: string;
  desc: string;
  icon: LucideIcon;
}) {
  return (
    <div className="group relative overflow-hidden rounded-[32px] border border-[#D7E8E3] bg-white p-8 shadow-[0_18px_50px_-38px_rgba(15,118,110,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0F766E]/25 hover:shadow-[0_24px_60px_-35px_rgba(15,118,110,0.42)]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#E0FDF8]/0 to-[#E0FDF8] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative z-10 mb-6 inline-flex rounded-2xl bg-[#E0FDF8] p-4 text-[#0F766E] transition-colors group-hover:bg-[#0F766E] group-hover:text-white">
        <Icon size={24} strokeWidth={2} />
      </div>

      <h3 className="relative z-10 text-xl font-bold text-[#10201E]">
        {title}
      </h3>

      <p className="relative z-10 mt-3 text-sm leading-relaxed text-[#5F706D]">
        {desc}
      </p>
    </div>
  );
}

function StepCard({
  number,
  title,
  desc,
}: {
  number: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="rounded-[32px] border border-[#D7E8E3] bg-white p-8 shadow-[0_18px_50px_-38px_rgba(15,118,110,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0F766E]/25">
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E0FDF8] text-lg font-black text-[#0F766E]">
        {number}
      </div>
      <h3 className="mt-6 text-xl font-bold text-[#10201E]">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-[#5F706D]">{desc}</p>
    </div>
  );
}

function PricingCard({
  tier,
  price,
  subtitle,
  valueLine,
  features,
  highlight = false,
}: {
  tier: string;
  price: string;
  subtitle: string;
  valueLine: string;
  features: string[];
  highlight?: boolean;
}) {
  return (
    <div
      className={`relative flex h-full flex-col rounded-[32px] p-5 transition-all duration-300 ${
        highlight
          ? "border-2 border-[#0F766E]/35 bg-gradient-to-b from-[#E0FDF8] via-white to-[#F6FBF9] shadow-[0_24px_65px_-34px_rgba(15,118,110,0.45)]"
          : "border border-[#D7E8E3] bg-white shadow-[0_18px_50px_-40px_rgba(15,118,110,0.3)]"
      }`}
    >
      {highlight ? (
        <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-[#0F766E] px-4 py-1 text-[11px] font-black uppercase text-white">
          Pacote recomendado
        </span>
      ) : null}

      <div>
        <h3 className="text-[22px] font-black tracking-tight text-[#10201E]">
          {tier}
        </h3>
        <p className="mt-1.5 text-sm text-[#5F706D]">{subtitle}</p>
      </div>

      <div className="mt-5 flex items-end gap-1">
        {price === "Sob proposta" ? (
          <span className="text-4xl font-black tracking-tight text-[#10201E]">
            {price}
          </span>
        ) : (
          <>
            <span className="mb-1 text-sm text-[#5F706D]">R$</span>
            <span className="text-4xl font-black tracking-tight text-[#10201E]">
              {price}
            </span>
            <span className="mb-1 text-sm text-[#5F706D]">/mês</span>
          </>
        )}
      </div>

      <div className="mt-4 rounded-2xl border border-[#D7E8E3] bg-[#EEF8F5] p-3">
        <p className="text-sm font-semibold leading-5 text-[#10201E]">
          {valueLine}
        </p>
      </div>

      <ul className="mt-5 flex-1 space-y-2.5 text-sm leading-5 text-[#5F706D]">
        {features.map((feature, index) => (
          <li key={index} className="flex gap-3">
            <CheckCircle2
              size={17}
              className="mt-0.5 shrink-0 text-[#0F766E]"
            />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <Link
        href="/solicitar-implantacao"
        className={`mt-5 w-full rounded-xl py-3 text-center text-sm font-bold transition-all ${
          highlight
            ? "bg-[#0F766E] text-white hover:bg-[#0B4F4A]"
            : "border border-[#D7E8E3] bg-white text-[#10201E] hover:border-[#0F766E]/30 hover:bg-[#F6FBF9]"
        }`}
      >
        Solicitar proposta
      </Link>
    </div>
  );
}

function DashboardMock() {
  return (
    <div className="relative w-full">
      <div className="absolute -inset-5 rounded-[40px] bg-[#14B8A6]/15 blur-3xl" />

      <div className="relative overflow-hidden rounded-[34px] border border-[#D7E8E3] bg-white p-4 shadow-[0_30px_90px_-45px_rgba(15,118,110,0.45)]">
        <div className="mb-4 flex items-center justify-between rounded-[24px] border border-[#D7E8E3] bg-[#F6FBF9] px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E0FDF8] text-[#0F766E]">
              <CalendarDays size={24} />
            </div>

            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.22em] text-[#0F766E]">
                MedTurn • Painel administrativo
              </p>
              <h3 className="mt-1 text-lg font-black tracking-tight text-[#10201E]">
                Hospital São Lucas
              </h3>
              <p className="mt-1 text-[10px] font-semibold text-[#5F706D]">
                Perfil: Coordenação
              </p>
            </div>
          </div>

          <span className="hidden rounded-2xl bg-[#E0FDF8] px-3 py-1.5 text-[9px] font-black uppercase tracking-wider text-[#0F766E] sm:inline-flex">
            Online
          </span>
        </div>

        <div className="grid gap-3 xl:grid-cols-[1.3fr_0.85fr]">
          <section className="space-y-3">
            <div className="rounded-[26px] border border-[#D7E8E3] bg-[#F6FBF9] p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-widest text-[#0F766E]">
                    Ações rápidas
                  </p>
                  <h3 className="mt-1 text-base font-black tracking-tight text-[#10201E]">
                    Rotina da coordenação
                  </h3>
                </div>

                <span className="rounded-2xl border border-[#D7E8E3] bg-white px-3 py-1.5 text-[9px] font-black uppercase tracking-wider text-[#5F706D]">
                  Atualizado
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {[
                  {
                    eyebrow: "Escala",
                    title: "Escala mensal",
                    desc: "Visualize e edite plantões.",
                    tag: "Abrir",
                    tone: "primary",
                    icon: CalendarDays,
                  },
                  {
                    eyebrow: "Comunicação",
                    title: "Mensagem do plantão",
                    desc: "Texto diário por turno.",
                    tag: "Gerar",
                    tone: "default",
                    icon: MessageSquareText,
                  },
                  {
                    eyebrow: "Financeiro",
                    title: "Relatório",
                    desc: "Conferência mensal.",
                    tag: "Abrir",
                    tone: "default",
                    icon: Calculator,
                  },
                  {
                    eyebrow: "Segurança",
                    title: "Ver conflitos",
                    desc: "Sobreposições detectadas.",
                    tag: "2",
                    tone: "warning",
                    icon: ShieldCheck,
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className={`rounded-[22px] border p-3 ${
                      item.tone === "primary"
                        ? "border-[#0F766E]/15 bg-[#E0FDF8]"
                        : item.tone === "warning"
                        ? "border-amber-200 bg-amber-50"
                        : "border-[#D7E8E3] bg-white"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex gap-2.5">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                            item.tone === "warning"
                              ? "bg-amber-100 text-amber-600"
                              : "bg-[#E0FDF8] text-[#0F766E]"
                          }`}
                        >
                          <item.icon size={16} />
                        </div>

                        <div>
                          <p
                            className={`text-[8px] font-black uppercase tracking-widest ${
                              item.tone === "warning"
                                ? "text-amber-600"
                                : "text-[#0F766E]"
                            }`}
                          >
                            {item.eyebrow}
                          </p>
                          <h4 className="mt-1 text-[13px] font-black text-[#10201E]">
                            {item.title}
                          </h4>
                        </div>
                      </div>

                      <span
                        className={`rounded-xl px-2 py-0.5 text-[8px] font-black ${
                          item.tone === "warning"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-[#F6FBF9] text-[#5F706D]"
                        }`}
                      >
                        {item.tag}
                      </span>
                    </div>

                    <p className="mt-2 text-[10px] leading-relaxed text-[#5F706D]">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[26px] border border-amber-200 bg-amber-50 p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-widest text-amber-600">
                    Prioridade agora
                  </p>
                  <h3 className="mt-1 text-lg font-black tracking-tight text-[#10201E]">
                    2 conflitos detectados
                  </h3>
                  <p className="mt-1 text-xs text-[#5F706D]">
                    Possível sobreposição de plantões no próximo mês.
                  </p>
                </div>

                <span className="w-fit rounded-2xl bg-amber-500 px-3 py-2 text-[10px] font-black uppercase tracking-wider text-white shadow-sm">
                  Ver conflitos
                </span>
              </div>
            </div>

            <div className="rounded-[26px] border border-[#D7E8E3] bg-[#F6FBF9] p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-widest text-[#0F766E]">
                    Guia operacional
                  </p>

                  <h3 className="mt-1 text-base font-black tracking-tight text-[#10201E]">
                    Próximos passos
                  </h3>
                </div>

                <div className="grid gap-2 text-[10px] leading-relaxed text-[#5F706D] sm:grid-cols-2">
                  {[
                    "Organizar escala mensal",
                    "Solicitar disponibilidade",
                    "Acompanhar relatório",
                    "Enviar aviso aos plantonistas",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 rounded-2xl border border-[#D7E8E3] bg-white px-3 py-1.5"
                    >
                      <CheckCircle2
                        size={12}
                        className="shrink-0 text-[#0F766E]"
                      />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <div className="rounded-[26px] border border-[#D7E8E3] bg-[#F6FBF9] p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-widest text-[#0F766E]">
                    Central de pendências
                  </p>
                  <h3 className="mt-1 text-base font-black tracking-tight text-[#10201E]">
                    Trocas e disponibilidade
                  </h3>
                </div>

                <RefreshCw size={15} className="text-[#5F706D]" />
              </div>

              <div className="mt-3 space-y-2.5">
                <div className="rounded-[22px] border border-emerald-200 bg-emerald-50 px-3 py-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#10201E]">
                      Dra. Marina
                    </span>
                    <span className="rounded-full border border-sky-200 bg-sky-50 px-2 py-0.5 text-[9px] text-sky-700">
                      Em processo
                    </span>
                  </div>

                  <p className="mt-2 text-[11px] leading-relaxed text-[#5F706D]">
                    <span className="font-bold text-emerald-700">
                      ● Dr. João aceitou
                    </span>{" "}
                    a troca — clique para confirmar
                  </p>

                  <div className="mt-1.5 text-[9px] text-[#7A8B87]">
                    Sex, 15/05/2026 • Noite
                  </div>
                </div>

                <div className="rounded-[22px] border border-blue-200 bg-blue-50 px-3 py-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#10201E]">
                      Dr. Pedro
                    </span>
                    <span className="rounded-full border border-blue-200 bg-white px-2 py-0.5 text-[9px] text-blue-700">
                      Oferta direcionada
                    </span>
                  </div>

                  <p className="mt-2 text-[11px] leading-relaxed text-[#5F706D]">
                    Oferta enviada para Dra. Ana aguardando aceite.
                  </p>

                  <div className="mt-1.5 text-[9px] text-[#7A8B87]">
                    Sáb, 16/05/2026 • Tarde
                  </div>
                </div>

                <div className="h-px bg-[#D7E8E3]" />

                <div>
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-black uppercase tracking-widest text-[#5F706D]">
                      Disponibilidades
                    </p>

                    <span className="rounded-full bg-white px-2.5 py-1 text-[9px] font-black text-[#5F706D]">
                      8
                    </span>
                  </div>

                  <div className="mt-2 space-y-2">
                    {[
                      [
                        "Dra. Camila",
                        "17/05/2026",
                        "Manhã",
                        "text-emerald-700 bg-emerald-100",
                      ],
                      [
                        "Dr. Rafael",
                        "18/05/2026",
                        "Noite",
                        "text-purple-700 bg-purple-100",
                      ],
                    ].map(([name, date, period, chip]) => (
                      <div
                        key={name}
                        className="rounded-2xl border border-[#D7E8E3] bg-white px-3 py-2.5 text-[10px]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-[#10201E]">
                            {name}
                          </span>
                          <span className="text-[9px] text-[#7A8B87]">
                            14/05
                          </span>
                        </div>

                        <div className="mt-1.5 text-[#5F706D]">
                          Disp. para{" "}
                          <strong className="text-[#10201E]">{date}</strong>
                        </div>

                        <span
                          className={`mt-1.5 inline-flex rounded-full px-2 py-0.5 text-[9px] ${chip}`}
                        >
                          {period}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[26px] border border-[#0F766E]/15 bg-[#E0FDF8] p-4">
              <p className="text-[9px] font-black uppercase tracking-widest text-[#0F766E]">
                Multihospital
              </p>

              <h3 className="mt-1 text-base font-black tracking-tight text-[#10201E]">
                Pendências em outras unidades
              </h3>

              <p className="mt-1.5 text-[10px] leading-relaxed text-[#5F706D]">
                Trocas de plantão aguardando aprovação da coordenação.
              </p>

              <div className="mt-3 rounded-3xl border border-[#0F766E]/10 bg-white px-3 py-2.5 text-[10px]">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-black text-[#10201E]">Hospital Norte</p>
                    <p className="mt-1 font-bold text-[#0F766E]">
                      2 aguardando confirmação
                    </p>
                  </div>

                  <span className="whitespace-nowrap rounded-2xl bg-[#EEF8F5] px-3 py-1.5 text-[9px] font-black text-[#0F766E]">
                    Abrir
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="mt-4 rounded-[24px] border border-[#D7E8E3] bg-[#F6FBF9] px-4 py-3">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-[9px] font-black uppercase tracking-widest text-[#0F766E]">
                Visão demonstrativa
              </p>

              <p className="mt-1 text-[11px] leading-relaxed text-[#5F706D]">
                Interface baseada no painel administrativo real em uso.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {["Escala", "Trocas", "Conflitos", "Relatórios"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#D7E8E3] bg-white px-3 py-1 text-[9px] font-bold text-[#5F706D]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MedTurnVitrine() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const heroScope = useRef<HTMLElement>(null);
  const painScope = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);
  const desktopNavRef = useRef<HTMLElement>(null);

  const commercialHref = "/solicitar-implantacao";

  const navLinks = [
    { href: "#solucao", label: "Solução" },
    { href: "#multihospital", label: "Grupos médicos" },
    { href: "#ecossistema", label: "Ecossistema" },
    { href: "#implantacao", label: "Implantação" },
    { href: "#precos", label: "Planos" },
  ];

  const hospitals = [
    {
      name: "Hospital Geral de Vitória da Conquista",
      src: "/brand/logo-hgvc2.png",
      width: 320,
      height: 110,
    },
    {
      name: "Hospital Afrânio Peixoto",
      src: "/brand/logo-afranio-peixoto2.png",
      width: 546,
      height: 182,
    },
    {
      name: "Hospital Municipal Esaú Matos",
      src: "/brand/logo-esau-matos.png",
      width: 285,
      height: 98,
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const bottom =
        heroScope.current?.getBoundingClientRect().bottom ?? 0;

      setIsScrolled(bottom <= 88);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const updateMotion = () => {
      const video = videoRef.current;

      if (!video) return;

      if (media.matches) {
        video.pause();
      } else {
        void video.play().catch(() => {});
      }
    };

    updateMotion();

    media.addEventListener("change", updateMotion);

    return () => {
      media.removeEventListener("change", updateMotion);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    const desktop = window.matchMedia("(min-width: 64rem)");

    document.body.style.overflow = "hidden";

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handleBreakpoint = () => {
      if (!desktop.matches) return;

      const focused = document.activeElement;
      if (
        focused === menuButtonRef.current ||
        mobileNavRef.current?.contains(focused)
      ) {
        desktopNavRef.current?.querySelector("a")?.focus();
      }

      setIsMenuOpen(false);
    };

    window.addEventListener("keydown", handleKey);
    desktop.addEventListener("change", handleBreakpoint);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
      desktop.removeEventListener("change", handleBreakpoint);
    };
  }, [isMenuOpen]);

  useGSAP(
    () => {
      const motion = gsap.matchMedia(heroScope.current ?? undefined);

      motion.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(".vitrine-hero-video", { scale: 1.025, autoAlpha: 0.9 });
        gsap.set(".vitrine-hero-tension", { autoAlpha: 1 });
        gsap.set(
          ".vitrine-hero-kicker, .vitrine-hero-word, .vitrine-hero-copy, .vitrine-hero-actions, .vitrine-hero-proof",
          { autoAlpha: 0, y: 16 }
        );

        const timeline = gsap.timeline({
          defaults: { ease: "power3.out" },
          delay: 0.08,
        });

        timeline
          .to(".vitrine-hero-video", {
            autoAlpha: 1,
            scale: 1,
            duration: 0.55,
            ease: "expo.out",
          })
          .to(
            ".vitrine-hero-tension",
            {
              autoAlpha: 0,
              duration: 0.25,
              ease: "power3.out",
            },
            "-=0.25"
          )
          .to(
            ".vitrine-hero-kicker",
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.38,
            },
            "-=0.05"
          )
          .to(
            ".vitrine-hero-word",
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.07,
              ease: "power3.out",
            },
            "-=0.02"
          )
          .to(
            ".vitrine-hero-copy, .vitrine-hero-actions, .vitrine-hero-proof",
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.42,
              stagger: 0.08,
              ease: "power3.out",
            },
            "-=0.18"
          );
      });

      return () => motion.revert();
    },
    { scope: heroScope }
  );

  useGSAP(
    () => {
      if (
        window.matchMedia("(prefers-reduced-motion: reduce)")
          .matches
      ) {
        return;
      }

      gsap.fromTo(
        ".vitrine-pain-item",
        {
          autoAlpha: 0,
          y: 16,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: painScope.current,
            start: "top 78%",
            once: true,
          },
        }
      );
    },
    { scope: painScope }
  );

  return (
    <div className="min-h-screen bg-[#F6FBF9] text-[#10201E] selection:bg-[#14B8A6]/20 selection:text-[#10201E]">

      {/* NAVEGAÇÃO */}

      <header
        className={`fixed inset-x-0 top-0 z-[100] border-b transition-colors duration-300 ${
          isMenuOpen
            ? "border-[#D7E8E3] bg-[#F6FBF9]"
            : isScrolled
              ? "border-[#D7E8E3]/55 bg-[#F6FBF9]/58 backdrop-blur-md"
              : "border-white/10 bg-white/[0.03] backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-3 transition-opacity hover:opacity-90"
          >
            <Image
              src="/medturn-logo-transparent.png"
              alt="MedTurn"
              width={52}
              height={52}
              className="h-12 w-12 object-contain"
              priority
            />

            <div className="flex flex-col leading-none">
              <span
                className={`text-xl font-black tracking-tighter ${
                  isMenuOpen || isScrolled
                    ? "text-[#10201E]"
                    : "text-white"
                }`}
              >
                MED
                <span
                  className={
                    isMenuOpen || isScrolled
                      ? "text-[#0F766E]"
                      : "text-[#7DE8D4]"
                  }
                >
                  TURN
                </span>
              </span>

              <span
                className={`mt-1 hidden text-[10px] font-bold uppercase tracking-[0.18em] sm:block ${
                  isMenuOpen || isScrolled
                    ? "text-[#36504C]"
                    : "text-white/60"
                }`}
              >
                Gestão inteligente de plantões
              </span>
            </div>
          </Link>

          <nav
            ref={desktopNavRef}
            aria-label="Navegação principal"
            className={`hidden items-center gap-5 text-[13px] font-semibold lg:flex xl:gap-7 ${
              isScrolled
                ? "text-[#10201E]"
                : "text-white/75"
            }`}
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap transition-colors ${
                  isScrolled
                    ? "hover:text-[#0B4F4A]"
                    : "hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <Link
              href="/login"
              className="hidden rounded-xl border border-[#D7E8E3] bg-white px-5 py-2.5 text-sm font-bold text-[#10201E] transition-colors hover:bg-[#E0FDF8] lg:block"
            >
              Entrar
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              aria-label={
                isMenuOpen ? "Fechar menu" : "Abrir menu"
              }
              aria-expanded={isMenuOpen}
              aria-controls="medturn-mobile-menu"
              onClick={() => setIsMenuOpen((value) => !value)}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D7E8E3] bg-white text-[#10201E] lg:hidden"
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <nav
          ref={mobileNavRef}
          id="medturn-mobile-menu"
          aria-label="Navegação móvel"
          inert={!isMenuOpen}
          className={`absolute inset-x-0 top-full z-40 h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain bg-[#F6FBF9] p-8 transition-[transform,opacity] duration-300 motion-reduce:transition-none lg:hidden ${
            isMenuOpen
              ? "pointer-events-auto translate-x-0 opacity-100"
              : "pointer-events-none translate-x-full opacity-0"
          }`}
        >
          <div className="flex flex-col gap-8 pt-6 text-3xl font-black">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => {
                  setIsMenuOpen(false);

                  window.requestAnimationFrame(() => {
                    const section = document.getElementById(link.href.slice(1));
                    section?.querySelector("h2")?.focus({ preventScroll: true });
                  });
                }}
                className="text-[#5F706D] transition-colors hover:text-[#0F766E]"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="space-y-4 pt-10">
            <Link
              href="/login"
              onClick={() => setIsMenuOpen(false)}
              className="flex h-16 items-center justify-center rounded-2xl border border-[#D7E8E3] bg-white text-lg font-bold text-[#10201E]"
            >
              Entrar no sistema
            </Link>

            <Link
              href={commercialHref}
              onClick={() => setIsMenuOpen(false)}
              className="flex h-16 items-center justify-center rounded-2xl bg-[#0F766E] text-lg font-bold text-white"
            >
              Solicitar demonstração
            </Link>
          </div>
        </nav>
      </header>

      <main inert={isMenuOpen}>

        {/* HERO */}

        <section
          ref={heroScope}
          className="relative isolate flex min-h-[76svh] overflow-hidden bg-[#061312] px-6 py-12 text-white md:min-h-[74svh] md:py-16"
        >
          <video
            ref={videoRef}
            className="vitrine-hero-video absolute inset-0 h-full w-full object-cover grayscale brightness-[0.72] contrast-110 motion-reduce:hidden"
            loop
            muted
            playsInline
            preload="metadata"
            poster="/og-medturn-vitrine.png"
            aria-hidden="true"
          >
            <source src="/vitrine-hero.mp4" type="video/mp4" />
          </video>

          <div className="pointer-events-none absolute inset-0 bg-[#0F766E]/30 mix-blend-multiply" />
          <div className="pointer-events-none absolute inset-0 bg-[#061312]/38" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_36%,rgba(20,184,166,0.30),transparent_34%),linear-gradient(180deg,rgba(6,19,18,0.50)_0%,rgba(6,19,18,0.72)_46%,rgba(6,19,18,0.94)_100%)]" />
          <div className="vitrine-hero-tension pointer-events-none absolute inset-0 bg-[#061312] motion-reduce:hidden" />

          <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-center pb-6 pt-16 md:pb-4 md:pt-20">
            <div className="max-w-6xl">
              <p className="vitrine-hero-kicker max-w-4xl text-[10px] font-black uppercase leading-5 tracking-[0.24em] text-[#7DE8D4] md:text-xs">
                Para coordenações médicas, hospitais e grupos
                de plantão
              </p>

              <h1 className="mt-5 max-w-6xl text-[clamp(2.05rem,5.25vw,5.35rem)] font-black leading-[0.96] tracking-tight text-white">
                <span className="block overflow-hidden pb-2">
                  <span className="vitrine-hero-word block">
                    O sistema operacional
                  </span>
                </span>

                <span className="block overflow-hidden pb-2">
                  <span className="vitrine-hero-word block text-[#7DE8D4]">
                    da coordenação médica.
                  </span>
                </span>
              </h1>

              <p className="vitrine-hero-copy mt-5 max-w-3xl text-sm leading-7 text-white/78 md:text-base md:leading-8">
                Organize escalas, acompanhe a disponibilidade dos médicos
                e aprove trocas de plantão em um ou vários hospitais.
                Gere relatórios em PDF para conferência dos plantões
                e apoio ao pagamento da equipe. Tudo em um único sistema.
              </p>

              <div className="vitrine-hero-actions mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href={commercialHref}
                  className="inline-flex h-12 items-center justify-center rounded-2xl bg-[#7DE8D4] px-6 text-xs font-black uppercase tracking-[0.08em] text-[#061312] shadow-[0_24px_60px_-28px_rgba(125,232,212,0.75)] transition-colors hover:bg-white md:h-14 md:px-7"
                >
                  Solicitar demonstração
                  <ArrowRight className="ml-2" size={18} />
                </Link>

                <Link
                  href="#operacao"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border border-white/18 bg-white/8 px-6 text-xs font-bold uppercase tracking-[0.08em] text-white backdrop-blur-md transition-colors hover:bg-white/14 md:h-14 md:px-7"
                >
                  Conhecer o sistema
                  <ArrowRight size={16} />
                </Link>
              </div>

              <div className="vitrine-hero-proof mt-6 grid max-w-5xl gap-3 text-xs font-semibold text-white/78 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  "Gestão de múltiplas unidades",
                  "Trocas com aprovação",
                  "Verificação de conflitos",
                  "Relatórios de fechamento",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 border-t border-white/14 pt-3"
                  >
                    <CheckCircle2
                      size={16}
                      className="shrink-0 text-[#7DE8D4]"
                    />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PROVA SOCIAL */}

        <section className="border-y border-[#D7E8E3] bg-white px-6 py-14">
          <div className="mx-auto max-w-6xl text-center">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#0F766E]">
              Tecnologia em operação real
            </p>

            <h2 className="mt-4 text-2xl font-black tracking-tight md:text-4xl">
              Presente na rotina de serviços hospitalares.
            </h2>

            <dl className="mx-auto mt-8 flex max-w-sm flex-col rounded-[28px] border border-[#D7E8E3] bg-[#F6FBF9] px-6 py-6 md:py-8">
              <dt className="order-2 mt-2 text-sm font-semibold leading-5 text-[#5F706D] md:text-base">
                Plantões gerenciados
              </dt>
              <dd className="text-4xl font-black tracking-tight text-[#0F766E] md:text-5xl">
                +8.300
              </dd>
            </dl>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {hospitals.map((hospital) => (
                <div
                  key={hospital.name}
                  className="flex h-32 items-center justify-center rounded-[24px] border border-[#D7E8E3] bg-[#F6FBF9] p-6"
                >
                  <Image
                    src={hospital.src}
                    alt={hospital.name}
                    width={hospital.width}
                    height={hospital.height}
                    sizes="(max-width: 640px) 260px, 320px"
                    className="h-auto max-h-24 w-auto max-w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRODUTO */}

        <section
          id="operacao"
          className="scroll-mt-24 overflow-hidden px-6 py-20 md:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Painel administrativo"
              title="Saiba o que está acontecendo. E o que precisa da sua atenção."
              desc="A coordenação acompanha a escala, identifica conflitos, analisa trocas e consulta pendências sem precisar reconstruir a informação em diferentes ferramentas."
            />

            <div className="mt-10">
              <DashboardMock />
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <StatCard
                value="Organização"
                label="Uma referência para a escala"
                sub="Informações organizadas por unidade, data e turno."
              />

              <StatCard
                value="Autonomia"
                label="Médicos participam da operação"
                sub="Disponibilidade e trocas com acompanhamento da coordenação."
              />

              <StatCard
                value="Controle"
                label="Gestão com rastreabilidade"
                sub="Pendências, conflitos e movimentações disponíveis para conferência."
              />
            </div>
          </div>
        </section>

        {/* PROBLEMAS REAIS */}

        <section
          id="problema"
          ref={painScope}
          className="scroll-mt-24 border-y border-[#D7E8E3] bg-white px-6 py-20"
        >
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="O desafio da coordenação"
              title="Gerenciar uma escala não deveria consumir toda a sua rotina."
              desc="Quanto maior a operação, mais difícil se torna acompanhar informações espalhadas entre planilhas, mensagens e diferentes versões da escala."
              center
            />

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Clock3,
                  title: "Tempo perdido",
                  desc: "Conferência de mensagens, planilhas e versões desatualizadas da escala.",
                },
                {
                  icon: Repeat,
                  title: "Trocas dispersas",
                  desc: "Solicitações e aceitações negociadas sem um histórico centralizado.",
                },
                {
                  icon: AlertCircle,
                  title: "Conflitos de plantão",
                  desc: "Sobreposições entre serviços percebidas apenas perto da data do plantão.",
                },
                {
                  icon: Calculator,
                  title: "Fechamento trabalhoso",
                  desc: "Reconstrução manual das movimentações realizadas durante o mês.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="vitrine-pain-item rounded-[28px] border border-[#D7E8E3] bg-[#F6FBF9] p-6"
                >
                  <div className="inline-flex rounded-2xl bg-amber-50 p-3 text-amber-700">
                    <item.icon size={23} />
                  </div>

                  <h3 className="mt-5 text-lg font-black">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#5F706D]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FUNCIONALIDADES */}

        <section
          id="solucao"
          className="scroll-mt-24 bg-[#EEF8F5] px-6 py-20 md:py-24"
        >
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Uma operação conectada"
              title="Tudo o que a coordenação precisa, dentro do mesmo fluxo."
              desc="Da construção da escala à conferência mensal, o MedTurn conecta as etapas da gestão de plantões."
            />

            <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              <FeatureCard
                icon={CalendarDays}
                title="Escala digital"
                desc="Organize os plantões por unidade, data e turno. A equipe consulta a escala atualizada pelo app ou navegador."
              />

              <FeatureCard
                icon={Repeat}
                title="Trocas de plantão"
                desc="Ofertas abertas ou direcionadas, aceite entre médicos e aprovação final da coordenação."
              />

              <FeatureCard
                icon={ClipboardList}
                title="Disponibilidade médica"
                desc="Os profissionais anunciam quando podem assumir plantões, facilitando a identificação de colegas disponíveis."
              />

              <FeatureCard
                icon={BellRing}
                title="Comunicação integrada"
                desc="Envie avisos à equipe ou a um médico específico e gere a mensagem diária dos plantonistas por turno."
              />

              <FeatureCard
                icon={ShieldCheck}
                title="Conflitos e rastreabilidade"
                desc="Identifique possíveis sobreposições de plantões e consulte o histórico das movimentações."
              />

              <FeatureCard
                icon={Calculator}
                title="Fechamento mensal"
                desc="Gere relatórios em PDF com plantões, turnos e chefias para facilitar a conferência mensal e apoiar o processo de pagamento da equipe médica."
              />
            </div>
          </div>
        </section>

        {/* DIFERENCIAL MULTIHOSPITAL */}

        <section
          id="multihospital"
          className="relative isolate scroll-mt-24 overflow-hidden bg-[#061F1D] px-6 py-20 text-white md:py-28"
        >
          <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[500px] w-[500px] rounded-full bg-[#14B8A6]/15 blur-[120px]" />

          <div className="mx-auto max-w-6xl">
            <div className="grid items-center gap-14 lg:grid-cols-2">
              <div>
                <span className="inline-flex rounded-full border border-[#7DE8D4]/25 bg-[#7DE8D4]/10 px-4 py-2 text-[11px] font-black uppercase tracking-[0.16em] text-[#7DE8D4]">
                  Gestão de grupos médicos
                </span>

                <h2 tabIndex={-1} className="mt-6 text-4xl font-black leading-tight tracking-tight md:text-5xl">
                  Vários hospitais.
                  <span className="mt-1 block text-[#7DE8D4]">
                    Uma plataforma.
                  </span>
                </h2>

                <p className="mt-6 text-base leading-8 text-white/70">
                  Seu grupo pode atuar em diferentes hospitais
                  sem que a gestão precise ficar fragmentada.
                  O MedTurn conecta as unidades, preservando a
                  organização de cada serviço e os acessos da
                  coordenação.
                </p>

                <div className="mt-8 space-y-5">
                  {[
                    {
                      title: "Cada unidade mantém sua organização",
                      desc: "Escalas, equipes e rotinas próprias dentro da mesma plataforma.",
                    },
                    {
                      title: "Visibilidade entre serviços",
                      desc: "Coordenadores autorizados acompanham pendências de outras unidades.",
                    },
                    {
                      title: "Identificação de conflitos entre hospitais",
                      desc: "Identifique médicos escalados para a mesma data e turno em diferentes hospitais sob sua gestão.",
                    },
                    {
                      title: "Crescimento progressivo",
                      desc: "Comece com uma unidade e amplie a implantação conforme a necessidade do grupo.",
                    },
                  ].map((item) => (
                    <div key={item.title} className="flex gap-4">
                      <CheckCircle2
                        size={21}
                        className="mt-0.5 shrink-0 text-[#7DE8D4]"
                      />

                      <div>
                        <h3 className="font-bold text-white">
                          {item.title}
                        </h3>

                        <p className="mt-1 text-sm leading-6 text-white/60">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <Link
                  href={commercialHref}
                  className="mt-9 inline-flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-[#7DE8D4] px-6 text-sm font-black text-[#061312] transition-colors hover:bg-white"
                >
                  Conhecer o MedTurn para grupos
                  <ArrowRight size={18} />
                </Link>
              </div>

              {/* REPRESENTAÇÃO CONCEITUAL */}

              <div className="rounded-[36px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm md:p-8">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#7DE8D4]">
                      Estrutura multiunidade
                    </p>

                    <h3 className="mt-2 text-xl font-black">
                      Operação do grupo
                    </h3>
                  </div>

                  <div className="rounded-2xl bg-[#7DE8D4]/10 p-3 text-[#7DE8D4]">
                    <ShieldCheck size={24} />
                  </div>
                </div>

                <div className="mt-7 grid grid-cols-3">
                  {[
                    "Hospital A",
                    "Hospital B",
                    "Hospital C",
                  ].map((hospital) => (
                    <div key={hospital} className="min-w-0 px-1 sm:px-1.5">
                      <div className="h-full rounded-[16px] border border-white/10 bg-white/[0.05] px-1 py-3 text-center sm:rounded-[22px] sm:p-4">
                        <CalendarDays
                          aria-hidden="true"
                          className="mx-auto h-5 w-5 text-[#7DE8D4] sm:h-6 sm:w-6"
                        />

                        <p className="mt-2 text-xs font-bold leading-tight sm:text-sm">
                          {hospital}
                        </p>

                        <p className="mt-1 text-[10px] leading-tight text-white/55">
                          Escala própria
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div
                  aria-hidden="true"
                  className="relative grid h-10 grid-cols-3 text-[#7DE8D4]/65 sm:h-12"
                >
                  <div className="absolute inset-x-1/6 top-1/2 h-px bg-current" />
                  <div className="mx-auto h-1/2 w-px bg-current" />
                  <div className="mx-auto h-full w-px bg-current" />
                  <div className="mx-auto h-1/2 w-px bg-current" />
                </div>

                <div className="rounded-[26px] border border-[#7DE8D4]/30 bg-[#0F766E]/30 p-6 text-center">
                  <Image
                    src="/medturn-logo-transparent.png"
                    alt=""
                    width={52}
                    height={52}
                    className="mx-auto h-12 w-12 object-contain"
                  />

                  <p className="mt-3 text-2xl font-black tracking-tight">
                    MED
                    <span className="text-[#7DE8D4]">TURN</span>
                  </p>

                  <p className="mt-2 text-xs text-white/65">
                    Gestão conectada
                  </p>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                    <ShieldCheck
                      size={19}
                      className="text-[#7DE8D4]"
                    />

                    <p className="mt-2 text-sm font-bold">
                      Verificador de conflitos
                    </p>

                    <p className="mt-1 text-xs leading-5 text-white/55">
                      Entre unidades operacionais
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                    <ClipboardList
                      size={19}
                      className="text-[#7DE8D4]"
                    />

                    <p className="mt-2 text-sm font-bold">
                      Pendências multiunidade
                    </p>

                    <p className="mt-1 text-xs leading-5 text-white/55">
                      Para coordenadores autorizados
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-center text-[10px] leading-5 text-white/45">
                  Representação conceitual da estrutura
                  multihospital do MedTurn.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIÊNCIA DOS MÉDICOS */}

        <section
          id="ecossistema"
          className="scroll-mt-24 px-6 py-20 md:py-24"
        >
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Coordenação e equipe médica"
              title="Mais autonomia para os médicos. Mais controle para a coordenação."
              desc="Duas experiências conectadas, com responsabilidades diferentes dentro da mesma operação."
              center
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <div className="rounded-[36px] border border-[#D7E8E3] bg-white p-8 md:p-10">
                <Pill>Coordenação</Pill>

                <div className="mt-7 inline-flex rounded-2xl bg-[#E0FDF8] p-4 text-[#0F766E]">
                  <MonitorSmartphone size={30} />
                </div>

                <h3 className="mt-6 text-3xl font-black tracking-tight">
                  O controle permanece com a gestão.
                </h3>

                <p className="mt-4 leading-7 text-[#5F706D]">
                  Pelo painel administrativo, a coordenação
                  organiza a escala e acompanha as decisões
                  que dependem de sua aprovação.
                </p>

                <ul className="mt-7 space-y-4 text-sm text-[#5F706D]">
                  {[
                    "Gerenciar escalas e equipes por unidade",
                    "Aprovar ou recusar trocas de plantão",
                    "Acompanhar pendências e conflitos",
                    "Enviar avisos e consultar relatórios",
                  ].map((item) => (
                    <li key={item} className="flex gap-3">
                      <CheckCircle2
                        size={19}
                        className="shrink-0 text-[#0F766E]"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[36px] border border-[#0F766E]/15 bg-[#E0FDF8] p-8 md:p-10">
                <Pill>Equipe médica</Pill>

                <div className="mt-7 inline-flex rounded-2xl bg-white p-4 text-[#0F766E]">
                  <Smartphone size={30} />
                </div>

                <h3 className="mt-6 text-3xl font-black tracking-tight">
                  A rotina do plantonista, no celular.
                </h3>

                <p className="mt-4 leading-7 text-[#5F706D]">
                  O médico acompanha sua agenda e participa
                  das movimentações pelo app iOS ou pelo
                  navegador, sem depender de uma nova versão
                  da escala enviada por mensagem.
                </p>

                <div className="mt-7 grid grid-cols-2 gap-3">
                  {[
                    {
                      icon: CalendarDays,
                      label: "Agenda pessoal",
                    },
                    {
                      icon: Repeat,
                      label: "Trocas de plantão",
                    },
                    {
                      icon: ClipboardList,
                      label: "Disponibilidade",
                    },
                    {
                      icon: BellRing,
                      label: "Avisos",
                    },
                    {
                      icon: Smartphone,
                      label: "App iOS",
                    },
                    {
                      icon: MonitorSmartphone,
                      label: "Acesso web",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-[#0F766E]/10 bg-white p-4"
                    >
                      <item.icon
                        size={21}
                        className="text-[#0F766E]"
                      />

                      <p className="mt-3 text-xs font-bold">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <section
              aria-labelledby="telas-app-titulo"
              className="mt-10 rounded-[32px] border border-[#D7E8E3] bg-white px-4 py-7 sm:px-7 md:p-10"
            >
              <div className="px-2 text-center">
                <h3 id="telas-app-titulo" className="text-2xl font-black tracking-tight">
                  O MedTurn no iPhone
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#5F706D]">
                  Capturas do app com dados fictícios. Abra uma tela para ver
                  em tamanho original.
                </p>
                <p className="mt-1 text-xs font-semibold text-[#0F766E] md:hidden">
                  Deslize para ver as outras telas.
                </p>
              </div>

              <ul
                aria-labelledby="telas-app-titulo"
                tabIndex={0}
                className="mt-6 flex snap-x snap-proximity gap-4 overflow-x-auto overscroll-x-contain pb-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F766E] md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0"
              >
                {[
                  {
                    src: "/vitrine/app/escala-mensal.png",
                    title: "Escala mensal",
                    alt: "Calendário mensal com plantões marcados nas cores de três hospitais.",
                    desc: "Veja seus plantões de diferentes hospitais na mesma agenda.",
                  },
                  {
                    src: "/vitrine/app/lista-de-plantoes.png",
                    title: "Lista de plantões",
                    alt: "Lista de plantões com horários, hospitais e profissionais escalados.",
                    desc: "Confira os horários e a unidade de cada plantão do dia.",
                  },
                  {
                    src: "/vitrine/app/propostas.png",
                    title: "Propostas de troca",
                    alt: "Propostas com os estados pendente, em processo e direcionada ao médico.",
                    desc: "Acompanhe as ofertas e veja quais aguardam aprovação da coordenação.",
                  },
                ].map((screen) => (
                  <li
                    key={screen.src}
                    className="w-[78%] max-w-[15rem] shrink-0 snap-start md:w-full md:max-w-none"
                  >
                    <figure className="mx-auto max-w-[15rem]">
                      <a
                        href={screen.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Ver ${screen.title} em tamanho original, em uma nova aba`}
                        className="block overflow-hidden rounded-[22px] border border-[#D7E8E3] bg-white shadow-sm focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#0F766E]"
                      >
                        <Image
                          src={screen.src}
                          alt={screen.alt}
                          width={1206}
                          height={2622}
                          sizes="(max-width: 375px) 200px, 240px"
                          className="h-auto w-full"
                        />
                      </a>

                      <figcaption className="mt-3 px-1 text-center">
                        <p className="text-sm font-bold">{screen.title}</p>
                        <p className="mt-1 text-xs leading-5 text-[#5F706D]">
                          {screen.desc}
                        </p>
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </section>

            {/* FLUXO DE TROCA */}

            <div className="mt-10 rounded-[32px] border border-[#D7E8E3] bg-white p-7 md:p-10">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[#0F766E]">
                Exemplo de fluxo
              </p>

              <h3 className="mt-3 text-2xl font-black tracking-tight">
                Uma troca de plantão, do início ao fim.
              </h3>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    number: "01",
                    title: "Oferta",
                    desc: "O médico anuncia o plantão.",
                  },
                  {
                    number: "02",
                    title: "Aceite",
                    desc: "Outro profissional aceita a oferta.",
                  },
                  {
                    number: "03",
                    title: "Aprovação",
                    desc: "A coordenação confirma a troca.",
                  },
                  {
                    number: "04",
                    title: "Atualização",
                    desc: "A escala é atualizada e os envolvidos são notificados.",
                  },
                ].map((step) => (
                  <div
                    key={step.number}
                    className="rounded-[22px] border border-[#D7E8E3] bg-[#F6FBF9] p-5"
                  >
                    <span className="text-2xl font-black text-[#0F766E]">
                      {step.number}
                    </span>

                    <h4 className="mt-3 font-black">
                      {step.title}
                    </h4>

                    <p className="mt-2 text-xs leading-6 text-[#5F706D]">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* AVISO OPERACIONAL */}

            <div className="mt-6 flex gap-4 rounded-[24px] border border-amber-200 bg-amber-50 p-6">
              <AlertCircle
                size={22}
                className="mt-1 shrink-0 text-amber-600"
              />

              <div>
                <h3 className="text-sm font-bold">
                  Confirmação auxiliar de presença
                </h3>

                <p className="mt-2 text-xs leading-6 text-[#5F706D]">
                  Quando habilitada pela unidade contratante,
                  é um recurso operacional e declaratório de
                  apoio à gestão. Não substitui controle oficial
                  de ponto, jornada, frequência, validação
                  administrativa ou decisão da contratante.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* IMPLANTAÇÃO */}

        <section
          id="implantacao"
          className="scroll-mt-24 border-y border-[#D7E8E3] bg-white px-6 py-20"
        >
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Implantação acompanhada"
              title="Sua operação não precisa parar para evoluir."
              desc="O MedTurn é configurado a partir da realidade do serviço, com orientação para a coordenação e a equipe médica."
              center
            />

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              <StepCard
                number="1"
                title="Conhecemos sua operação"
                desc="Mapeamos unidades, equipes, escalas, regras e necessidades da coordenação."
              />

              <StepCard
                number="2"
                title="Configuramos o ambiente"
                desc="Organizamos hospitais, usuários, perfis e unidades operacionais para iniciar a utilização."
              />

              <StepCard
                number="3"
                title="Acompanhamos a adoção"
                desc="Orientamos a coordenação e a equipe médica durante a entrada do sistema na rotina."
              />
            </div>

            <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-[28px] border border-[#0F766E]/15 bg-[#E0FDF8] p-7 md:flex-row md:items-center">
              <div>
                <h3 className="text-xl font-black">
                  Comece com uma unidade. Expanda no seu ritmo.
                </h3>

                <p className="mt-2 max-w-2xl text-sm leading-7 text-[#5F706D]">
                  Implante o MedTurn em uma unidade operacional,
                  incorpore o sistema à rotina da equipe
                  e amplie sua utilização para os demais
                  serviços do grupo.
                </p>
              </div>

              <Link
                href={commercialHref}
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#0F766E] px-6 text-sm font-bold text-white transition-colors hover:bg-[#0B4F4A]"
              >
                Conversar sobre implantação
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* PREÇOS */}

        <section
          id="precos"
          className="scroll-mt-24 px-6 py-20 md:py-24"
        >
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Estrutura comercial"
              title="Da gestão de um hospital à operação de grandes grupos."
              desc="Escolha uma estrutura compatível com o tamanho da sua operação, com possibilidade de expansão conforme a necessidade."
              center
            />

            <div className="mx-auto mt-8 max-w-2xl rounded-[24px] border border-[#D7E8E3] bg-white px-6 py-4 text-center">
              <p className="text-sm font-bold">
                O que é uma unidade operacional?
              </p>

              <p className="mt-2 text-sm leading-7 text-[#5F706D]">
                Cada unidade operacional corresponde a um serviço com escala
                própria. Anestesia e UTI de um mesmo hospital, por exemplo,
                representam duas unidades operacionais.
              </p>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              <PricingCard
                tier="Essencial"
                price="1.500,00"
                subtitle="Para uma unidade operacional"
                valueLine="Organize a escala e a rotina da coordenação de um serviço."
                features={[
                  "1 unidade operacional",
                  "Até 100 usuários cadastrados",
                  "Escala digital centralizada",
                  "Trocas com aprovação",
                  "Disponibilidade médica",
                  "Notificações e avisos",
                  "Mensagem do plantão",
                  "Relatórios de apoio ao fechamento",
                  "Suporte ao cliente",
                ]}
              />

              <PricingCard
                tier="Multiunidade"
                price="4.000,00"
                subtitle="Para até três unidades operacionais"
                valueLine="Conecte diferentes serviços e amplie a visibilidade da coordenação."
                highlight
                features={[
                  "Até 3 unidades operacionais",
                  "Até 100 usuários por unidade",
                  "Tudo do plano Essencial",
                  "Controle por unidade operacional",
                  "Pendências multiunidade",
                  "Verificador de conflitos",
                  "Histórico de trocas",
                ]}
              />

              <PricingCard
                tier="Enterprise"
                price="Sob proposta"
                subtitle="Para grupos médicos e redes"
                valueLine="Uma estrutura comercial personalizada para operações maiores e expansão institucional."
                features={[
                  "Mais de 3 unidades ou necessidades específicas",
                  "Limites de usuários personalizados",
                  "Condições comerciais por volume",
                  "Implantação acompanhada",
                  "Acompanhamento institucional",
                  "Possibilidade de expansão progressiva",
                ]}
              />
            </div>

            <p className="mt-8 text-center text-xs leading-6 text-[#5F706D]">
              Planos a partir de R$ 1.500 mensais, com condições especiais
              para grupos médicos, múltiplas unidades e contratos anuais.
            </p>
          </div>
        </section>

        {/* FAQ */}

        <section className="border-y border-[#D7E8E3] bg-white px-6 py-20">
          <div className="mx-auto max-w-4xl">
            <SectionHeading
              eyebrow="Perguntas frequentes"
              title="Antes de começar."
              center
            />

            <div className="mt-10 space-y-3">
              {[
                {
                  q: "O MedTurn atende grupos com vários hospitais?",
                  a: "Sim. O sistema permite organizar diferentes unidades operacionais, com escalas próprias, acessos definidos e acompanhamento de pendências entre unidades por coordenadores autorizados.",
                },
                {
                  q: "Os médicos precisam utilizar iPhone?",
                  a: "Não. Além do aplicativo iOS, os médicos podem acessar a própria conta pelo navegador em celulares, tablets e computadores.",
                },
                {
                  q: "Quem aprova as trocas de plantão?",
                  a: "A confirmação final permanece com a coordenação, após o aceite entre os profissionais envolvidos.",
                },
                {
                  q: "O valor é cobrado por hospital?",
                  a: "A contratação é organizada por unidade operacional. Um hospital pode ter diferentes serviços com escalas próprias. Grupos maiores podem solicitar condições comerciais personalizadas.",
                },
                {
                  q: "Posso começar com apenas uma unidade?",
                  a: "Sim. A implantação pode começar em um serviço e ser ampliada progressivamente para outras unidades.",
                },
                {
                  q: "A implantação inclui orientação?",
                  a: "Sim. O processo contempla o mapeamento da rotina, a configuração inicial do ambiente e a orientação da coordenação e da equipe médica.",
                },
                {
                  q: "A confirmação de presença substitui ponto eletrônico?",
                  a: "Não. Quando habilitada, é um recurso auxiliar e declaratório de apoio operacional. Não substitui controles oficiais de ponto, jornada ou frequência.",
                },
              ].map((item) => (
                <details
                  key={item.q}
                  className="group rounded-[22px] border border-[#D7E8E3] bg-[#F6FBF9] transition-colors open:border-[#0F766E]/25 open:bg-white"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 rounded-[22px] p-6 text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0F766E] md:text-base [&::-webkit-details-marker]:hidden">
                    {item.q}

                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E0FDF8] text-lg font-bold text-[#0F766E] transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>

                  <p className="px-6 pb-6 text-sm leading-7 text-[#5F706D]">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA FINAL */}

        <section className="px-6 py-16 md:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="relative isolate overflow-hidden rounded-[40px] border border-[#0F766E]/20 bg-linear-to-b from-[#0F766E] to-[#0B4F4A] px-7 py-14 text-center text-white shadow-[0_24px_70px_-38px_rgba(15,118,110,0.55)] md:px-16 md:py-20">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-[#7DE8D4]">
                Conheça o MedTurn
              </p>

              <h2 className="mx-auto mt-5 max-w-4xl text-3xl font-black leading-tight tracking-tight md:text-5xl">
                Seu grupo cresceu.
                <span className="block text-[#7DE8D4]">
                  Sua gestão pode acompanhar.
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/75">
                Conheça o MedTurn e avalie como a plataforma
                pode apoiar a coordenação do seu serviço,
                seja em um hospital ou em toda a operação
                do grupo.
              </p>

              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href={commercialHref}
                  className="inline-flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-white px-8 text-sm font-black text-[#0B4F4A] transition-colors hover:bg-[#E0FDF8]"
                >
                  Solicitar demonstração
                  <ArrowRight size={18} />
                </Link>

                <Link
                  href="#precos"
                  className="inline-flex min-h-14 items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/5 px-8 text-sm font-bold text-white transition-colors hover:bg-white/15"
                >
                  Conhecer os planos
                </Link>
              </div>

              <p className="mt-8 text-xs text-white/55">
                Painel administrativo · App iOS · Acesso web
                · Implantação acompanhada
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* RODAPÉ */}

      <footer inert={isMenuOpen} className="border-t border-[#D7E8E3] bg-[#F6FBF9] px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/medturn-logo-transparent.png"
              alt="MedTurn"
              width={44}
              height={44}
              className="h-10 w-10 object-contain"
            />

            <div className="flex flex-col leading-none">
              <span className="text-lg font-black tracking-tighter">
                MED
                <span className="text-[#0F766E]">TURN</span>
              </span>

              <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#5F706D]">
                Gestão inteligente de plantões
              </span>
            </div>
          </Link>

          <div className="flex flex-col items-center gap-3 md:items-end">
            <div className="flex flex-wrap justify-center gap-5 text-xs font-medium text-[#5F706D]">
              <Link
                href="/terms"
                className="hover:text-[#0F766E]"
              >
                Termos de Uso
              </Link>

              <Link
                href="/privacy"
                className="hover:text-[#0F766E]"
              >
                Política de Privacidade
              </Link>

              <Link
                href="/login"
                className="hover:text-[#0F766E]"
              >
                Entrar
              </Link>
            </div>

            <p className="text-center text-xs text-[#7A8B87]">
              © 2026 MedTurn Tecnologia Ltda. Todos os direitos
              reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
