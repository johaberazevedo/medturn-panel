// Apenas chaves previamente definidas podem compor os caminhos das capturas.
export const services = {
  anestesiologia: {
    name: "Anestesiologia",
    icon: "mask",
    team: "a equipe de anestesiologia",
    title: "Quem está no centro cirúrgico?",
    detail: "E na recuperação?",
    copy: "Identifique os anestesiologistas do centro cirúrgico, da endoscopia e da recuperação pós-anestésica. Veja quem está na chefia do plantão.",
    hero: "Do centro cirúrgico à recuperação pós-anestésica, acompanhe a escala, as trocas e as chefias da equipe de anestesiologia.",
    close: "Veja como organizar a cobertura do centro cirúrgico, da endoscopia e da recuperação pós-anestésica, acompanhando as atribuições e chefias de cada plantão.",
    dayHeight: 1154, shiftHeight: 703,
  },
  uti: {
    name: "Terapia intensiva",
    icon: "pulse",
    team: "a equipe da UTI",
    title: "Quem assume o plantão?",
    detail: "E quem é o diarista?",
    copy: "Identifique o diarista e os plantonistas de cada UTI. Quando o mesmo médico atua em várias unidades, a administração pode conferir possíveis conflitos.",
    hero: "Organize plantonistas e diaristas, acompanhe as trocas e identifique conflitos entre as UTIs sob sua gestão.",
    close: "Veja como organizar plantonistas e diaristas, acompanhar trocas e identificar conflitos entre as escalas das UTIs sob sua gestão.",
    dayHeight: 1122, shiftHeight: 674,
  },
  emergencia: {
    name: "Emergência",
    icon: "cross",
    team: "a equipe de emergência",
    title: "Uma troca de última hora.",
    detail: "Quem assume a sala vermelha?",
    copy: "Confira a cobertura por setor. Depois que a administração médica aprova a troca, a equipe consulta a escala atualizada.",
    hero: "Organize a cobertura de cada setor e mantenha a equipe de emergência a par das trocas de última hora.",
    close: "Veja como acompanhar trocas de última hora e manter a equipe informada sobre a cobertura de cada setor, durante as 24 horas do dia.",
    dayHeight: 1355, shiftHeight: 888,
  },
  cirurgia: {
    name: "Cirurgia geral",
    icon: "blade",
    team: "a equipe de cirurgia geral",
    title: "Quem cobre a urgência",
    detail: "durante as cirurgias eletivas?",
    copy: "A equipe consulta a escala e identifica quem atende as urgências e quem está na programação eletiva de cada turno.",
    hero: "Organize a escala da cirurgia geral, diferencie urgência e atividade eletiva e acompanhe as trocas da equipe.",
    close: "Veja como organizar a cobertura das urgências e da programação eletiva, acompanhando os profissionais escalados em cada turno.",
    dayHeight: 1122, shiftHeight: 674,
  },
} as const;

export type Service = keyof typeof services;
export const serviceIds = Object.keys(services) as Service[];

export function parseService(value?: string | string[]): Service | null {
  const key = Array.isArray(value) ? value[0] : value;
  return serviceIds.find((id) => id === key) ?? null;
}

export type DemoKind = "geral" | "exemplo" | "grupo" | "outro";

export function invitation(selected: Service | null, kind: DemoKind) {
  const service = selected ? services[selected] : null;
  if (kind === "outro") {
    return "Olá! Minha equipe atua em outro serviço. Gostaria de agendar uma demonstração personalizada do MedTurn para a nossa escala.";
  }
  if (kind === "grupo") {
    const area = service ? " de " + service.name.toLowerCase() : "";
    return `Olá! Gostaria de agendar uma demonstração do MedTurn para um grupo com várias unidades${area}. Temos interesse na gestão de escalas entre hospitais.`;
  }
  const example = service ?? (kind === "exemplo" ? services.anestesiologia : null);
  const audience = example ? " para " + example.team : "";
  return `Olá! Gostaria de agendar uma demonstração do MedTurn${audience}. Podemos conversar sobre a nossa escala?`;
}

export const images = "/noprecache/vitrine/v3-1";
