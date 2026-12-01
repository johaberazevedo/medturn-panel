"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  Building2,
  CalendarDays,
  GitMerge,
  Maximize2,
  Repeat2,
  TriangleAlert,
  X,
} from "lucide-react";
import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import styles from "./product-showcase.module.css";

const hospitals = [
  { name: "Hospital A", conflict: true },
  { name: "Hospital B", conflict: true },
  { name: "Hospital C", conflict: false },
];

const conflict = {
  doctor: "Dra. Marina Vale",
  date: "2026-12-08",
  label: "Terça-feira, 8 de dezembro",
  shift: "Noite",
  hospitals: hospitals.filter((hospital) => hospital.conflict),
};

const views = [
  { id: "overview", label: "Painel" },
  { id: "schedule", label: "Escalas" },
  { id: "swaps", label: "Trocas" },
  { id: "conflicts", label: "Conflitos" },
] as const;

type View = (typeof views)[number]["id"];

const paths = {
  desktop: [
    "M 222 59 H 273 Q 295 59 295 81 V 135 Q 295 154 316 154 H 397",
    "M 222 158 H 397",
    "M 222 257 H 273 Q 295 257 295 235 V 182 Q 295 162 316 162 H 397",
  ],
  mobile: [
    "M 205 43 H 237 Q 254 43 254 61 V 239",
    "M 205 108 H 237 Q 254 108 254 126 V 239",
    "M 205 173 H 237 Q 254 173 254 191 V 239",
  ],
};

function ConnectionLines({ layout, pulse }: { layout: keyof typeof paths; pulse: number }) {
  return (
    <svg
      aria-hidden="true"
      className={layout === "desktop" ? styles.desktopLines : styles.mobileLines}
      viewBox={layout === "desktop" ? "0 0 640 316" : "0 0 300 313"}
      preserveAspectRatio="none"
    >
      {paths[layout].map((path, index) => (
        <g key={path} data-conflict={hospitals[index].conflict}>
          <path d={path} className={styles.connection} vectorEffect="non-scaling-stroke" />
          {pulse > 0 && hospitals[index].conflict ? (
            <path
              key={pulse}
              d={path}
              className={styles.beam}
              pathLength={100}
              vectorEffect="non-scaling-stroke"
            />
          ) : null}
        </g>
      ))}
    </svg>
  );
}

function HospitalDiagram() {
  const stage = useRef<HTMLDivElement>(null);
  const atmosphereVideo = useRef<HTMLVideoElement>(null);
  const [pulse, setPulse] = useState(0);
  const [focusConflict, setFocusConflict] = useState(false);
  const [shaderPlaying, setShaderPlaying] = useState(false);

  useEffect(() => {
    const element = stage.current;
    const desktopMotion = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const video = atmosphereVideo.current;
    if (!element || !video || !("IntersectionObserver" in window)) return;

    let inView = false;
    let hasPlayed = false;
    const syncAtmosphere = () => {
      if (inView && desktopMotion.matches && !document.hidden) {
        // Rendered with ShaderGradient. Decode the short loop only while the desktop scene is visible.
        if (!video.hasAttribute("src")) video.src = "/noprecache/vitrine/multihospital-atmosfera.mp4";
        if (video.paused) void video.play().catch(() => setShaderPlaying(false));
      } else {
        video.pause();
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncAtmosphere();
      if (inView && !hasPlayed) {
        hasPlayed = true;
        setPulse((previous) => previous + 1);
      }
    }, { threshold: 0.16 });

    observer.observe(element);
    desktopMotion.addEventListener("change", syncAtmosphere);
    document.addEventListener("visibilitychange", syncAtmosphere);
    return () => {
      observer.disconnect();
      video.pause();
      desktopMotion.removeEventListener("change", syncAtmosphere);
      document.removeEventListener("visibilitychange", syncAtmosphere);
    };
  }, []);

  return (
    <div ref={stage} className={styles.stage} data-focus-conflict={focusConflict}>
      <div className={styles.atmosphere} aria-hidden="true">
        <video
          ref={atmosphereVideo}
          data-playing={shaderPlaying}
          preload="none"
          muted
          loop
          playsInline
          onPlaying={() => setShaderPlaying(true)}
          onPause={() => setShaderPlaying(false)}
          onError={() => setShaderPlaying(false)}
        />
      </div>
      <div className={styles.stageHeader}>
        <h3>Hospitais do grupo</h3>
        <span>Dados fictícios</span>
      </div>
      <div className={styles.diagram}>
        <ConnectionLines layout="desktop" pulse={pulse} />
        <ConnectionLines layout="mobile" pulse={pulse} />
        <ul className={styles.hospitalList}>
          {hospitals.map((hospital) => (
            <li key={hospital.name} className={styles.hospital} data-conflict={hospital.conflict}>
              <Building2 size={20} strokeWidth={1.6} aria-hidden="true" />
              <div>
                <strong>{hospital.name}</strong>
                <span>{hospital.conflict ? "Conflito em 8 dez." : "Escala própria"}</span>
              </div>
            </li>
          ))}
        </ul>
        <div className={styles.hub}>
          <Image src="/medturn-logo-transparent.png" alt="" width={48} height={48} sizes="48px" />
          <div>
            <strong>MED<span>TURN</span></strong>
            <p>Coordenação do grupo</p>
          </div>
        </div>
      </div>
      <div className={styles.stageFooter}>
        <span><span aria-hidden="true" /> Hospitais envolvidos no conflito</span>
        <button type="button" aria-pressed={focusConflict} onClick={() => {
          setFocusConflict(!focusConflict);
          if (!focusConflict) setPulse((previous) => previous + 1);
        }}>
          Destacar conflito
          <ArrowDownRight aria-hidden="true" size={16} />
        </button>
      </div>
    </div>
  );
}

function Multihospital({ commercialHref, showConflict }: { commercialHref: string; showConflict: () => void }) {
  return (
    <section id="multihospital" className={styles.multihospital} aria-labelledby="multihospital-title">
      <div className={styles.groupLayout}>
        <div className={styles.groupIntro}>
          <h2 id="multihospital-title" tabIndex={-1}>
            Vários hospitais.<br />
            <span>Uma plataforma.</span>
          </h2>
          <p className={styles.lead}>
            Cada hospital mantém sua escala. A coordenação acompanha as pendências e identifica
            conflitos nos hospitais em que tem acesso administrativo.
          </p>
        </div>
        <div className={styles.case}>
          <TriangleAlert size={20} strokeWidth={1.8} aria-hidden="true" />
          <div>
            <p className={styles.caseDate}><time dateTime="2026-11-30">30 nov. 2026</time> · Demonstração</p>
            <h3>Um conflito na escala de dezembro</h3>
            <p>
              Ainda em novembro, o painel sinaliza que a {conflict.doctor} está nas escalas
              dos hospitais A e B no turno da noite de 8 de dezembro.
            </p>
            <a href="#operacao" onClick={showConflict}>
              Ver conflitos <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <HospitalDiagram />
        <div className={styles.groupAction}>
          <Link href={commercialHref}>
            Conhecer o MedTurn para grupos <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

const periods = [
  { label: "Manhã", short: "M", capacity: 8 },
  { label: "Tarde", short: "T", capacity: 8 },
  { label: "Noite", short: "N", capacity: 4 },
] as const;

const days = [
  {
    date: conflict.date,
    short: "Terça, 8 dez.",
    label: conflict.label,
    shifts: [["Médico 018"], ["Médica 021"], [conflict.doctor, "Médico 037"]],
  },
  {
    date: "2026-12-09",
    short: "Quarta, 9 dez.",
    label: "Quarta-feira, 9 de dezembro",
    shifts: [["Médica 021"], ["Médico 028"], ["Médica 032"]],
  },
  {
    date: "2026-12-10",
    short: "Quinta, 10 dez.",
    label: "Quinta-feira, 10 de dezembro",
    shifts: [["Médico 018"], ["Médica 032"], ["Médico 028"]],
  },
] as const;

type ScheduleDay = (typeof days)[number];

const swapStates = {
  awaiting: "Aguardando coordenação",
  directed: "Oferta direcionada · aguarda aceite",
  availability: "Oferta via disponibilidade · aguarda confirmação",
} as const;

const swapsA = [
  { date: "Quarta, 9 dez.", shift: "Noite", origin: "Médica 032", target: "Médico 041", state: "awaiting", warningHospital: "Hospital B" },
  { date: "Quinta, 10 dez.", shift: "Manhã", origin: "Médico 018", target: "Médica 021", state: "directed" },
  { date: "Quinta, 10 dez.", shift: "Tarde", origin: "Médica 032", target: "Médico 027", state: "availability" },
] as const;

const swapsB = [
  { date: "Sexta, 11 dez.", shift: "Tarde", origin: "Médica 056", target: "Médico 062", state: "awaiting" },
] as const;

type Swap = (typeof swapsA | typeof swapsB)[number];

function ViewHeading({ title, context, icon: Icon }: {
  title: string;
  context: string;
  icon: typeof CalendarDays;
}) {
  return (
    <div className={styles.viewHeading}>
      <div>
        <h3 tabIndex={-1}>{title}</h3>
        <p>{context}</p>
      </div>
      <Icon size={22} strokeWidth={1.55} aria-hidden="true" />
    </div>
  );
}

function OverviewView({ showConflicts }: { showConflicts: () => void }) {
  return (
    <>
      <ViewHeading title="Painel administrativo" context="Hospital A · 30 de novembro de 2026" icon={Building2} />
      <div className={styles.priority}>
        <div>
          <p className={styles.date}>Prioridade agora · Dezembro de 2026</p>
          <h4>1 conflito detectado</h4>
          <p>Há um plantão com possível sobreposição entre hospitais no próximo mês.</p>
        </div>
        <button type="button" onClick={showConflicts} className={styles.panelAction}>
          Ver conflitos <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </>
  );
}

function ScheduleView({ day, showDay, showMonth }: {
  day: ScheduleDay | null;
  showDay: (day: ScheduleDay) => void;
  showMonth: () => void;
}) {
  if (day) {
    return (
      <>
        <ViewHeading title="Escala do dia" context={"Hospital A · " + day.label + " de 2026"} icon={CalendarDays} />
        <dl className={styles.dayShifts}>
          {day.shifts.map((doctors, index) => (
            <div key={periods[index].label}>
              <dt>{periods[index].label}</dt>
              <dd>
                <ul>
                  {doctors.map((doctor) => (
                    <li key={doctor}>{doctor}{doctor === conflict.doctor && <small>Chefia</small>}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
        <button type="button" onClick={showMonth} className={styles.inlineAction}>
          <ArrowLeft size={15} aria-hidden="true" /> Voltar à escala mensal
        </button>
      </>
    );
  }

  return (
    <>
      <ViewHeading title="Escala mensal" context="Hospital A · Dezembro de 2026" icon={CalendarDays} />
      <ul className={styles.schedule} aria-label="Recorte do calendário de dezembro">
        {days.map((entry) => (
          <li key={entry.date}>
            <p className={styles.date}><time dateTime={entry.date}>{entry.short}</time></p>
            <dl>
              {entry.shifts.map((doctors, index) => (
                <div key={periods[index].label}>
                  <dt>{periods[index].label}</dt>
                  <dd><span>{doctors.length}/{periods[index].capacity}</span>{doctors.join(", ")}</dd>
                </div>
              ))}
            </dl>
            <button type="button" onClick={() => showDay(entry)} className={styles.inlineAction} aria-label={"Ver escala de " + entry.short}>
              Ver dia <ArrowRight size={14} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

function SwapDetail({ swap }: { swap: Swap }) {
  return (
    <details className={styles.swapRow}>
      <summary>
        <span className={styles.swapSummary}>
          <span className={styles.date}>{swap.date} · {swap.shift}</span>
          <strong>{swap.origin} <ArrowRight size={14} aria-hidden="true" /> {swap.target}</strong>
        </span>
        <span className={styles.swapState}>{swapStates[swap.state]} <ArrowDownRight size={15} aria-hidden="true" /></span>
      </summary>
      <div className={styles.swapDetail}>
        {swap.state === "directed" && <p>Oferta enviada à {swap.target}. O painel habilita a confirmação depois do aceite.</p>}
        {swap.state === "availability" && <p>Oferta feita a partir da disponibilidade anunciada para esta data e turno. A coordenação pode confirmar a troca.</p>}
        {swap.state === "awaiting" && <p>O {swap.target} aceitou o plantão e aguarda a confirmação da coordenação.</p>}
        {"warningHospital" in swap && (
          <details className={styles.swapWarning}>
            <summary>Ver aviso na confirmação <ArrowDownRight size={15} aria-hidden="true" /></summary>
            <p>O {swap.target} já está escalado no {swap.warningHospital} nesse dia e turno. No painel, a coordenação pode rever a solicitação ou prosseguir com a confirmação.</p>
          </details>
        )}
      </div>
    </details>
  );
}

function SwapsView({ hospital, switchHospital, showDay }: {
  hospital: "A" | "B";
  switchHospital: (hospital: "A" | "B") => void;
  showDay: (day: ScheduleDay) => void;
}) {
  const swaps = hospital === "A" ? swapsA : swapsB;

  return (
    <>
      <ViewHeading title="Central de pendências" context={"Hospital " + hospital + " · Solicitações de troca"} icon={Repeat2} />
      <div className={styles.swaps}>
        {swaps.map((swap) => <SwapDetail key={swap.date + swap.shift} swap={swap} />)}
      </div>
      {hospital === "A" ? (
        <div className={styles.swapExtra}>
          <div>
            <h4>Disponibilidades</h4>
            <p>Médico 027 · 10 dez. · Tarde</p>
            <button type="button" className={styles.inlineAction} onClick={() => showDay(days[2])}>Ir para escala <ArrowRight size={14} aria-hidden="true" /></button>
          </div>
          <div>
            <h4>Pendências em outros hospitais</h4>
            <p>Hospital B · 1 aguardando confirmação</p>
            <button type="button" className={styles.inlineAction} onClick={() => switchHospital("B")}>Abrir Hospital B <ArrowRight size={14} aria-hidden="true" /></button>
          </div>
        </div>
      ) : (
        <button type="button" className={styles.inlineAction} onClick={() => switchHospital("A")}><ArrowLeft size={14} aria-hidden="true" /> Voltar ao Hospital A</button>
      )}
    </>
  );
}

function ConflictsView({ showDay }: { showDay: () => void }) {
  return (
    <>
      <ViewHeading title="Conflitos de escala" context="Mês analisado · Dezembro de 2026" icon={GitMerge} />
      <p className={styles.conflictScope}>Hospitais em que a coordenação tem acesso administrativo · 1 conflito detectado</p>
      <div className={styles.conflictRecord}>
        <TriangleAlert size={21} strokeWidth={1.7} aria-hidden="true" />
        <div>
          <p className={styles.date}><time dateTime={conflict.date}>{conflict.label}</time> · {conflict.shift}</p>
          <strong>{conflict.doctor}</strong>
          <ul aria-label="Hospitais no mesmo turno">
            {conflict.hospitals.map((hospital) => (
              <li key={hospital.name}><Building2 size={16} aria-hidden="true" />{hospital.name}</li>
            ))}
          </ul>
        </div>
        <button type="button" className={styles.inlineAction} onClick={showDay}>
          Ver data <ArrowRight size={15} aria-hidden="true" />
        </button>
      </div>
    </>
  );
}

const viewNotes = {
  overview: {
    title: "Antecedência para revisar a escala",
    text: "Ao abrir o painel em novembro, a coordenação já vê o conflito no plantão de dezembro.",
  },
  conflicts: {
    title: "Mesmo profissional, data e turno",
    text: "O verificador reúne os hospitais envolvidos em uma ocorrência e dá acesso à escala do dia no hospital ativo.",
  },
  schedule: {
    title: "A escala de cada hospital",
    text: "A coordenação consulta a alocação por data e turno, com a chefia identificada quando se aplica.",
  },
  swaps: {
    title: "Do aceite à confirmação",
    text: "A coordenação distingue as ofertas que aguardam aceite, as trocas prontas para confirmação e os anúncios de disponibilidade.",
  },
};

function CoordinationPanel({ active, setActive }: { active: View; setActive: (view: View) => void }) {
  const id = useId();
  const panel = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const tabList = useRef<HTMLDivElement>(null);
  const viewBody = useRef<HTMLDivElement>(null);
  const focusViewHeading = useRef(false);
  const [scheduleDay, setScheduleDay] = useState<ScheduleDay | null>(null);
  const [swapHospital, setSwapHospital] = useState<"A" | "B">("A");
  const activeIndex = views.findIndex((view) => view.id === active);
  const previousIndex = useRef(activeIndex);

  useLayoutEffect(() => {
    if (!focusViewHeading.current) return;
    focusViewHeading.current = false;
    viewBody.current?.querySelector("h3")?.focus({ preventScroll: true });
  }, [active, scheduleDay]);

  useLayoutEffect(() => {
    const prior = previousIndex.current;
    previousIndex.current = activeIndex;
    const body = viewBody.current;
    if (prior === activeIndex || !body || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const distance = activeIndex > prior ? 24 : -24;
    const transition = body.animate({
      transform: ["translateX(" + distance + "px)", "translateX(0px)"],
      opacity: [0.3, 1],
    }, { duration: 280, easing: "cubic-bezier(0.2, 0.75, 0.2, 1)", fill: "both" });
    return () => transition.cancel();
  }, [activeIndex]);

  function selectTab(index: number) {
    setScheduleDay(null);
    setSwapHospital("A");
    setActive(views[index].id);
  }

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>) {
    const destinations: Record<string, number> = {
      ArrowLeft: (activeIndex + views.length - 1) % views.length,
      ArrowRight: (activeIndex + 1) % views.length,
      Home: 0,
      End: views.length - 1,
    };
    const next = destinations[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectTab(next);
    tabList.current?.querySelectorAll("button")[next]?.focus();
  }

  function openView(view: View, day: ScheduleDay | null = null) {
    focusViewHeading.current = true;
    setScheduleDay(day);
    setActive(view);
    if (dialog.current?.open) dialog.current.close();
  }

  function expandPanel(trigger: HTMLButtonElement) {
    const modal = dialog.current;
    if (!modal || !panel.current || modal.open) return;
    const from = panel.current.getBoundingClientRect();
    modal.showModal();
    closeButton.current?.focus({ preventScroll: true });
    modal.addEventListener("close", () => trigger.focus({ preventScroll: true }), { once: true });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const to = modal.getBoundingClientRect();
    modal.animate([
      { opacity: 0.65, transform: "translate(" + (from.left - to.left) + "px, " + (from.top - to.top) + "px) scale(" + (from.width / to.width) + ", " + (from.height / to.height) + ")" },
      { opacity: 1, transform: "none" },
    ], { duration: 370, easing: "cubic-bezier(.2,.75,.2,1)" });
  }

  const dayLink = (day: ScheduleDay) => openView("schedule", day);
  const viewContent = {
    overview: <OverviewView showConflicts={() => openView("conflicts")} />,
    conflicts: <ConflictsView showDay={() => dayLink(days[0])} />,
    schedule: <ScheduleView day={scheduleDay} showDay={dayLink} showMonth={() => openView("schedule")} />,
    swaps: <SwapsView hospital={swapHospital} switchHospital={setSwapHospital} showDay={dayLink} />,
  }[active];

  return (
    <section id="operacao" className={styles.operation} aria-labelledby="operacao-title">
      <div className={styles.operationInner}>
        <header className={styles.panelIntro}>
          <h2 id="operacao-title" tabIndex={-1}>A escala e o que pede atenção.</h2>
          <p>Explore um caso fictício no painel da coordenação. O alerta de novembro leva à análise de dezembro e à escala do dia.</p>
        </header>

        <div className={styles.explorer}>
          <div className={styles.controls}>
            <p className={styles.tabHint} id={id + "-tab-hint"}>Escolha uma aba para testar o painel.</p>
            <div
              className={styles.tabs}
              ref={tabList}
              role="tablist"
              aria-label="Visualizações do painel"
              aria-describedby={id + "-tab-hint"}
            >
              {views.map((view, index) => (
                <button
                  key={view.id}
                  id={id + "-tab-" + view.id}
                  type="button"
                  role="tab"
                  tabIndex={active === view.id ? 0 : -1}
                  aria-selected={active === view.id}
                  aria-controls={id + "-view"}
                  onClick={() => selectTab(index)}
                  onKeyDown={handleTabKey}
                >
                  {view.label}
                </button>
              ))}
            </div>
          </div>

          <div ref={panel} className={styles.panel} id={id + "-view"} role="tabpanel" aria-labelledby={id + "-tab-" + active} tabIndex={0}>
            <div className={styles.dashboard}>
              <div className={styles.dashboardBar}>
                <Image src="/medturn-logo-transparent.png" alt="" width={25} height={25} />
                <strong>MedTurn</strong>
                <span>Dados fictícios</span>
                <button type="button" className={styles.expand} onClick={(event) => expandPanel(event.currentTarget)}>
                  <Maximize2 size={15} aria-hidden="true" /> Ampliar<span className={styles.expandDetail}> tela</span>
                </button>
              </div>
              <div key={active} ref={viewBody} className={styles.dashboardBody}>{viewContent}</div>
            </div>
          </div>

          <aside className={styles.panelNote} aria-live="polite">
            <strong>{viewNotes[active].title}</strong>
            <p>{viewNotes[active].text}</p>
          </aside>
        </div>

        <dialog
          ref={dialog}
          className={styles.dialog}
          aria-labelledby={id + "-dialog-title"}
          data-lenis-prevent
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
        >
          <div className={styles.dialogContent}>
            <div className={styles.dialogHeader}>
              <div>
                <h2 id={id + "-dialog-title"}>Demonstração · {views[activeIndex].label}</h2>
                <p>Dados fictícios</p>
              </div>
              <button ref={closeButton} type="button" onClick={() => dialog.current?.close()} aria-label="Fechar visualização">
                <X size={22} aria-hidden="true" />
              </button>
            </div>
            <div className={styles.dashboardBody}>{viewContent}</div>
          </div>
        </dialog>
      </div>
    </section>
  );
}

export default function ProductShowcase({ commercialHref }: { commercialHref: string }) {
  const [active, setActive] = useState<View>("overview");
  return (
    <>
      <Multihospital commercialHref={commercialHref} showConflict={() => setActive("conflicts")} />
      <CoordinationPanel active={active} setActive={setActive} />
    </>
  );
}
