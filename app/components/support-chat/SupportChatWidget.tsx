"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import {
  ArrowLeft, ArrowUp, ArrowUpRight, Bell, CalendarDays, Check, ChevronRight,
  ClipboardCheck, FileText, Loader2, MessageCircle, RefreshCcw, Repeat2,
  UsersRound, X,
} from "lucide-react";
import type { SupportChatArea, SupportChatResult } from "@/lib/support-chat/matcher";
import type { TopicId } from "@/lib/support-chat/knowledge";

type Turn = { question: string; response: SupportChatResult; solved?: boolean };

const adminShortcuts = [
  ["Escala", "Escala", CalendarDays],
  ["Trocas", "Central de pendências", Repeat2],
  ["Equipe", "Gerenciar médicos", UsersRound],
  ["Check-in", "Acompanhar presença", ClipboardCheck],
  ["Relatórios", "Relatórios e PDFs", FileText],
  ["Avisos", "Enviar aviso", Bell],
] as const;

const personalShortcuts = [
  ["Escala", "Escala", CalendarDays],
  ["Perfil", "Perfil e senha", UsersRound],
  ["Permissões", "Perfis e permissões", ClipboardCheck],
  ["Avisos", "Ativar notificações", Bell],
] as const;

const links: Record<string, string> = {
  "/dashboard": "Abrir painel", "/login": "Abrir login",
  "/medico/calendario": "Abrir calendário", "/coordenador/escala": "Consultar escala diária",
  "/escala": "Abrir escala mensal", "/medicos": "Gerenciar médicos",
  "/relatorio": "Relatório de pagamento", "/dashboard/trocas-log": "Histórico de trocas",
  "/checkin": "Abrir check-in", "/conflitos": "Ver conflitos",
  "/perfil": "Abrir perfil", "/selecionar-hospital": "Selecionar hospital",
  "/auth/forgot": "Recuperar senha", "/solicitar-acesso": "Solicitar acesso",
  "/solicitar-implantacao": "Solicitar implantação",
};

export function SupportChatWidget({ area = "admin" }: { area?: SupportChatArea }) {
  const shortcuts = area === "admin" ? adminShortcuts : personalShortcuts;
  const questions = area === "admin"
    ? ["Quem aprovou a troca?", "Como copiar um dia da escala?", "Como gerar o PDF de presença?"]
    : ["Como vejo a escala?", "Meu hospital não aparece", "Como alterar meu perfil?"];
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const last = turns.at(-1);
  const current = last?.response;
  const box = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const request = useRef<AbortController | null>(null);

  useEffect(() => () => request.current?.abort(), []);
  useEffect(() => {
    if (!open) return;
    const el = box.current;
    if (el) {
      // Na abertura, exibir os primeiros atalhos. Em respostas longas,
      // preservar o começo da orientação, mesmo com o teclado aberto.
      const latest = el.querySelector<HTMLElement>("article[data-latest]");
      const overflow = latest ? latest.getBoundingClientRect().top - el.getBoundingClientRect().top : 0;
      el.scrollTop = !last ? 0 : error || loading || last.solved
        ? el.scrollHeight
        : Math.min(el.scrollHeight, el.scrollTop + overflow - 10);
    }
    if (window.matchMedia("(pointer: fine)").matches) field.current?.focus({ preventScroll: true });
  }, [open, turns, loading, error, last]);

  function close() {
    setOpen(false);
    requestAnimationFrame(() => launcher.current?.focus({ preventScroll: true }));
  }

  function rewind(reset: boolean) {
    request.current?.abort();
    request.current = null;
    setLoading(false);
    setInput("");
    setError("");
    if (reset || !loading) setTurns(prev => reset ? [] : prev.slice(0, -1));
  }

  async function send(message: string, choice?: TopicId) {
    const question = message.trim();
    if (!question || request.current) return;
    const controller = new AbortController();
    request.current = controller;
    const timer = window.setTimeout(() => controller.abort(), 12000);
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/support-chat", {
        method: "POST",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          message: question,
          context: { area, activeFlow: current?.activeFlow, collected: current?.collected, choice },
        }),
      });
      if (!response.ok) throw Error();
      const result: SupportChatResult = await response.json();
      if (!result.reply || !Array.isArray(result.suggestions)) throw Error();
      if (request.current !== controller) return;
      setTurns(prev => [...prev, { question, response: result }]);
      setInput("");
    } catch {
      if (request.current === controller) {
        setError("Não consegui responder agora. Confira a conexão e tente novamente.");
      }
    } finally {
      clearTimeout(timer);
      if (request.current === controller) {
        request.current = null;
        setLoading(false);
      }
    }
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    void send(input);
  }

  return (
    <div className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-[95] text-left text-slate-900 sm:right-5">
      <button ref={launcher} type="button" hidden={open} aria-expanded={open}
        aria-label="Abrir assistente" onClick={() => setOpen(true)}
        className="h-14 w-14 overflow-hidden rounded-full border border-teal-200 bg-white p-1 shadow-xl ring-4 ring-teal-700/10 transition hover:scale-105">
        <Image src="/medturn-logo-transparent.png" alt="" width={56} height={56} />
      </button>
      {open && (
        <section aria-label="Assistente MedTurn" onKeyDown={e => { if (e.key === "Escape") close(); }}
          className="flex h-[min(680px,calc(100dvh-2rem-env(safe-area-inset-bottom)))] w-[calc(100vw-2rem)] max-w-[408px] flex-col overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-2xl shadow-slate-950/25">
          <header className="flex shrink-0 items-center gap-3 bg-slate-950 p-4 text-white">
            <Image className="rounded-xl bg-white p-1" src="/medturn-logo-transparent.png" alt="" width={42} height={42} />
            <div className="flex-1">
              <h2 className="text-[15px] font-bold leading-tight">Assistente MedTurn</h2>
              <p className="mt-1 text-xs text-teal-200">Ajuda do painel e do app</p>
            </div>
            <button type="button" className="rounded-full p-2 hover:bg-white/15" aria-label="Fechar assistente" onClick={close}><X size={20} /></button>
          </header>
          {(last || loading) && (
            <nav aria-label="Conversa" className="flex shrink-0 justify-between border-b border-slate-100 px-3 py-1 text-xs font-bold text-teal-800">
              <button type="button" className="flex items-center gap-1 p-2" onClick={() => rewind(false)}><ArrowLeft size={15}/>Voltar</button>
              <button type="button" className="flex items-center gap-1 p-2" onClick={() => rewind(true)}><RefreshCcw size={14}/>Nova conversa</button>
            </nav>
          )}
          <div ref={box} className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain bg-slate-50 p-4 text-sm leading-relaxed [overflow-wrap:anywhere]">
            {!last && (
              <div>
                <h3 className="mb-1 text-xl font-bold tracking-tight">Como posso ajudar?</h3>
                <p className="mb-4 text-slate-600">Escolha um assunto ou escreva sua dúvida.</p>
                <div className="grid grid-cols-2 gap-2">
                  {shortcuts.map(([label, message, Icon]) => (
                    <button type="button" disabled={loading} key={label} onClick={() => send(message)}
                      className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-4 text-[13px] font-bold shadow-sm hover:border-teal-400">
                      <Icon size={18} className="shrink-0 text-teal-700"/>{label}
                    </button>
                  ))}
                </div>
                <p className="mb-2 mt-6 text-[11px] font-bold uppercase tracking-widest text-slate-500">Dúvidas frequentes</p>
                {questions.map(q =>
                  <button type="button" key={q} disabled={loading} onClick={() => send(q)}
                    className="flex w-full items-center justify-between border-b border-slate-200 py-2.5 text-left font-semibold text-teal-800 hover:text-teal-600">{q}<ChevronRight size={16}/></button>
                )}
              </div>
            )}
            <div role="log" aria-label="Mensagens" aria-live="polite" className="space-y-4">
              {turns.map(({ question, response: r, solved }, i) =>
                <div key={i} className="space-y-3">
                  <p className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-sm bg-teal-700 px-4 py-2.5 text-white">{question}</p>
                  <article data-latest={i === turns.length - 1 ? "" : undefined} className="rounded-2xl rounded-tl-sm border border-slate-200 bg-white p-4 shadow-sm">
                    <h3 className="mb-1 font-bold text-teal-800">{r.matchedTitle}</h3>
                    <p className="whitespace-pre-line">{r.reply}</p>
                    {r.href && links[r.href] && <a href={r.href} target="_blank" rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 font-bold text-teal-800 underline underline-offset-4">{links[r.href]}<ArrowUpRight size={15}/></a>}
                    {r.contact && <a href={r.contact} target="_blank" rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-3 py-2 font-bold text-white"><MessageCircle size={16}/>Abrir WhatsApp</a>}
                  </article>
                  {solved && <p className="flex items-center gap-1 text-xs font-semibold text-teal-800"><Check size={15}/>Que bom que ajudou! Pode enviar outra dúvida.</p>}
                </div>
              )}
            </div>
            {current && !last?.solved && !loading && (
              <div className="flex flex-wrap gap-2">
                {current.suggestions.map(({id,label}) =>
                  <button key={id} type="button" onClick={() => send(label,id)}
                    className="rounded-2xl border border-teal-200 bg-teal-50 px-3 py-2 text-xs font-bold text-teal-900 hover:bg-teal-100">{label}</button>
                )}
                {!current.requiresHandoff && current.intent !== "triage" && current.intent !== "fallback" &&
                  <div className="flex w-full flex-wrap items-center gap-2 text-xs text-slate-600">
                    Isso ajudou?
                    <button type="button" className="p-2 font-bold text-teal-800" onClick={() => setTurns(prev => prev.map(t => t === last ? {...t,solved:true} : t))}>Sim</button>
                    <button type="button" className="py-2 font-bold text-teal-800" onClick={() => send("Não resolveu")}>Não, falar com suporte</button>
                  </div>}
              </div>
            )}
            {loading && <p role="status" className="flex items-center gap-2 text-slate-600"><Loader2 size={16} className="animate-spin"/>Consultando o guia…</p>}
            {error && <p role="alert" className="text-red-700">{error}</p>}
          </div>
          <footer className="shrink-0 border-t border-slate-200 p-3">
            <form onSubmit={submit} className="flex gap-2">
              <input ref={field} aria-label="Sua dúvida" value={input} onChange={e => setInput(e.target.value)}
                placeholder="Digite sua dúvida…" readOnly={loading} maxLength={1200}
                className="min-w-0 flex-1 rounded-2xl border border-slate-300 px-3 text-base outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"/>
              <button type="submit" disabled={loading || !input.trim()} aria-label="Enviar mensagem"
                className="grid h-11 w-11 place-items-center rounded-2xl bg-teal-700 text-white disabled:bg-slate-300"><ArrowUp size={20}/></button>
            </form>
            <div className="mt-2 flex items-center justify-between gap-2 text-[11px] text-slate-600">
              <span>Evite senhas e dados de pacientes.</span>
              <button type="button" disabled={loading} onClick={() => send("Falar com suporte")} className="font-bold text-teal-800">Suporte humano</button>
            </div>
          </footer>
        </section>
      )}
    </div>
  );
}
