import { topics, isTopic, WHATSAPP_SUPPORT, type TopicId, type Topic, type SupportProduct } from "./knowledge";

export type SupportChatArea = "admin" | "doctor" | "coordinator" | "general";
export type SupportFlow = TopicId | "idle";
export type SupportChatContext = {
  area?: SupportChatArea;
  activeFlow?: SupportFlow;
  collected?: { lastTopic?: TopicId };
  choice?: TopicId;
};

export type SupportChatResult = {
  product: SupportProduct;
  intent: Topic["intent"];
  requiresHandoff: boolean;
  reply: string;
  matchedTitle: string;
  activeFlow: SupportFlow;
  collected: { lastTopic?: TopicId };
  suggestions: { id: TopicId; label: string }[];
  href?: string;
  contact?: string;
};

function normalize(input: string) {
  return input.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ").trim()
    .replace(/\bcheck ?i[mn]s?\b/g, "checkin")
    .replace(/\b(plantoes|plantaoo|plantao|platnao|plantoa|platao|plantaoes)\b/g, "plantao")
    .replace(/\b(escla|escalla|escaa|escalaa)\b/g, "escala")
    .replace(/\b(torca|trocca|toca de plantao)\b/g, "troca")
    .replace(/\b(disponiblidade|disponibildade|disponibilidde|disponibillidade)\b/g, "disponibilidade")
    .replace(/\b(medcio|medco|medicoo|dr|dra)\b/g, "medico")
    .replace(/\b(n|naum|naoo)\b/g, "nao");
}

// Regras específicas antes das genéricas. Todos os padrões da linha devem casar,
// em qualquer ordem. Assim "PDF de presença" não vira "PDF da escala".
type Rule = [TopicId, ...RegExp[]];
const cancel = /cancel|desist|retir|remov|exclu|apag|desfaz|desfazer|voltar atras|nao quero mais/;
const accepted = /aceit(ou|ei|aram|a\b|o\b|ado|ada|e\b)|em processo|aguardando (a )?coordenacao|interesse registrado/;
const withoutAcceptance = /sem (aceite|interessado|candidato|resposta)|ninguem|nao (foi |tem |foi ainda )?aceit|antes (do|de) aceit|ainda nao|em aberto/;
const approved = /aprova(d|ram)|aprovou|ja confirm|confirmada|depois da aprovacao/;
const presence = /presenca|checkin|comparec|frequencia/;
const file = /pdf|relatorio|documento|imprim|export/;
const copies = /copi|duplic|replic|clonar/;
const day = /\bdia\b|data|diari/;
const month = /\bmes\b|mensal|competencia/;
const swap = /troca|oferta|proposta|anuncio|cobertura|solicitacao/;
const avail = /disponib|disponive|disponiv/;
const rules: Rule[] = [
  ["humano", /humano|atendente|falar com (alguem|suporte|o suporte)|contato do suporte|telefone do suporte|suporte tecnico|^suporte$|^zap$|^whats(app)?$|chamado|nao resolveu|continua (o erro|dando erro)|nao (deu certo|funcionou)|acesso indevido|dados de outra unidade|como peco ajuda/],
  ["humano", /quero suporte|whatsapp do suporte|chamar o suporte|falar com uma pessoa|atendimento humano|suporte pelo whatsapp/],
  ["humano", /outr[oa] (hospital|unidade)/, /sem autorizacao|dados indevidos|sem vinculo|acesso indevido/],
  ["mensagem", /mensagem do plantao|texto diario|copiar mensagem/],
  ["senha", /senha/, /esqueci|recuper|redefin|expir/],
  ["perfil", /trocar senha|alterar senha|mudar senha/],
  ["perfil", /(?:alter|mud|edit|troc|atualiz)\w* (?:o )?meu perfil\b/],
  ["permissoes", /(?:mudar|trocar) de perfil/],
  ["unidade", /\b(?:passar|passo|ir|mudar|trocar|alternar) (?:para |pra |pro |de )?(?:outro hospital|outra unidade)\b/],
  ["historico", /historico de trocas|auditoria de trocas/],
  ["divergencia", /aprov|confirm(ou|ada|aram)|dois nomes/, /nao (mud|atualiz|aparec|alter|entrou|troc|reflet)|nome antigo|continua|diferente|errad|diverg|ainda (esta|aparece)/],
  ["historico", /quem (aprov|rejeit|confirm|process|decid|cancel)|processado (por|em)|historico de troca|log de troca|auditoria|dono atual|trocas realizadas|o que aconteceu com (uma |a )?troca/],
  ["historico", swap, /historico|responsavel pela|numero do pedido|buscar pelo|ja encerrad/],
  ["invalida", /transicao invalida|erro ao confirmar troca|vinculo medico do substituto/],
  ["erroAceite", /nao (?:consigo|posso|consegui|deixa|da)|erro|falh|bloquead|nao funciona/, /\baceitar\b|\baceitei\b|(?:erro|falha) (?:no|ao tentar o) aceite/],
  ["liberar", /bloquead|travou|libero|imped|nao (consigo|posso|deixa) editar/, /edicao|editar|troca|plantao/],
  ["liberar", /cancel/, /admin|editor/ ,swap],
  ["retirar", cancel, /disponibilidade|meu horario/],
  ["antigas", avail, /antig|passad|sumiu|sumiram|futuros|ontem|expir|aparece no iphone/],
  ["antigas", /apenas futuros/],
  ["sumiu", swap, /sumiu|desaparec|sumiram|expir|nao aparece|venceu/],
  ["remover", cancel, withoutAcceptance],
  ["aprovada", cancel, approved],
  ["desistir", cancel, accepted],
  ["remover", cancel, /anuncio/],
  ["cancelar", cancel, /troca|oferta|proposta|plantao|cobertura/],
  ["manual", /substitut|qualquer medico|sem (candidato|interessado)|atribu.*manual|escolh.*manual|selecion.*medico/],
  ["estado", /troca (foi )?(rejeitada|recusada|cancelada)/],
  ["rejeitar", /rejeit|recus|indefer/, /troca|solicitacao|pedido|admin|oferta/],
  ["aprovar", /como aprov|aprovar|confirmar (a |uma )?troca|detalhes da solicitacao|confirmar .*atualizar escala/],
  ["espera", /aguardando (a )?coordenacao|em processo|interesse registrado|aceit(ei|ou|aram).*(agora|escala|mud|confirm|depois|assum|nome)/],
  ["estado", /situacao da troca|status da troca|cada situacao|significa pendente|troca (foi )?(aprovada|rejeitada|cancelada|pendente)/],
  ["aceitar", /como (eu )?aceit|aceitar\b|recebi (uma |a )?(proposta|oferta)|pegar (um |o )?plantao|assumir (o |um )?plantao/],
  ["colegas", /colega|plantonista|alguem|quem|pessoa|oferec|procur/, /disponiv|disponib/],
  ["disponivel", avail],
  ["disponivel", /trabalhar mais|quero mais plantao|posso trabalhar|estou livre|horario livre|anunciar que estou/],
  ["aberta", /\b(?:pass\w*|oferec\w*|anunci\w*|repass\w*)\b/, /\b(?:para|pra) todos\b/],
  ["direta", /direcionad|oferec.*(pessoa|colega|alguem|outro|medic|especific)|oferta direta|para uma pessoa/],
  ["aberta", /anunciar para todos|anuncio aberto|oferta aberta|anunciar (um |meu |o )?plantao/],
  ["cobertura", /funciona (uma |a )?(cobertura|troca)|permut|trocar dois/],
  ["passar", /trocar (meu |o |um )?plantao|anunciar para equipe|ceder (meu |o |um )?plantao|\bpassar(?: (?:um |o |meu )?plantao|$)|passo (meu |um |o )?plantao|repassar|dar (o |meu )?plantao|me cobrir|preciso de cobertura|oferecer.*plantao|tirar meu plantao/],
  ["propostas", /propostas?|marketplace|minhas trocas/],

  ["outras", /pendenc|troca aceita/, /outros? (hospita|servico)|multihospital|outras unidades/],
  ["pendencias", /central (de )?pendenc|pendencias|pedidos pendentes/],
  ["estado", /\btrocas?\b|oferta de plantao/],
  ["configuracao", /configur|ativar|habilitar|raio|coordenadas|botao no app|latitude/, /gps|checkin|presenca|raio|latitude|coordenadas|botao no app/],
  ["pdfpresenca", file, presence],
  ["pdfpresenca", /checkin do mes|presencas do mes/],
  ["registro", presence, /manual|confirmar pelo|pelo medico/],
  ["prazo", /janela|perdi o prazo|passou da hora|checkin (encerrado|atrasado)|prazo encerrado/],
  ["gps", /\bgps\b|localizacao|fora da area|fora do hospital|geolocaliz/],
  ["controle", presence, /acompanho|acompanhar|controle|quem|ausente|registraram|ver |vejo|lista|operacoes|monitor|painel|pendente/],
  ["presenca", presence],
  ["pdfproducao", /pdf|imprim|export/, /pagamento|producao|financeiro/],
  ["pdfescala", /pdf|imprim|export/, /escala|plantao/],
  ["feriados", /feriado/],
  ["calculo", /quanto vale|quantas unidades|calculo|calcular|peso da|base de 12|meia unidade/],
  ["producao", /producao|pagamento|financeiro|remuneracao/],
  ["relatorios", file],
  ["conflitos", /conflito|sobrepos|choque de horario|dois hospitais|duplicidade de turno/],
  ["mensagem", /grupo de plantao|grupo da equipe|mandar escala|enviar (a )?escala|escala.*whatsapp/],
  ["enviar", /envi(o|ar)|mandar|disparar|administrativo|comunicar|enviar.*equipe/, /aviso|comunicado|notificacao|equipe/],
  ["caixa", /ler todas|ler aviso|excluir aviso|apagar aviso|\blidos?\b|caixa de aviso/],
  ["avisos", /notifica|push|avisos?|alertas/],
  ["instalar", /instalar|tela (de inicio|inicial do celular)|atalho no celular/],
  ["senha", /esqueci|recuper|redefin|link.*expir|senha incorreta|senha provisoria/],
  ["perfil", /senha|sair da conta|logout|meus dados|nome da conta|meu perfil de acesso/],
  ["acesso", /solicit.*acesso|pedir acesso|peco acesso|liberar acesso/],
  ["implantar", /implantacao|cadastrar hospital|novo hospital/],
  ["entrada", /login|logar|fazer o acesso|entro no|entrar|acessar o medturn|nao (consigo |tenho )?acess|acesso ao medturn/],
  ["equipe", /hospital|unidade|equipe|vinculo/, /sumiu|nao (aparece|vejo|acho|encontro)|vazi|sem vinculo|faltando/],
  ["coordenador", /escala diaria|equipe sem editar|perfil coordenador|consulta do coordenador|escala do coordenador/],
  ["permissoes", /permiss|meu perfil|cada perfil|botoes|acesso negado|diferenca entre perfis/],
  ["importar", /importar|importacao|importo|copiar equipe|copiar usuarios/],
  ["desvincular", /desvinc|remover vinculo|retirar vinculo|excluir usuario|remover medico do hospital/],
  ["vincular", /vincular|vinculo em outr|levo profissionais|adicionar.*outro hospital|vinculo.*outro hospital/],
  ["unidade", /troc(o|ar|a) (de |o )?hospital|mudar.*hospital|troco de unidade|selecionar hospital|hospital nao identificado|alternar.*unidade/],
  ["nome", /corrigi.*nome|editar nome|alterar nome|grafia/],
  ["cargo", /alterar (o )?perfil|mudar (o )?perfil|tornar admin|mudar papel|alterar papel/],
  ["cadastro", /cadastr|novo medico|adicionar medico/, /medic|usuario|profissional/],
  ["copiar", copies, day, month],
  ["copiarMes", copies, month],
  ["copiarDia", copies, day],
  ["copiar", copies],
  ["edicao", /edit.*medico.*escala|alter.*medico.*escala/],
  ["chefia", /chefi|chefe|etiqueta|badge|\bferi\b/],
  ["editar", /editar|adicion|retir|alterar|remov|limpar|substituir|salvar/, /escala|turno|dia|plantao|vaga/],
  ["contagem", /contage|cores|\b\d+ vagas?\b|numeros na escala|quantas vagas|limite de vagas|capacidade (?:da escala|da unidade|do periodo|por periodo)|vagas por (?:periodo|turno)/],
  ["agenda", /meus plantao|minha escala|quem trabalha comigo|minha agenda|meu plantao/],
  ["calendario", /calendario|oportunidades|horario.*turno|noturno/],
  ["inicio", /inicio do medico|inicial do medico|painel do medico/],
  ["medicos", /gerenciar medico|cadastro da equipe|lista de medico|equipe medica|editar medico/],
  ["painel", /painel|dashboard|rotina administrativa/],
  ["escala", /escala|escalas|escalado/],
  ["cancelamento", /cancel|desist|nao quero mais/],
  ["ajuda", /ajuda|duvida de uso/],
];

const followUps: Partial<Record<TopicId, Rule[]>> = {
  entrada: [["senha", /senha|esqueci/], ["equipe", /hospital|equipe/]],
  equipe: [["humano", /ja (confirmei|conferi|verifiquei)|esta correto|continua vazia/]],
  producao: [["pdfproducao", /pdf/], ["calculo", /valor|turno|quantidade/]],
  controle: [["registro", /manual/], ["pdfpresenca", /pdf/], ["configuracao", /ativar|configurar/]],
  cancelar: [
    ["desistir", /aceitou sim/],
    ["remover", withoutAcceptance],
    ["aprovada", approved],
    ["desistir", accepted],
    ["estado", /nao sei/],
  ],
  cancelamento: [["retirar", avail], ["aprovada", approved], ["remover", withoutAcceptance], ["desistir", accepted], ["cancelar", swap]],
  passar: [["aberta", /todos|geral|abert/], ["direta", /pessoa|colega|um medico|direta/]],
  copiar: [["copiarMes",month], ["copiarDia",day]],
  escala: [["editar",/editar|alterar/],["pdfescala",/pdf/],["contagem",/vagas/]],
  relatorios: [["pdfpresenca",presence],["pdfescala",/escala/],["pdfproducao",/pagamento|producao/]],
  medicos: [["cadastro",/adicionar|cadastrar/],["nome",/editar/],["desvincular",/remover/]],
  edicao: [["nome",/nome|cadastro/],["editar",/trocar|substituir|plantao|turno/]],
  estado: [["espera",accepted],["divergencia",/nao mudou/],["historico",approved]],
  propostas: [["aceitar",/aceit/],["estado",/acompanhar/]],
  pendencias: [["aprovar",accepted],["manual",withoutAcceptance]],
  presenca: [["prazo",/encerrou|acabou/],["gps",/fora|raio/]],
};

// O perfil orienta a ajuda. A autorização continua nas telas de destino.
function forArea(id: TopicId, area: SupportChatArea): TopicId {
  if (id === "escala") {
    if (area === "doctor") return "agenda";
    if (area === "coordinator") return "coordenador";
  }
  return id;
}

function suggestionsFor(id: TopicId, area: SupportChatArea) {
  const related = (topics[id] as Topic).related.filter(isTopic);
  return [...new Set(related.map(key => forArea(key, area)))].filter(key =>
    key !== id && (area === "admin" || !topics[key].intent.startsWith("medturn_admin_"))
  );
}

const titles = new Map(Object.entries(topics).map(([id,t]) => [normalize(t.title), id as TopicId]));
const match = (rules: Rule[], text:string) =>
  rules.find(([, ...patterns]) => patterns.every(pattern => pattern.test(text)))?.[0];

export function getSupportReply(rawMessage: string, context?: SupportChatContext): SupportChatResult {
  const text = normalize(rawMessage);
  const area = context?.area ?? "admin";
  const previous = isTopic(context?.activeFlow) ? context.activeFlow : undefined;
  const last = isTopic(context?.collected?.lastTopic) ? context.collected.lastTopic : previous;
  const choice = context?.choice;
  const options = previous ? suggestionsFor(previous, area) : [];
  let id: TopicId;
  let reply: string | undefined;
  if (isTopic(choice) && options.includes(choice)) {
    id = choice;
  } else if (/^(oi|ola|opa|bom dia|boa tarde|boa noite|e ai|ajuda|menu|inicio|nova conversa|voltar ao inicio)[ !]*$/.test(text) || !text) {
    id = "ajuda";
  } else if (/^(obrigad[oa]|valeu|vlw|blz|show|perfeito|entendi|resolvido|deu certo|sim resolveu|beleza)$/.test(text)) {
    id = "ajuda";
    reply = "Que bom! Se precisar de outra orientação, é só perguntar.";
  } else if (/^(resumo|resuma|resume|o que voce entendeu|o que entendeu|me de um resumo)$/.test(text) && last) {
    id = last;
    reply = topics[id].answer;
  } else {
    const matched = match(rules,text);
    const hasCounter = /\b[MTN]\s*\d+\s*\/\s*(?:\d+\b|—)/i.test(rawMessage);
    const direct = hasCounter && (!matched || matched === "escala") ? "contagem" : matched;
    const follow = previous && text.split(" ").length <= 8
      ? match(followUps[previous] ?? [], text) : undefined;
    // Uma pergunta completa sobre outro assunto pode interromper a conversa.
    const general = ["estado", "presenca", "relatorios", "escala", "disponivel",
      "cancelar", "cancelamento", "producao", "copiar"];
    const contextual = !direct || general.includes(direct) ? follow : undefined;
    id = titles.get(text) ?? contextual ?? direct ?? "falha";
    if (!contextual && /^(?:ver |abrir |consultar )?(?:o )?checkin$/.test(text) && area === "admin") {
      id = "controle";
    }
    if (!contextual && area === "doctor" && /^(?:ver )?trocas?$/.test(text)) id = "propostas";
  }
  if (id === "falha" && previous === "falha") id = "humano";
  id = forArea(id, area);
  const topic: Topic = topics[id];
  const handoff = id === "humano";
  let link = topic.href;
  if (area !== "admin" && topic.intent.startsWith("medturn_admin_")) link = undefined;
  if (area === "doctor" && id === "agenda") link = "/medico/calendario";
  if (area === "coordinator" && id === "coordenador") link = "/coordenador/escala";
  return {
    product: "medturn",
    intent: topic.intent,
    matchedTitle: topic.title,
    reply: reply ?? topic.answer,
    activeFlow: id,
    requiresHandoff: handoff,

    collected: { lastTopic: handoff || id === "falha" ? last : id },
    suggestions: suggestionsFor(id, area).map(key => ({ id:key, label:topics[key].title })),
    href: link,
    contact: handoff ? "https://wa.me/" + WHATSAPP_SUPPORT : undefined,
  };
}
