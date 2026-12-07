"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Menu, Plus, TriangleAlert, X } from "lucide-react";
import { WHATSAPP_SUPPORT } from "@/lib/support-chat/knowledge";
import ProductShowcase from "./_components/ProductShowcase";
import { gsap, registerVitrineGsap, useGSAP } from "./_lib/gsap";
import styles from "./page.module.css";

registerVitrineGsap();

const proposalHref = "/solicitar-implantacao";
const demoMessage = "Olá! Sou [nome], do [grupo ou serviço], e gostaria de agendar uma demonstração do MedTurn.";
const demoHref = `https://wa.me/${WHATSAPP_SUPPORT}?text=${encodeURIComponent(demoMessage)}`;
const demoInstructions = "Complete a mensagem no WhatsApp e toque em Enviar. A equipe combina o horário depois do envio.";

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

const challenges = [
  { title: "Tempo perdido", text: "Conferência de mensagens, planilhas e versões da escala." },
  { title: "Trocas dispersas", text: "Solicitações e aceites espalhados em conversas." },
  { title: "Conflitos de plantão", text: "Sobreposições percebidas perto da data do plantão." },
  { title: "Fechamento trabalhoso", text: "Movimentações do mês que precisam ser reconstruídas." },
];

const workflows = [
  {
    title: "Montar a escala",
    items: [
      { title: "Escala digital", text: "Organize plantões por unidade, data e turno. A equipe consulta a escala pelo app ou navegador." },
      { title: "Disponibilidade médica", text: "Veja os anúncios dos profissionais para a unidade, a data e o turno em que podem assumir um plantão." },
    ],
  },
  {
    title: "Coordenar o dia a dia",
    items: [
      { title: "Trocas de plantão", text: "Acompanhe ofertas abertas, ofertas direcionadas e trocas que aguardam confirmação da coordenação." },
      { title: "Comunicação integrada", text: "Envie avisos à equipe da unidade ou a um médico. Gere, edite e copie a mensagem diária dos plantonistas por turno." },
      { title: "Conflitos e rastreabilidade", text: "Identifique sobreposições entre hospitais autorizados e consulte o histórico de trocas." },
    ],
  },
  {
    title: "Fechar o mês",
    items: [
      { title: "Fechamento mensal", text: "Gere relatórios em PDF com plantões, turnos e chefias para facilitar a conferência mensal e apoiar o processo de pagamento da equipe médica." },
    ],
  },
];

const appScreens = [
  {
    src: "/vitrine/app/escala-mensal.png",
    title: "Escala mensal",
    alt: "Calendário mensal com plantões marcados nas cores de três hospitais.",
    text: "Os plantões de diferentes hospitais na agenda do médico.",
  },
  {
    src: "/vitrine/app/lista-de-plantoes.png",
    title: "Lista de plantões",
    alt: "Lista de plantões com horários, hospitais e profissionais escalados.",
    text: "Horários, unidades e profissionais escalados no dia.",
  },
  {
    src: "/vitrine/app/propostas.png",
    title: "Propostas de troca",
    alt: "Propostas com os estados pendente, em processo e direcionada ao médico.",
    text: "Ofertas, aceites e trocas que aguardam a coordenação.",
  },
];

const swapSteps = [
  { title: "Oferta", text: "O médico anuncia o plantão." },
  { title: "Aceite", text: "Outro profissional aceita a oferta." },
  { title: "Confirmação", text: "A coordenação avalia e confirma a troca." },
  { title: "Escala atualizada", text: "O profissional que assume passa a constar na escala." },
];

const onboarding = [
  { title: "Conhecemos sua operação", text: "Mapeamos unidades, equipes, escalas, regras e necessidades da coordenação." },
  { title: "Configuramos o ambiente", text: "Organizamos hospitais, usuários, perfis e unidades operacionais para iniciar a utilização." },
  { title: "Acompanhamos a adoção", text: "Orientamos a coordenação e a equipe médica durante a entrada do sistema na rotina." },
];

const plans = [
  {
    id: "essencial",
    name: "Essencial",
    price: "1.190",
    scope: "Para uma unidade operacional",
    limit: "Até 100 profissionais",
    value: "Organize a escala e a rotina da coordenação de um serviço.",
    features: [
      "1 unidade operacional",
      "Até 100 profissionais",
      "Escala digital centralizada",
      "Trocas com aprovação",
      "Disponibilidade médica",
      "Notificações e avisos",
      "Mensagem do plantão",
      "Relatórios de apoio ao fechamento",
      "Suporte ao cliente",
    ],
  },
  {
    id: "multiunidade",
    name: "Multiunidade",
    price: "2.190",
    priceFrom: true,
    scope: "De duas a cinco unidades operacionais",
    limit: "Até 100 profissionais por unidade",
    value: "Conecte diferentes serviços e amplie a visibilidade da coordenação.",
    recommended: true,
    features: [
      "De duas a cinco unidades operacionais",
      "Até 100 profissionais por unidade",
      "Condições comerciais progressivas conforme o número de unidades contratadas",
      "Tudo do plano Essencial",
      "Controle por unidade operacional",
      "Pendências multiunidade",
      "Verificador de conflitos",
      "Histórico de trocas",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: null,
    scope: "Para grupos médicos e redes",
    limit: "Seis ou mais unidades operacionais ou operações com necessidades específicas",
    value: "Uma estrutura comercial personalizada para operações maiores e expansão institucional.",
    features: [
      "Seis ou mais unidades operacionais ou operações com necessidades específicas",
      "Limites de usuários personalizados",
      "Condições comerciais por volume",
      "Implantação acompanhada",
      "Acompanhamento institucional",
      "Possibilidade de expansão progressiva",
    ],
  },
];

const questions = [
  {
    question: "O MedTurn atende grupos com vários hospitais?",
    answer: "Sim. O sistema permite organizar diferentes unidades operacionais, com escalas próprias, acessos definidos e acompanhamento de pendências entre unidades por coordenadores autorizados.",
  },
  {
    question: "Os médicos precisam utilizar iPhone?",
    answer: "Não. Além do aplicativo iOS, os médicos podem acessar a própria conta pelo navegador em celulares, tablets e computadores.",
  },
  {
    question: "Quem aprova as trocas de plantão?",
    answer: "A confirmação final é da coordenação. No painel, ela identifica quais ofertas direcionadas aguardam aceite do médico e quais trocas já podem ser confirmadas.",
  },
  {
    question: "O valor é cobrado por hospital?",
    answer: "A contratação é organizada por unidade operacional. Um hospital pode ter diferentes serviços com escalas próprias. Grupos maiores podem solicitar condições comerciais personalizadas.",
  },
  {
    question: "Posso começar com apenas uma unidade?",
    answer: "Sim. A implantação pode começar em um serviço e ser ampliada progressivamente para outras unidades.",
  },
  {
    question: "A implantação inclui orientação?",
    answer: "Sim. O processo contempla o mapeamento da rotina, a configuração inicial do ambiente e a orientação da coordenação e da equipe médica.",
  },
  {
    question: "A confirmação de presença substitui ponto eletrônico?",
    answer: "Não. Quando habilitada, é um recurso auxiliar e declaratório de apoio operacional. Não substitui controles oficiais de ponto, jornada ou frequência.",
  },
];

function Brand() {
  return (
    <Link href="/" aria-label="MedTurn" className={styles.brand}>
      <Image src="/medturn-logo-transparent.png" alt="" width={38} height={38} />
      <span>MED<span>TURN</span></span>
    </Link>
  );
}

function PlanBenefits({ plan }: { plan: (typeof plans)[number] }) {
  return (
    <>
      <p>{plan.value}</p>
      <ul>{plan.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
    </>
  );
}

export default function MedTurnVitrine() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const heroScope = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);
  const desktopNavRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled((heroScope.current?.getBoundingClientRect().bottom ?? 0) <= 68);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const video = videoRef.current;
    if (!video) return;
    const updateMotion = () => {
      if (media.matches) video.pause();
      else void video.play().catch(() => {});
    };
    updateMotion();
    media.addEventListener("change", updateMotion);
    return () => media.removeEventListener("change", updateMotion);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    const desktop = window.matchMedia("(min-width: 64rem)");
    document.body.style.overflow = "hidden";

    const handleKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    const handleBreakpoint = () => {
      if (!desktop.matches) return;
      const focused = document.activeElement;
      if (focused === menuButtonRef.current || mobileNavRef.current?.contains(focused)) {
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

  useGSAP(() => {
    const motion = gsap.matchMedia(heroScope.current ?? undefined);
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.set(".vitrine-hero-video", { scale: 1.025, autoAlpha: 0.9 });
      gsap.set(".vitrine-hero-tension", { autoAlpha: 1 });
      gsap.set(".vitrine-hero-kicker, .vitrine-hero-word, .vitrine-hero-copy, .vitrine-hero-actions", { autoAlpha: 0, y: 16 });

      gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.08 })
        .to(".vitrine-hero-video", { autoAlpha: 1, scale: 1, duration: 0.55, ease: "expo.out" })
        .to(".vitrine-hero-tension", { autoAlpha: 0, duration: 0.25 }, "-=0.25")
        .to(".vitrine-hero-kicker", { autoAlpha: 1, y: 0, duration: 0.38 }, "-=0.05")
        .to(".vitrine-hero-word", { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.07 }, "-=0.02")
        .to(".vitrine-hero-copy, .vitrine-hero-actions", { autoAlpha: 1, y: 0, duration: 0.42, stagger: 0.08 }, "-=0.18");
    });
    return () => motion.revert();
  }, { scope: heroScope });

  return (
    <div className={styles.page}>
      <header className={styles.header} data-solid={isMenuOpen || isScrolled}>
        <div className={styles.headerInner}>
          <Brand />
          <nav ref={desktopNavRef} className={styles.desktopNav} aria-label="Navegação principal">
            {navLinks.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <div className={styles.headerActions}>
            <Link href="/login">Entrar</Link>
            <a href={demoHref} className={styles.button} target="_blank" rel="noopener noreferrer"
              aria-describedby="demo-hero-instructions" title={demoInstructions}>Agendar demonstração</a>
          </div>
          <button
            ref={menuButtonRef}
            type="button"
            className={styles.menuButton}
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isMenuOpen}
            aria-controls="medturn-mobile-menu"
            onClick={() => setIsMenuOpen((value) => !value)}
          >
            {isMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
        <nav ref={mobileNavRef} id="medturn-mobile-menu" className={styles.mobileNav} aria-label="Navegação móvel" hidden={!isMenuOpen}>
          {navLinks.map(({ href, label }) => (
            <a key={href} href={href} onClick={() => {
              setIsMenuOpen(false);
              window.requestAnimationFrame(() => {
                document.getElementById(href.slice(1))?.querySelector("h2")?.focus({ preventScroll: true });
              });
            }}>{label}<ArrowDownRight size={17} aria-hidden="true" /></a>
          ))}
          <div className={styles.mobileMenuActions}>
            <Link href="/login" onClick={() => setIsMenuOpen(false)}>Entrar no sistema</Link>
            <a href={demoHref} className={styles.button} target="_blank" rel="noopener noreferrer"
              aria-describedby="demo-menu-instructions" onClick={() => setIsMenuOpen(false)}>Agendar demonstração</a>
            <p id="demo-menu-instructions" className={styles.demoInstructions}>{demoInstructions}</p>
          </div>
        </nav>
      </header>

      <main inert={isMenuOpen}>
        <section ref={heroScope} className={styles.hero} aria-labelledby="titulo-vitrine">
          <video
            ref={videoRef}
            className={styles.heroVideo + " vitrine-hero-video"}
            loop
            muted
            playsInline
            preload="metadata"
            poster="/vitrine/hero-poster.webp"
            aria-hidden="true"
          >
            <source src="/vitrine-hero.mp4" type="video/mp4" />
          </video>
          <div className={styles.heroTone} aria-hidden="true" />
          <div className={styles.heroTension + " vitrine-hero-tension"} aria-hidden="true" />

          <div className={styles.wrap + " " + styles.heroContent}>
            <p className={styles.heroLabel + " vitrine-hero-kicker"}>Para coordenações médicas, hospitais e grupos de plantão</p>
            <h1 id="titulo-vitrine">
              <span><span className="vitrine-hero-word">O sistema operacional</span></span>
              <span><span className="vitrine-hero-word">da coordenação médica.</span></span>
            </h1>
            <p className={styles.heroDescription + " vitrine-hero-copy"}>
              Gerencie as escalas de um ou vários hospitais em uma única plataforma.
              Centralize trocas de plantão, disponibilidades e acompanhe pendências e conflitos entre unidades.
            </p>
            <div className={styles.heroActions + " vitrine-hero-actions"}>
              <a href={demoHref} className={styles.button} target="_blank" rel="noopener noreferrer"
                aria-describedby="demo-hero-instructions">Agendar demonstração <ArrowRight size={18} aria-hidden="true" /></a>
              <a href="#operacao" className={styles.textLink}>Ver painel da coordenação <ArrowDownRight size={17} aria-hidden="true" /></a>
              <p id="demo-hero-instructions" className={styles.demoInstructions}>{demoInstructions}</p>
            </div>
          </div>
        </section>

        <section className={styles.proof} aria-labelledby="prova-social">
          <div className={styles.wrap + " " + styles.proofLayout}>
            <dl className={styles.proofMetric}>
              <dt>Plantões gerenciados</dt>
              <dd>+8.300</dd>
            </dl>
            <div className={styles.proofHospitals}>
              <h2 id="prova-social">Presente na rotina de serviços hospitalares.</h2>
              <ul>
                {hospitals.map((hospital) => (
                  <li key={hospital.src}>
                    <Image src={hospital.src} alt={hospital.name} width={hospital.width} height={hospital.height} sizes="(max-width: 640px) 96px, 190px" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <ProductShowcase commercialHref="#demonstracao" />

        <section id="problema" className={styles.challenge} aria-labelledby="desafio-titulo">
          <div className={styles.wrap + " " + styles.split}>
            <div>
              <h2 id="desafio-titulo" tabIndex={-1}>Gerenciar uma escala não deveria consumir toda a sua rotina.</h2>
              <p className={styles.lead}>Quanto maior a operação, mais difícil é acompanhar informações espalhadas entre planilhas, mensagens e versões da escala.</p>
            </div>
            <dl className={styles.challengeList}>
              {challenges.map((challenge) => (
                <div key={challenge.title}><dt>{challenge.title}</dt><dd>{challenge.text}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section id="solucao" className={styles.features} aria-labelledby="solucao-titulo">
          <div className={styles.wrap}>
            <div className={styles.split + " " + styles.sectionIntro}>
              <h2 id="solucao-titulo" tabIndex={-1}>Tudo o que a coordenação precisa, dentro do mesmo fluxo.</h2>
              <p className={styles.lead}>Da construção da escala à conferência mensal, veja como o MedTurn acompanha as etapas do trabalho.</p>
            </div>
            <ol>
              {workflows.map((workflow, index) => (
                <li key={workflow.title} className={styles.workflow}>
                  <h3><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{workflow.title}</h3>
                  <div>
                    <dl className={styles.workflowList}>
                      {workflow.items.map(({ title, text }) => (
                        <div key={title}><dt>{title}</dt><dd>{text}</dd></div>
                      ))}
                    </dl>
                    {index === 2 && (
                      <figure className={styles.report}>
                        <figcaption><strong>Relatório por médico</strong><span>Exemplo fictício · Hospital A · dezembro</span></figcaption>
                        <table>
                          <thead><tr><th scope="col">Médico</th><th scope="col">Semana</th><th scope="col">FDS</th><th scope="col">Feriado</th><th scope="col">Total</th></tr></thead>
                          <tbody><tr><th scope="row">Dra. Marina Vale</th><td>1,0 (1,0)</td><td>0</td><td>0</td><td>1,0</td></tr></tbody>
                        </table>
                        <p>A chefia aparece entre parênteses na categoria correspondente.</p>
                      </figure>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="ecossistema" className={styles.ecosystem} aria-labelledby="ecossistema-titulo">
          <div className={styles.wrap}>
            <div className={styles.split + " " + styles.sectionIntro}>
              <h2 id="ecossistema-titulo" tabIndex={-1}>A rotina do plantonista, <em>no celular.</em></h2>
              <div>
                <p className={styles.lead}>A equipe acompanha a agenda, anuncia disponibilidade, participa de trocas e recebe avisos no app iOS ou pelo navegador. A coordenação acompanha as pendências e confirma as trocas no painel.</p>
                <a href="#operacao" className={styles.textLink}>Ver o lado da coordenação <ArrowUpRight size={16} aria-hidden="true" /></a>
              </div>
            </div>

            <section aria-labelledby="telas-app-titulo">
              <div className={styles.galleryIntro}>
                <h3 id="telas-app-titulo">O MedTurn no iPhone</h3>
                <p>Capturas do app com dados fictícios. Abra uma tela para ampliar.</p>
              </div>
              <ul aria-labelledby="telas-app-titulo" tabIndex={0} className={styles.gallery}>
                {appScreens.map((screen) => (
                  <li key={screen.src}>
                    <figure>
                      <a href={screen.src} target="_blank" rel="noopener noreferrer" aria-label={"Ampliar " + screen.title + " em uma nova aba"}>
                        <Image src={screen.src} alt={screen.alt} width={1206} height={2622} sizes="(max-width: 767px) 230px, 275px" />
                      </a>
                      <figcaption><strong>{screen.title}</strong><span>{screen.text}</span></figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </section>

            <div className={styles.swapFlow}>
              <h3>Uma troca com aceite, do anúncio à escala</h3>
              <ol>
                {swapSteps.map(({ title, text }) => <li key={title}><strong>{title}</strong><span>{text}</span></li>)}
              </ol>
              <p>Uma oferta feita a partir da disponibilidade de um colega pode seguir à confirmação da coordenação.</p>
            </div>
          </div>
        </section>

        <aside className={styles.presence} aria-labelledby="presenca-title">
          <div className={styles.wrap + " " + styles.presenceInner}>
            <TriangleAlert size={21} aria-hidden="true" />
            <div>
              <h2 id="presenca-title">Confirmação auxiliar de presença</h2>
              <p>Quando habilitada pela unidade contratante, é um recurso operacional e declaratório de apoio à gestão. Não substitui controle oficial de ponto, jornada, frequência, validação administrativa ou decisão da contratante.</p>
            </div>
          </div>
        </aside>

        <section id="implantacao" className={styles.onboarding} aria-labelledby="implantacao-titulo">
          <div className={styles.wrap + " " + styles.split}>
            <div>
              <h2 id="implantacao-titulo" tabIndex={-1}>Comece com uma unidade.<br />Expanda no seu ritmo.</h2>
              <p className={styles.lead}>Implante o MedTurn em uma unidade operacional, incorpore o sistema à rotina da equipe e amplie sua utilização para os demais serviços do grupo.</p>
              <Link href={proposalHref} className={styles.textLink}>Conversar sobre implantação <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
            <ol className={styles.steps}>
              {onboarding.map(({ title, text }, index) => (
                <li key={title}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <div><h3>{title}</h3><p>{text}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="precos" className={styles.pricing} aria-labelledby="planos-titulo">
          <div className={styles.wrap}>
            <div className={styles.split + " " + styles.sectionIntro}>
              <h2 id="planos-titulo" tabIndex={-1}>Da gestão de um hospital à operação de grandes grupos.</h2>
              <div className={styles.unit}>
                <h3>O que é uma unidade operacional?</h3>
                <p>Cada unidade operacional corresponde a um serviço com escala própria. Anestesia e UTI de um mesmo hospital, por exemplo, representam duas unidades operacionais.</p>
              </div>
            </div>

            <div className={styles.planGrid}>
              {plans.map((plan) => (
                <div key={plan.id} className={styles.plan} data-recommended={Boolean(plan.recommended)}>
                  <div className={styles.planHead}>
                    <h3>{plan.name}</h3>
                    {plan.recommended && <span className={styles.recommended}>Pacote recomendado</span>}
                    <p className={plan.priceFrom ? `${styles.price} ${styles.priceFrom}` : styles.price}>
                      {plan.price ? (
                        <>
                          {plan.priceFrom && <><small>A partir de</small>{" "}</>}
                          <span><small>R$</small> {plan.price} <small>/mês</small></span>
                        </>
                      ) : "Sob proposta"}
                    </p>
                    <p className={styles.scope}>{plan.scope}</p>
                    <p className={styles.limit}>{plan.limit}</p>
                  </div>
                  <div className={styles.planDesktop}>
                    <PlanBenefits plan={plan} />
                    <Link href={proposalHref} className={styles.textLink}>Solicitar proposta <ArrowUpRight size={16} aria-hidden="true" /></Link>
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.planMobile}>
              {plans.map((plan) => (
                <details key={plan.id}>
                  <summary>Benefícios do {plan.name}<Plus size={19} aria-hidden="true" /></summary>
                  <PlanBenefits plan={plan} />
                  <Link href={proposalHref} className={styles.textLink}>Solicitar proposta <ArrowUpRight size={16} aria-hidden="true" /></Link>
                </details>
              ))}
              <Link href={proposalHref} className={styles.textLink}>Solicitar proposta <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
            <p className={styles.commercialNote}>Planos a partir de R$ 1.190 mensais, com condições especiais para grupos médicos, múltiplas unidades e contratos anuais.</p>
          </div>
        </section>

        <section id="faq" className={styles.faq} aria-labelledby="faq-titulo">
          <div className={styles.wrap + " " + styles.split}>
            <div>
              <h2 id="faq-titulo" tabIndex={-1}>Antes de começar.</h2>
              <p className={styles.lead}>Perguntas sobre acesso, implantação e contratação.</p>
            </div>
            <div className={styles.questions}>
              {questions.map(({ question, answer }) => (
                <details key={question}>
                  <summary>{question}<Plus size={19} aria-hidden="true" /></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="demonstracao" className={styles.closing} aria-labelledby="cta-titulo">
          <div className={styles.wrap + " " + styles.split}>
            <div>
              <h2 id="cta-titulo">Seu grupo cresceu.<br /><em>Sua gestão pode acompanhar.</em></h2>
              <p className={styles.lead}>Conheça o MedTurn e veja como a plataforma pode apoiar a coordenação de um serviço ou de toda a operação do seu grupo.</p>
            </div>
            <div className={styles.closingActions}>
              <a href={demoHref} className={styles.button} target="_blank" rel="noopener noreferrer"
                aria-describedby="demo-closing-instructions">Agendar demonstração <ArrowRight size={18} aria-hidden="true" /></a>
              <a href="#precos" className={styles.textLink}>Conhecer os planos <ArrowUpRight size={16} aria-hidden="true" /></a>
              <p id="demo-closing-instructions" className={styles.demoInstructions}>{demoInstructions}</p>
            </div>
          </div>
        </section>
      </main>

      <footer inert={isMenuOpen} className={styles.footer}>
        <div className={styles.wrap + " " + styles.footerInner}>
          <Brand />
          <nav aria-label="Links do rodapé">
            <Link href="/terms">Termos de Uso</Link>
            <Link href="/privacy">Política de Privacidade</Link>
            <Link href="/login">Entrar</Link>
          </nav>
          <p>© 2026 MedTurn Tecnologia Ltda. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
