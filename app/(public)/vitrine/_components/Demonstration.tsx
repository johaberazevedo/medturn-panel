"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { images, serviceIds, services, type Service } from "../_lib/services";
import { DemoLink, useExperience } from "./Experience";
import { Icon } from "./Icon";
import s from "../page.module.css";

const profiles = [
  {
    id: "painel", panel: "gestao", name: "Administração médica",
    copy: "Organiza escalas, gerencia profissionais, aprova trocas e identifica conflitos. Acompanha as confirmações de presença e confere a produção médica da equipe.",
  },
  {
    id: "app", panel: "plantonista", name: "Médico",
    copy: "Consulta sua agenda, anuncia disponibilidade, oferece e aceita plantões. Recebe notificações e acompanha suas trocas pelo aplicativo.",
  },
  {
    id: "dia", panel: "enfermagem", name: "Coordenação de enfermagem",
    copy: "Consulta a escala médica atualizada e identifica quem está de plantão em cada turno, reduzindo a necessidade de ligações e mensagens.",
  },
] as const;

const titles = {
  turnos: "Escala por período",
  painel: "Painel administrativo",
  dia: "Escala diária",
  disp: "Disponibilidade",
  avisos: "Notificações",
};
type Shot = keyof typeof titles;
type Profile = (typeof profiles)[number]["id"];

function chooseService(id: Service) {
  const url = new URL(window.location.href);
  url.searchParams.set("servico", id);
  // Preserva os parâmetros de campanha, a âncora e a posição de leitura.
  window.history.replaceState(null, "", url.href);
}

function Capture({ shot, enlarged = false }: { shot: Shot; enlarged?: boolean }) {
  const { current, service } = useExperience();
  const sizes = {
    turnos: [1650, service.shiftHeight], painel: [2120, 1337], dia: [2120, service.dayHeight],
    disp: [700, 1128], avisos: [700, 1148],
  };
  const [width, height] = sizes[shot];
  return (
    <Image
      unoptimized
      id={enlarged ? "viewer" : undefined}
      className={enlarged ? s.viewer : undefined}
      src={`${images}/${current}-${shot}.webp`}
      alt={`${titles[shot]} de ${service.name} · Dados fictícios`}
      width={width}
      height={height}
      loading={enlarged ? "eager" : "lazy"}
    />
  );
}

function Lightbox({ shot, onClose }: { shot: Shot; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const phone = shot === "avisos" || shot === "disp";
  const [zoom, setZoom] = useState(() => window.matchMedia("(max-width: 600px)").matches);
  const point = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const modal = dialog.current!;
    modal.showModal();
    modal.querySelector<HTMLButtonElement>("#dismiss")?.focus();
    return () => modal.close();
  }, []);

  useEffect(() => {
    const box = frame.current!;
    const image = box.querySelector("img")!;
    let active = true;
    const position = () => {
      if (!active) return;
      const target = point.current;
      const x = target?.x ?? (phone ? 0.5 : shot === "painel" ? 1 : 0);
      const y = target?.y ?? 0;
      box.scrollLeft = zoom ? image.clientWidth * x - box.clientWidth / 2 : 0;
      box.scrollTop = zoom ? image.clientHeight * y - box.clientHeight / 2 : 0;
    };
    if (image.complete) position();
    else image.decode().then(position).catch(() => {});
    return () => { active = false; };
  }, [phone, shot, zoom]);

  return (
    <dialog
      id="lightbox"
      ref={dialog}
      aria-label="Visualização ampliada"
      className={phone ? `${s.lightbox} ${s.phone}` : s.lightbox}
      onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
      onClose={(event) => { if (!event.currentTarget.open) onClose(); }}
    >
      <div className={s.tools}>
        <span id="view-title">{titles[shot]} · Dados fictícios</span>
        <button id="enlarge" className={s.enlarge} aria-pressed={zoom} aria-label={zoom ? "Diminuir zoom" : "Aumentar zoom"}
          onClick={() => { point.current = null; setZoom(!zoom); }}>
          <Icon name="plus" />
        </button>
        <button id="dismiss" className={s.dismiss} aria-label="Fechar" onClick={() => dialog.current?.close()}>
          <Icon name="plus" />
        </button>
      </div>
      <div
        ref={frame}
        id="frame"
        tabIndex={0}
        className={zoom ? `${s.frame} ${s.zoom}` : s.frame}
        onClick={(event) => {
          if (!(event.target instanceof HTMLImageElement)) return;
          const box = event.target.getBoundingClientRect();
          point.current = { x: (event.clientX - box.left) / box.width, y: (event.clientY - box.top) / box.height };
          setZoom(!zoom);
        }}
      >
        <Capture shot={shot} enlarged />
      </div>
    </dialog>
  );
}

export function Demonstration() {
  const { current, service } = useExperience();
  const [profile, setProfile] = useState<Profile>("painel");
  const [expanded, setExpanded] = useState<Shot | null>(null);
  const mainShot = profile === "app" ? "disp" : profile;

  function shotButton(shot: Shot, className?: string) {
    return (
      <button className={className} data-full={shot} aria-label={"Ampliar " + titles[shot]} onClick={() => setExpanded(shot)}>
        <Capture shot={shot} />
      </button>
    );
  }

  function expandButton(shot: Shot) {
    return (
      <button className={s.zoomLink} data-full={shot} onClick={() => setExpanded(shot)}>
        <Icon name="expand" />Ampliar
      </button>
    );
  }

  return (
    <>
      <span id="problema" className={s.anchor} />
      <section id="especialidades" className={s.specialties} aria-labelledby="especialidade-titulo">
        <div className={s.wrap}>
          <div className={s.serviceNav}>
            <p className={s.eyebrow} id="especialidade-titulo">Escolha seu serviço</p>
            <div className={s.selector} role="group" aria-labelledby="especialidade-titulo">
              {serviceIds.map((id) => (
                <button key={id} data-service={id} aria-pressed={current === id} onClick={() => chooseService(id)}>
                  <Icon name={services[id].icon} />{services[id].name}
                </button>
              ))}
            </div>
          </div>
          <div className={s.focusGrid}>
            <div className={s.context} aria-live="polite" aria-atomic="true">
              <h2 id="question" key={current} className={s.changing}>{service.title} <em>{service.detail}</em></h2>
              <p id="scenario" className={s.lead}>{service.copy}</p>
              <DemoLink className={s.link} kind="exemplo"><span>Agendar demonstração</span></DemoLink>
            </div>
            <figure key={current} className={`${s.daily} ${s.changing}`}>
              {shotButton("turnos", `${s.shot} ${s.day}`)}
              <figcaption><span>Escala diária · Dados fictícios</span>{expandButton("turnos")}</figcaption>
            </figure>
          </div>
          <aside className={s.other} aria-labelledby="other-title">
            <div>
              <h3 id="other-title">Seu serviço é outro?</h3>
              <p>O MedTurn também se adapta à rotina de outras equipes médicas.</p>
            </div>
            <DemoLink className={s.link} kind="outro">Agendar demonstração personalizada</DemoLink>
          </aside>
        </div>
      </section>
      <span id="solucao" className={s.anchor} />
      <span id="ecossistema" className={s.anchor} />
      <span id="operacao" className={s.anchor} />
      <section id="plataforma" className={s.plataforma} aria-labelledby="perfis-titulo">
        <div className={`${s.wrap} ${s.platform}`}>
          <div className={s.roleCopy}>
            <p className={s.eyebrow}>Aplicativo e painel administrativo</p>
            <h2 id="perfis-titulo">A mesma escala.<br /><em>Três perspectivas.</em></h2>
            <div className={s.roles}>
              {profiles.map(({ id, panel, name, copy }) => (
                <div className={s.role} key={id}>
                  <button aria-expanded={profile === id} aria-disabled={profile === id} aria-controls={panel}
                    data-profile={id} onClick={() => setProfile(id)}>
                    {name}<Icon name={profile === id ? "arrow" : "plus"} />
                  </button>
                  <p id={panel} hidden={profile !== id}>{copy}</p>
                </div>
              ))}
            </div>
          </div>
          <figure className={s.showcase}>
            <div className={`${s.scene} ${s.changing}`} key={current + profile}>
              {profile === "app"
                ? <div className={s.twoPhones}>{shotButton("disp")}{shotButton("avisos")}</div>
                : shotButton(profile, s.screen)}
            </div>
            <figcaption>
              <span id="picture-title">{profile === "app" ? "Aplicativo médico" : titles[profile]} · Dados fictícios</span>
              {expandButton(mainShot)}
            </figcaption>
          </figure>
        </div>
      </section>
      {expanded && <Lightbox shot={expanded} onClose={() => setExpanded(null)} />}
    </>
  );
}
