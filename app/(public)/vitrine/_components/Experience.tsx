"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { images, invitation, parseService, services, type DemoKind, type Service } from "../_lib/services";
import { Icon } from "./Icon";
import s from "../page.module.css";

const Experience = createContext<{ selected: Service | null; whatsapp: string } | null>(null);

export function ExperienceProvider({ children, whatsapp }: { children: ReactNode; whatsapp: string }) {
  const selected = parseService(useSearchParams().get("servico") ?? undefined);
  return <Experience.Provider value={{ selected, whatsapp }}>{children}</Experience.Provider>;
}

export function useExperience() {
  const value = useContext(Experience);
  if (!value) throw new Error("A vitrine precisa de ExperienceProvider");
  const current = value.selected ?? "anestesiologia";
  return { ...value, current, service: services[current] };
}

type DemoProps = {
  kind?: DemoKind;
  className?: string;
  children?: ReactNode;
  label?: string;
};

export function DemoLink({ kind = "geral", className = s.btn, children, label }: DemoProps) {
  const { selected, whatsapp } = useExperience();
  return (
    <a
      className={className}
      data-demo={kind}
      aria-label={label}
      href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(invitation(selected, kind))}`}
      target="_blank"
      rel="noopener noreferrer"
      title="Combinar um horário pelo WhatsApp"
    >
      {children ?? "Agendar demonstração"} <Icon name="arrow" />
    </a>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);

  useEffect(() => {
    const resize = window.matchMedia("(max-width: 940px)");
    const close = () => setOpen(false);
    const scroll = () => setPinned(window.scrollY > 8);
    const outside = (event: MouseEvent) => {
      if (!toggle.current?.contains(event.target as Node)) close();
    };
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("click", outside);
    resize.addEventListener("change", close);
    return () => {
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("click", outside);
      resize.removeEventListener("change", close);
    };
  }, []);

  return (
    <header
      id="cabecalho"
      className={[open && s.open, pinned && s.pinned].filter(Boolean).join(" ")}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (!open) return;
        if (event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
        if (event.key === "Tab" && !event.shiftKey && event.target === toggle.current) {
          event.preventDefault();
          menu.current?.querySelector("a")?.focus();
        }
      }}
    >
      <div className={`${s.wrap} ${s.nav}`}>
        <a href="#inicio" className={s.brand} aria-label="MedTurn, início">
          <Image src={images + "/marca.webp"} unoptimized loading="eager" width={216} height={209} alt="" />
          MedTurn
        </a>
        <nav ref={menu} id="menu" aria-label="Principal">
          <a href="#especialidades">Especialidades</a>
          <a href="#plataforma">Plataforma</a>
          <a href="#unidades">Unidades</a>
          <a href="#planos">Planos</a>
          <a href="#duvidas">Dúvidas</a>
          <Link className={s.onlyMobile} href="/login" prefetch={false} target="_blank" rel="noopener noreferrer">
            Entrar no sistema <Icon name="out" />
          </Link>
        </nav>
        <div className={s.actions}>
          <Link className={s.login} href="/login" prefetch={false} target="_blank" rel="noopener noreferrer">
            Entrar <Icon name="out" />
          </Link>
          <DemoLink className={`${s.btn} ${s.sm}`} label="Agendar demonstração">
            <span>Agendar<span className={s.longLabel}> demonstração</span></span>
          </DemoLink>
          <button
            ref={toggle}
            id="menu-toggle"
            className={s.menuToggle}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-controls="menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <i /><i />
          </button>
        </div>
      </div>
    </header>
  );
}

export function Hero() {
  const { selected, current, service } = useExperience();
  return (
    <section className={`${s.hero} ${s.dark}`} aria-labelledby="destaque">
      <div className={s.wave} aria-hidden="true" />
      <div className={`${s.wrap} ${s.heroLayout}`}>
        <div className={s.pitch}>
          <p className={s.signature}><span />A escala muda. Sua equipe acompanha.</p>
          <h1 id="destaque">Gestão inteligente<br /><em>de escalas médicas.</em></h1>
          <p id="hero-copy" className={s.lead}>
            {selected ? service.hero : "Organize os plantões, acompanhe as trocas e confira a produção médica de uma equipe ou de várias unidades."}
          </p>
          <div className={s.ctas}>
            <DemoLink />
            <a href="#especialidades" className={`${s.link} ${s.more}`}>Ver por especialidade <Icon name="down" /></a>
          </div>
        </div>
        <div className={s.devices} aria-label="Aplicativo MedTurn com dados fictícios">
          <Image unoptimized loading="eager" fetchPriority="high" className={s.market}
            src={`${images}/${current}-mercado.webp`} width={932} height={1369} alt="Ofertas de plantões da equipe no aplicativo" />
          <Image unoptimized loading="eager" fetchPriority="high" className={s.agenda}
            src={`${images}/${current}-agenda.webp`} width={976} height={1524} alt="Calendário mensal com a escala médica no aplicativo" />
        </div>
      </div>
    </section>
  );
}

export function Closing() {
  const { selected, service } = useExperience();
  return (
    <section className={`${s.closing} ${s.dark}`} id="demonstracao" aria-labelledby="closing-title">
      <div className={s.wrap}>
        <Image src={images + "/marca.webp"} unoptimized width={216} height={209} alt="" />
        <h2 id="closing-title">Como o MedTurn funcionaria<br /><em>na sua equipe?</em></h2>
        <p className={s.lead} id="closing-line">
          {selected ? service.close : "Conte como sua equipe trabalha. Em uma demonstração personalizada, vamos mostrar como o MedTurn pode organizar as escalas e simplificar a rotina do seu serviço."}
        </p>
        <DemoLink />
        <small>Combinamos o horário pelo WhatsApp.</small>
      </div>
    </section>
  );
}
