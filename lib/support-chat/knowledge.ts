export type SupportProduct = "medturn";

export type SupportIntent =
  | "triage"
  | "medturn_access"
  | "medturn_password"
  | "medturn_team"
  | "medturn_schedule"
  | "medturn_shift_swap"
  | "medturn_availability"
  | "medturn_notifications"
  | "medturn_financial"
  | "medturn_permissions"
  | "medturn_doctor_home"
  | "medturn_doctor_calendar"
  | "medturn_doctor_checkin"
  | "medturn_profile"
  | "medturn_public_access_request"
  | "medturn_admin_panel"
  | "medturn_admin_schedule"
  | "medturn_admin_edit_schedule"
  | "medturn_admin_scale_pdf"
  | "medturn_admin_daily_message"
  | "medturn_admin_send_notice"
  | "medturn_admin_checkin"
  | "medturn_admin_payment_report"
  | "medturn_admin_holidays"
  | "medturn_admin_swap_history"
  | "medturn_admin_swap_detail"
  | "medturn_admin_doctors"
  | "medturn_admin_conflicts"
  | "medturn_admin_pending"
  | "medturn_admin_multihospital"
  | "medturn_admin_switch_hospital"
  | "medturn_coordinator_schedule"
  | "human_support"
  | "fallback";

export const WHATSAPP_SUPPORT = "5571992288755";

// Respostas curtas derivadas do Manual Geral. Os temas mantêm os IDs do painel.
// Cada chave identifica uma ação específica e também serve aos botões do chat.
export type Topic = {
  intent: SupportIntent;
  title: string;
  answer: string;
  related: string[];
  href?: string;
};

export const topics = {
  entrada: {
    intent: "medturn_access", title: "Entrar na conta", href: "/login",
    related: ["senha","equipe","acesso"],
    answer: "Entre com o e-mail cadastrado pelo hospital e a senha da conta. Se a entrada falhar, confira o endereço e tente recuperar a senha. Se entrou, mas a unidade sumiu, peça que confiram seu vínculo.",
  },
  acesso: {
    intent: "medturn_public_access_request", title: "Solicitar acesso", href: "/solicitar-acesso",
    related: ["implantar","equipe"],
    answer: "Na página pública, escolha Solicitar acesso. Preencha nome, e-mail e hospital, abra a mensagem e envie pelo seu aplicativo de e-mail. A administração precisa liberar seu vínculo.",
  },
  implantar: {
    intent: "medturn_public_access_request", title: "Implantar o MedTurn", href: "/solicitar-implantacao",
    related: ["acesso","humano"],
    answer: "Para cadastrar uma nova instituição, abra Solicitar implantação, preencha o formulário e envie o e-mail preparado. Se o hospital já usa o MedTurn, peça acesso à equipe existente.",
  },
  senha: {
    intent: "medturn_password", title: "Recuperar senha", href: "/auth/forgot",
    related: ["entrada","perfil","humano"],
    answer: "Escolha Esqueci minha senha no site. Informe o e-mail cadastrado e use o link recebido. Confira o spam. Se o link expirou, peça outro. Nunca compartilhe a senha ou o link de recuperação.",
  },
  perfil: {
    intent: "medturn_profile", title: "Perfil e senha", href: "/perfil",
    related: ["senha","nome","instalar"],
    answer: "Abra Perfil → Trocar senha. Digite a nova senha com pelo menos seis caracteres, confirme e salve. A senha vale para toda a conta. Para corrigir nome, e-mail ou seu papel no hospital, fale com a administração da unidade. Para encerrar a sessão, use Sair. Não envie sua senha pelo chat.",
  },
  equipe: {
    intent: "medturn_team", title: "Hospital ou equipe ausente",
    related: ["unidade","permissoes","acesso"],
    answer: "Confira a conta, o hospital e a data. Retire os filtros e atualize. Se a unidade continuar ausente, peça que a administração confira seu vínculo pelo e-mail cadastrado. Se a equipe estiver vazia, confira a escala do dia.",
  },
  permissoes: {
    intent: "medturn_permissions", title: "Perfis e permissões",
    related: ["coordenador","cargo","equipe"],
    answer: "Cada hospital define seu perfil. Médico consulta e negocia plantões. Coordenador consulta a equipe do dia. Administrador edita a escala e decide trocas pelo site. Se faltar uma ação, confira o perfil naquela unidade e a situação do pedido.",
  },
  inicio: {
    intent: "medturn_doctor_home", title: "Início do médico",
    related: ["agenda","disponivel","propostas"],
    answer: "No site, confira o próximo plantão e os atalhos para calendário, disponibilidade, propostas, perfil e presença. No iPhone, use as abas Escala, Dispon., Propostas, Avisos e Perfil.",
  },
  agenda: {
    intent: "medturn_schedule", title: "Meus plantões",
    related: ["calendario","equipe","passar"],
    answer: "Selecione o mês e o dia na Escala do iPhone ou no calendário do site. Confira o hospital. Meus Plantões mostra seus turnos e Todos mostra a equipe. Se um plantão sumiu depois de uma troca, atualize e confirme o titular com a coordenação.",
  },
  calendario: {
    intent: "medturn_doctor_calendar", title: "Calendário e turnos",
    related: ["agenda","propostas"],
    answer: "Abra o dia e confira a equipe e as oportunidades. No iPhone, a manhã vai das 7h às 13h, a tarde das 13h às 19h e a noite das 19h às 7h do dia seguinte. Procure o noturno pela data de início.",
  },
  disponivel: {
    intent: "medturn_availability", title: "Anunciar disponibilidade",
    related: ["retirar","colegas","antigas"],
    answer: "Para trabalhar em mais turnos, abra Disponibilidade no site ou Escala no iPhone. Selecione hospital, dia e período e confirme o anúncio. Confira em Dispon. → Meus anúncios. Você só assume o turno quando entrar na escala.",
  },
  retirar: {
    intent: "medturn_availability", title: "Retirar disponibilidade",
    related: ["disponivel","cancelar"],
    answer: "Selecione outra vez o período anunciado e confirme a retirada. No iPhone, também pode deslizar seu anúncio em Dispon. → Meus anúncios para excluir. Se já está escalado, retirar a disponibilidade não libera o plantão.",
  },
  colegas: {
    intent: "medturn_availability", title: "Colegas disponíveis",
    related: ["direta","disponivel","antigas"],
    answer: "Abra Dispon. → Plantonistas disponíveis no iPhone ou Disponibilidade no site. Compare hospital, dia e turno com seu plantão. No site, consulte Dia, 7 dias ou 30 dias. No iPhone, se só houver uma opção, tocar em Oferecer pode enviá-la imediatamente. O colega precisa aceitar e a administração aprovar.",
  },
  antigas: {
    intent: "medturn_availability", title: "Anúncios antigos ou ausentes",
    related: ["retirar","historico"],
    answer: "Mantenha Apenas futuros ligado no iPhone. Com o filtro desligado podem reaparecer anúncios antigos. Evite oferecer turnos passados. Uma disponibilidade de hoje pode durar até o fim do dia. Após um aceite, anúncios no mesmo horário em outros hospitais podem desaparecer.",
  },
  passar: {
    intent: "medturn_shift_swap", title: "Passar um plantão",
    related: ["aberta","direta","colegas"],
    answer: "Abra seu turno e escolha Passar no site ou Passar plantão no iPhone. Quer anunciar para todos ou oferecer a uma pessoa? Até a aprovação, o titular continua responsável.",
  },
  aberta: {
    intent: "medturn_shift_swap", title: "Anunciar para todos",
    related: ["remover","aceitar","manual"],
    answer: "No seu plantão, escolha Passar → Anunciar para todos. Acompanhe nas propostas enviadas. Um colega pode aceitar ou a administração pode indicar um substituto. Confira a escala após a decisão.",
  },
  direta: {
    intent: "medturn_shift_swap", title: "Oferecer a uma pessoa",
    related: ["aceitar","espera","remover"],
    answer: "No seu turno, escolha Passar plantão → Oferecer para uma pessoa. Confira o destinatário e envie. Mesmo se ele anunciou disponibilidade, precisa aceitar. A coordenação ainda precisa confirmar.",
  },
  propostas: {
    intent: "medturn_shift_swap", title: "Propostas",
    related: ["aceitar","passar","sumiu"],
    answer: "No iPhone, abra Propostas → Disponíveis para ver ofertas e Minhas trocas para acompanhar seus anúncios. No site, consulte Propostas ou a data no calendário. Quer aceitar uma oferta ou acompanhar uma troca?",
  },
  erroAceite: {
    intent: "medturn_shift_swap", title: "Não consigo aceitar",
    related: ["sumiu","espera","humano"],
    answer: "Atualize Propostas e confira se a oferta ainda está disponível para você. Se já aparece Aguardando coordenação, o aceite foi registrado. Se a oferta sumiu, confirme com a administração se outro médico aceitou ou se o pedido foi encerrado. Se continuar visível com erro, informe a tela e o turno ao suporte.",
  },
  aceitar: {
    intent: "medturn_shift_swap", title: "Aceitar uma oferta",
    related: ["espera","sumiu"],
    answer: "Confira hospital, data e horário em Propostas ou na escala. Toque em Aceitar oferta ou Aceitar plantão e confirme quando solicitado. Aguarde a administração e confira se seu nome entrou na escala.",
  },
  estado: {
    intent: "medturn_shift_swap", title: "Situação de uma troca",
    related: ["espera","historico","divergencia"],
    answer: "Aberta aguarda interessado. Direcionada aguarda o destinatário. Em processo indica aceite à espera de decisão. Aprovada passa o turno ao substituto. Rejeitada ou cancelada mantém o titular. Confira a escala atualizada.",
  },
  cancelar: {
    intent: "medturn_shift_swap", title: "Cancelar uma troca",
    related: ["remover","desistir","aprovada","estado"],
    answer: "Em que situação está a troca? Antes do aceite, o autor pode remover o anúncio. Depois, é preciso falar com a administração.",
  },
  remover: {
    intent: "medturn_shift_swap", title: "Ainda ninguém aceitou",
    related: ["desistir","liberar"],
    answer: "Se você anunciou e ainda não houve aceite, use Cancelar anúncio no calendário ou Remover anúncio nas propostas enviadas. Confira se saiu da lista. O turno continua com você.",
  },
  desistir: {
    intent: "medturn_shift_swap", title: "Já houve aceite",
    related: ["rejeitar","historico"],
    answer: "Após o aceite, nenhum dos dois médicos pode cancelar diretamente. Avise a administração e peça que avalie a rejeição enquanto estiver pendente. Até a aprovação, o titular permanece escalado.",
  },
  aprovada: {
    intent: "medturn_shift_swap", title: "Já foi aprovada",
    related: ["historico","divergencia"],
    answer: "Uma troca aprovada não pode ser retirada como anúncio. Confira o titular na escala e peça à administração para avaliar o ajuste. Informe o número do pedido, a unidade e o turno.",
  },
  sumiu: {
    intent: "medturn_shift_swap", title: "Proposta desapareceu",
    related: ["historico","estado"],
    answer: "Confira o mês e os filtros. Ofertas de hoje podem sair da lista do site antes do iPhone. Pedidos vencidos sem aceite podem ser cancelados automaticamente. Se houve aceite, confira a decisão com a administração.",
  },
  cobertura: {
    intent: "medturn_shift_swap", title: "Como funciona a cobertura",
    related: ["passar","aceitar","espera"],
    answer: "Cada pedido transfere um plantão. Se Ana oferece a Bruno e ele aceita, Ana continua escalada até a confirmação. Se a administração aprovar, confira Bruno na escala. Para permutar dois turnos, confira cada data com a administração.",
  },
  espera: {
    intent: "medturn_shift_swap", title: "Aguardando coordenação",
    related: ["aprovar","desistir","divergencia"],
    answer: "O aceite registra interesse. Enquanto aguarda confirmação, o titular continua escalado. A administração deve revisar o pedido na Central de pendências. Se já houve aprovação, confira a escala atualizada.",
  },
  cancelamento: {
    intent: "triage", title: "O que deseja cancelar?",
    related: ["retirar","cancelar","aprovada"],
    answer: "Você quer retirar sua disponibilidade, cancelar uma troca ou rever um plantão já aprovado?",
  },
  presenca: {
    intent: "medturn_doctor_checkin", title: "Fazer check-in",
    related: ["gps","prazo","controle"],
    answer: "No dia do turno, abra Escala no iPhone ou Confirmar Presença no site. Confira o hospital e registre a presença do início até duas horas depois. O hospital precisa habilitar o recurso. Se o botão sumiu, confira se seu nome está escalado.",
  },
  gps: {
    intent: "medturn_doctor_checkin", title: "Problema com GPS",
    related: ["prazo","configuracao","humano"],
    answer: "No hospital, confira a permissão de localização do app ou navegador e tente novamente com sinal melhor. Se aparecer fora da área, avise a administração antes do fim da janela. Informe unidade, turno e erro para revisão do raio e da presença.",
  },
  prazo: {
    intent: "medturn_doctor_checkin", title: "Janela encerrada",
    related: ["registro","presenca"],
    answer: "O check-in fica disponível do início até duas horas depois. Para o turno das 7h, o prazo termina às 9h. Se passou, peça à administração para verificar a presença e avaliar a confirmação manual.",
  },
  avisos: {
    intent: "medturn_notifications", title: "Ativar notificações", href: "/perfil",
    related: ["caixa","instalar","enviar"],
    answer: "No site, confira as notificações no início ou em Perfil. Autorize também no aparelho ou navegador. No iPhone, confira o modo Foco e a aba Avisos. Para uma troca urgente, consulte Propostas ou a Central de pendências.",
  },
  caixa: {
    intent: "medturn_notifications", title: "Ler avisos",
    related: ["avisos","enviar"],
    answer: "No iPhone, abra Avisos. O contador mostra os não lidos. Use Ler todas ou exclua itens individualmente ou em lote. Excluir um aviso mantém a escala e a proposta.",
  },
  instalar: {
    intent: "medturn_profile", title: "Instalar no celular",
    related: ["avisos","perfil"],
    answer: "No Safari do iPhone, abra o site, toque em Compartilhar e escolha Adicionar à Tela de Início. Em outros navegadores compatíveis, use Instalar agora ou Instalar app. Confira as notificações pelo atalho instalado.",
  },
  coordenador: {
    intent: "medturn_coordinator_schedule", title: "Consulta do coordenador",
    related: ["permissoes","unidade"],
    answer: "Selecione o hospital com perfil Coordenador. Navegue por Ontem, Hoje, Amanhã ou escolha a data. A tela mostra equipe e chefia por período, exceto etiquetas FERI. Edições e decisões dependem do administrador.",
  },
  painel: {
    intent: "medturn_admin_panel", title: "Painel administrativo", href: "/dashboard",
    related: ["pendencias","escala","medicos","relatorios"],
    answer: "Confira o hospital ativo e revise os pedidos de hoje na Central de pendências. Veja conflitos e outras unidades antes de divulgar a escala. O que deseja consultar?",
  },
  unidade: {
    intent: "medturn_admin_switch_hospital", title: "Trocar hospital", href: "/selecionar-hospital",
    related: ["equipe","outras"],
    answer: "Clique em Trocar hospital e escolha a unidade. Confira o cabeçalho antes de editar ou enviar avisos. Se faltar uma unidade, peça a revisão do vínculo.",
  },
  outras: {
    intent: "medturn_admin_multihospital", title: "Outras unidades", href: "/dashboard",
    related: ["unidade","pendencias"],
    answer: "Em Multihospital, abra Pendências em outros hospitais. Ali aparecem aceites aguardando decisão em outras unidades administradas. Para ver anúncios sem aceite, consulte a central da própria unidade.",
  },
  medicos: {
    intent: "medturn_admin_doctors", title: "Gerenciar médicos", href: "/medicos",
    related: ["cadastro","cargo","vincular","importar"],
    answer: "Em Gerenciar médicos, confira a unidade e o e-mail da pessoa. Você pode cadastrar, editar nome, alterar perfil ou gerenciar vínculos. Qual ação deseja?",
  },
  cadastro: {
    intent: "medturn_admin_doctors", title: "Cadastrar médico", href: "/medicos",
    related: ["vincular","cargo"],
    answer: "Em Gerenciar médicos, adicione o profissional com o e-mail que ele já usa e confira o vínculo. Para conta nova, oriente a troca da senha provisória. Se já tem conta, ele usa a própria senha.",
  },
  nome: {
    intent: "medturn_admin_doctors", title: "Corrigir nome", href: "/medicos",
    related: ["cargo","editar"],
    answer: "Em Gerenciar médicos, localize o profissional pelo e-mail e use Editar. Confira a grafia antes de salvar. A alteração de nome pode aparecer nos demais hospitais da conta.",
  },
  cargo: {
    intent: "medturn_admin_doctors", title: "Alterar perfil", href: "/medicos",
    related: ["permissoes","vincular"],
    answer: "Em Gerenciar médicos, confirme o hospital e a pessoa, selecione o perfil autorizado e confira o resultado. Médico, Coordenador e Administrador têm acessos diferentes.",
  },
  desvincular: {
    intent: "medturn_admin_doctors", title: "Remover vínculo", href: "/medicos",
    related: ["editar","cargo"],
    answer: "Antes de remover o vínculo, confira plantões futuros e trocas pendentes. Em Gerenciar médicos, confirme a pessoa e o hospital. Revise a equipe e a escala depois.",
  },
  vincular: {
    intent: "medturn_admin_doctors", title: "Vincular a outro hospital", href: "/medicos",
    related: ["importar","cadastro"],
    answer: "Em Gerenciar médicos no hospital de origem, localize o profissional, escolha vincular a outro hospital e selecione o destino. Confira o cadastro no destino. Para uma pessoa, evite Importar tudo.",
  },
  importar: {
    intent: "medturn_admin_doctors", title: "Importar equipe", href: "/medicos",
    related: ["vincular","cargo"],
    answer: "Atenção, Importar tudo inclui médicos, coordenadores e administradores e pode alterar vínculos existentes. Abra Gerenciar médicos no destino, selecione a origem e revise os dois hospitais antes de confirmar. Confira totais e perfis depois.",
  },
  escala: {
    intent: "medturn_admin_schedule", title: "Escala mensal", href: "/escala",
    related: ["editar","copiar","pdfescala","contagem"],
    answer: "Abra Escala mensal e confira hospital, mês e ano. Escolha uma data para consultar a equipe por turno. Você quer editar, copiar, baixar o PDF ou entender as contagens?",
  },
  contagem: {
    intent: "medturn_admin_schedule", title: "Contagens de vagas", href: "/escala",
    related: ["editar"],
    answer: "M, T e N indicam manhã, tarde e noite. T 2/6 significa que há dois registros à tarde para uma capacidade de seis vagas. A capacidade varia por unidade e vale separadamente para cada período. 0/0 indica um período sem vagas. Um traço no lugar do limite indica que a referência está indisponível. Se o primeiro número for maior que o segundo, confira a escala com a administração.",
  },
  editar: {
    intent: "medturn_admin_edit_schedule", title: "Editar o dia", href: "/escala",
    related: ["chefia","liberar","copiarDia"],
    answer: "Em Escala mensal, abra Editar / Adicionar na data. Use + Adicionar vaga ou altere a linha do profissional no período. Revise os demais turnos e clique em Salvar alterações. Limpar dia afeta o dia inteiro.",
  },
  edicao: {
    intent: "medturn_admin_edit_schedule", title: "Médico na escala", href: "/escala",
    related: ["editar","nome"],
    answer: "Para substituir alguém no turno, use Editar / Adicionar na data da escala. Para corrigir a grafia do nome em toda a conta, use Gerenciar médicos. Qual alteração deseja?",
  },
  chefia: {
    intent: "medturn_admin_edit_schedule", title: "Chefia e etiquetas", href: "/escala",
    related: ["editar","producao"],
    answer: "No editor diário, marque CH para chefia ou use o ícone de etiqueta para até quatro caracteres. Salve e confira. FERI fica fora da consulta diária do coordenador e do PDF de check-ins. Confira a produção separadamente.",
  },
  copiar: {
    intent: "medturn_admin_schedule", title: "Copiar escala", href: "/escala",
    related: ["copiarDia","copiarMes"],
    answer: "A cópia substitui a escala do destino. Guarde uma referência, confira pendências e revise as datas antes de confirmar. Quer copiar um dia ou o mês inteiro?",
  },
  copiarDia: {
    intent: "medturn_admin_schedule", title: "Copiar um dia", href: "/escala",
    related: ["liberar","copiarMes"],
    answer: "A cópia substitui a escala do dia de destino. No editor do dia de origem, confira nomes, chefias e etiquetas. Escolha Copiar para, revise a data e confirme. Confira o destino depois.",
  },
  copiarMes: {
    intent: "medturn_admin_schedule", title: "Copiar o mês", href: "/escala",
    related: ["copiarDia","feriados","conflitos"],
    answer: "A cópia mensal substitui a escala de destino. Guarde uma referência e revise as pendências antes. Em Copiar escala mensal, escolha o mês e o ano. A cópia segue o número do dia, ignora datas inexistentes e mantém chefias. Refaça etiquetas e confira fins de semana e feriados. Se falhar, verifique o destino antes de repetir.",
  },
  pdfescala: {
    intent: "medturn_admin_scale_pdf", title: "PDF da escala", href: "/escala",
    related: ["pdfpresenca","pdfproducao"],
    answer: "Em Escala mensal, salve as edições e confira hospital e mês. Use Baixar PDF. Se o arquivo não aparecer, verifique downloads e permissões do navegador. Gere outra cópia após alterações.",
  },
  conflitos: {
    intent: "medturn_admin_conflicts", title: "Ver conflitos", href: "/conflitos",
    related: ["editar","aprovar"],
    answer: "Em Ver conflitos, confira o mês. O painel destaca o próximo mês. Compare as unidades, a data e o período do profissional. Combine a correção e confira as duas escalas. A busca cobre os hospitais visíveis.",
  },
  pendencias: {
    intent: "medturn_admin_pending", title: "Central de pendências", href: "/dashboard",
    related: ["aprovar","manual","rejeitar","historico"],
    answer: "Clique em Atualizar na Central de pendências. Confira data e turno e abra Ver detalhes. Priorize os aceites de hoje. Para ver decisões já encerradas, use Histórico de trocas.",
  },
  aprovar: {
    intent: "medturn_admin_swap_detail", title: "Aprovar uma troca", href: "/dashboard",
    related: ["manual","rejeitar","invalida"],
    answer: "Na Central de pendências, abra Ver detalhes. Confira data, titular, aceite e substituto. Oferta direcionada exige aceite. Revise alertas de conflito e o nome selecionado antes de Confirmar troca e atualizar escala. Confira a escala e o histórico.",
  },
  manual: {
    intent: "medturn_admin_swap_detail", title: "Selecionar substituto", href: "/dashboard",
    related: ["invalida","conflitos"],
    answer: "Em um pedido aberto sem candidato, abra Ver detalhes e selecione outro médico da unidade. Atualize se a tela ficou aberta e confira se surgiu um aceite. Revise o nome antes de aprovar e confira a escala depois.",
  },
  rejeitar: {
    intent: "medturn_admin_swap_detail", title: "Rejeitar pedido", href: "/dashboard",
    related: ["historico","cancelar"],
    answer: "Se o pedido continua pendente, o administrador pode abrir Ver detalhes na Central de pendências e escolher Rejeitar. Essa decisão mantém o titular. Confira a escala e o histórico.",
  },
  invalida: {
    intent: "medturn_admin_swap_detail", title: "Transição inválida", href: "/dashboard",
    related: ["manual","historico","humano"],
    answer: "Atualize o pedido. Confira se ainda está pendente, se o escolhido é diferente do solicitante e tem perfil médico nesse hospital. Na oferta direcionada, confira também o aceite. Se persistir, informe o número ao suporte.",
  },
  liberar: {
    intent: "medturn_admin_edit_schedule", title: "Edição bloqueada", href: "/escala",
    related: ["rejeitar","aprovar"],
    answer: "No editor diário, confira se há troca ativa. Sem aceite, use Cancelar anúncio quando disponível. O plantão fica na escala. Se já houve aceite, decida o pedido na central. Reabra a data antes de editar.",
  },
  historico: {
    intent: "medturn_admin_swap_history", title: "Histórico de trocas", href: "/dashboard/trocas-log",
    related: ["divergencia","estado"],
    answer: "Abra Histórico de trocas. Filtre pelo mês do plantão e pesquise pelo número ou nome. Confira Processado por e Processado em. Esses campos podem faltar em pedidos antigos ou cancelados pelo médico. Dono atual pode refletir outra troca posterior.",
  },
  divergencia: {
    intent: "medturn_admin_swap_history", title: "Escala não mudou", href: "/dashboard/trocas-log",
    related: ["historico","humano"],
    answer: "Confira se houve aprovação ou apenas aceite. Reabra a escala e o Histórico de trocas e compare data, turno e número do pedido. Se a aprovação não aparece na escala, evite repetir a ação. Confirme a cobertura com a coordenação e informe o número ao suporte.",
  },
  mensagem: {
    intent: "medturn_admin_daily_message", title: "Mensagem do plantão", href: "/dashboard",
    related: ["enviar","escala"],
    answer: "Abra Mensagem do plantão. Confira a data, inicialmente amanhã. Gere o texto, revise turnos e chefias e clique em Copiar mensagem. Cole e envie no grupo correto. Editar o texto mantém a escala original.",
  },
  enviar: {
    intent: "medturn_admin_send_notice", title: "Enviar aviso", href: "/dashboard",
    related: ["mensagem","avisos"],
    answer: "Em Enviar aviso, confira o hospital e escolha uma pessoa ou todos. Revise destinatários, título e mensagem. O envio considera médicos e administradores elegíveis. Para avisos urgentes, confirme diretamente com a equipe.",
  },
  controle: {
    intent: "medturn_admin_checkin", title: "Acompanhar presença", href: "/checkin",
    related: ["configuracao","registro","pdfpresenca"],
    answer: "Em Check-in, escolha a data e atualize. Confira por turno quem registrou presença, horário e método. Pendente ainda está no prazo. Ausente indica prazo encerrado sem registro. Confirme com a equipe antes de concluir que houve falta.",
  },
  configuracao: {
    intent: "medturn_admin_checkin", title: "Configurar check-in", href: "/checkin",
    related: ["controle","gps"],
    answer: "Em Check-in → Painel de GPS, confira o hospital e ative Botão no App. Se usar localização, revise latitude, longitude e raio em metros. Clique em Aplicar e confira os valores.",
  },
  registro: {
    intent: "medturn_admin_checkin", title: "Confirmar manualmente", href: "/checkin",
    related: ["controle","pdfpresenca"],
    answer: "Depois de verificar a presença com a equipe, abra Check-in, escolha a data, localize o profissional no turno correto e use Confirmar Manual. Atualize e confira horário e método.",
  },
  pdfpresenca: {
    intent: "medturn_admin_checkin", title: "PDF de presença", href: "/checkin",
    related: ["controle","pdfescala"],
    answer: "Abra Check-in → Check-ins do mês, selecione mês e ano e gere o PDF. Confira a pasta de downloads e a permissão do navegador se falhar. A etiqueta FERI fica fora desse documento.",
  },
  relatorios: {
    intent: "medturn_financial", title: "Relatórios e PDFs",
    related: ["pdfescala","pdfpresenca","pdfproducao"],
    answer: "Qual documento você precisa? O PDF da escala mostra os escalados, o de check-ins mostra os registros de presença e o de pagamento detalha a produção por médico.",
  },
  producao: {
    intent: "medturn_admin_payment_report", title: "Relatório de pagamento", href: "/relatorio",
    related: ["calculo","feriados","pdfproducao"],
    answer: "Abra Relatório de pagamento. Selecione mês e ano e clique em Atualizar. Compare a linha do médico com a escala e os feriados ativos. Para ver os dias e turnos, use Gerar PDF. Valores em reais dependem da instituição.",
  },
  calculo: {
    intent: "medturn_admin_payment_report", title: "Cálculo de turnos", href: "/relatorio",
    related: ["feriados","producao"],
    answer: "Na base de 12 horas, manhã e tarde valem 0,5 unidade cada e noite vale 1. Duas manhãs e uma noite somam 2. A chefia já está incluída. A classificação prioriza feriado, depois fim de semana e dia útil.",
  },
  pdfproducao: {
    intent: "medturn_admin_payment_report", title: "PDF de produção", href: "/relatorio",
    related: ["calculo","feriados"],
    answer: "Em Relatório de pagamento, confirme a unidade, mês e ano. Clique em Atualizar e depois Gerar PDF. Confira os dias e períodos por profissional. Se falhar, confira downloads e permissões.",
  },
  feriados: {
    intent: "medturn_admin_holidays", title: "Feriados", href: "/relatorio",
    related: ["calculo","producao"],
    answer: "Em Relatório de pagamento → Feriados do hospital, confira o ano. Importe os nacionais ou adicione uma data local com descrição e Ativo marcado. Confira duplicidades. Você pode desativar datas e excluir as manuais. Atualize a produção.",
  },
  humano: {
    intent: "human_support", title: "Falar com suporte",
    related: [],
    answer: "Use o WhatsApp do suporte MedTurn. Informe a tela, o hospital, a data, o turno e a mensagem de erro. Oculte dados de terceiros e nunca envie senha, código de acesso ou dados de pacientes. Para cobertura urgente, fale diretamente com a coordenação.",
  },
  ajuda: {
    intent: "triage", title: "Assuntos",
    related: ["escala","cancelar","presenca","humano"],
    answer: "Qual tarefa você quer resolver? Pode indicar a tela e o que aconteceu. Evite enviar senhas ou dados de pacientes.",
  },
  falha: {
    intent: "fallback", title: "Mais ajuda",
    related: ["humano","painel"],
    answer: "Não consegui identificar o assunto. Diga qual tela abriu, se usa o site ou iPhone e o que tentou fazer. Se preferir, fale com o suporte.",
  },
} satisfies Record<string, Topic>;

export type TopicId = keyof typeof topics;

export function isTopic(value: unknown): value is TopicId {
  return typeof value === "string" && Object.prototype.hasOwnProperty.call(topics, value);
}
