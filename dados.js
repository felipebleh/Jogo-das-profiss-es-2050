/* Base de dados das 15 profissões — Jogo das Profissões 2050 (Eletiva Futurismo) */
window.PROFISSOES_2050 = [
  /* ===================== 10 EM RISCO DE EXTINÇÃO / AUTOMAÇÃO ATÉ 2050 ===================== */
  {
    id: 'caixa-supermercado',
    nome: 'Operador de Caixa de Supermercado',
    setor: 'Varejo',
    imagem: 'imagens/caixa-supermercado.jpg',
    extintaEm2050: true,
    riscoAutomacao: 95,
    resumoHoje: 'Registro de produtos, pesagem e cobrança presencial nas filas de mercado.',
    justificativa: 'Autoatendimento, carrinhos inteligentes e lojas sem caixa eliminam a fila.',
    hojeVs2050: {
      hoje: 'Bipar códigos de barras e receber pagamento no balcão tradicional.',
      futuro: 'Carrinhos com sensores, identificação automática por câmeras e pagamento invisível na saída.'
    },
    curiosidadeMediador: 'Grandes redes no Brasil e no exterior já operam mercados 100% autônomos em condomínios e lojas expressas sem nenhum caixa humano.',
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="8" y="28" width="48" height="24" rx="4" />
      <rect x="14" y="10" width="24" height="14" rx="2.5" />
      <path d="M26 24v4" />
      <path d="M44 20h10v8" />
      <path d="M16 36h14" />
      <path d="M16 43h8" />
      <rect x="36" y="34" width="14" height="12" rx="2" />
      <path d="M40 38v4M43 38v4M46 38v4" />
      <circle cx="20" cy="17" r="2" />
    </svg>`
  },
  {
    id: 'telemarketing-sac',
    nome: 'Operador de Telemarketing / SAC Básico',
    setor: 'Atendimento',
    imagem: 'imagens/telemarketing-sac.jpg',
    extintaEm2050: true,
    riscoAutomacao: 96,
    resumoHoje: 'Atendimento telefônico e por chat para dúvidas, cobranças e solicitações padrão.',
    justificativa: 'IAs de voz natural resolvem dúvidas, cobranças e suporte 24h em segundos.',
    hojeVs2050: {
      hoje: 'Centrais com atendentes seguindo roteiros fixos por telefone e chat.',
      futuro: 'IAs de voz multimodais que entendem tom emocional, resolvem na hora e falam dezenas de idiomas.'
    },
    curiosidadeMediador: 'Relatórios do Fórum Econômico Mundial colocam operadores de telemarketing e atendimento padrão no topo das funções substituídas por IA generativa.',
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M14 34v-4a18 18 0 0 1 36 0v4" />
      <rect x="10" y="30" width="8" height="14" rx="4" />
      <rect x="46" y="30" width="8" height="14" rx="4" />
      <path d="M50 44v4a6 6 0 0 1-6 6H34" />
      <circle cx="31" cy="54" r="3" />
      <path d="M23 30c2-4 6-6 9-6s7 2 9 6" />
      <path d="M25 38h14" />
    </svg>`
  },
  {
    id: 'cobrador-onibus',
    nome: 'Cobrador de Ônibus / Pedágio',
    setor: 'Mobilidade',
    imagem: 'imagens/cobrador-onibus.jpg',
    extintaEm2050: true,
    riscoAutomacao: 98,
    resumoHoje: 'Recebimento de passagens e tarifas em dinheiro em ônibus e cabines de rodovias.',
    justificativa: 'Pix, aproximação, biometria e pedágio free flow extinguem o dinheiro físico.',
    hojeVs2050: {
      hoje: 'Troco em espécie na catraca do ônibus ou em cabines manuais de rodovias.',
      futuro: 'Pórticos com leitura automática de placa/tag e embarque por biometria ou celular.'
    },
    curiosidadeMediador: 'Várias capitais brasileiras já extinguiram quase todas as vagas de cobradores em linhas novas, e rodovias já adotam o pedágio Free Flow sem cabines.',
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="12" y="10" width="40" height="36" rx="6" />
      <path d="M12 28h40" />
      <path d="M12 18h40" />
      <circle cx="20" cy="37" r="2.5" />
      <circle cx="44" cy="37" r="2.5" />
      <path d="M18 46v6M46 46v6" />
      <path d="M26 14h12" />
      <path d="M26 37h12" />
      <path d="M6 26l4-2M58 26l-4-2" />
    </svg>`
  },
  {
    id: 'frentista-posto',
    nome: 'Frentista de Posto de Combustível',
    setor: 'Energia & Pista',
    imagem: 'imagens/frentista-posto.jpg',
    extintaEm2050: true,
    riscoAutomacao: 91,
    resumoHoje: 'Abastecimento manual de veículos com gasolina, etanol ou diesel na pista.',
    justificativa: 'Carros elétricos recarregados em casa e totens autônomos dispensam a pista.',
    hojeVs2050: {
      hoje: 'Frentista abastece o tanque, confere fluidos e passa a maquininha no carro.',
      futuro: 'Eletropostos autônomos, tomadas residenciais e recarga automática por indução ou braço robótico.'
    },
    curiosidadeMediador: 'Compare esta carta com "Especialista em Energias Renováveis": a transição do motor a combustão para a eletrificação muda todo o mercado de trabalho automotivo!',
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="12" y="10" width="26" height="44" rx="4" />
      <rect x="17" y="16" width="16" height="12" rx="2" />
      <path d="M38 22h6a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4h-2" />
      <path d="M48 24v-6l4-4" />
      <path d="M8 54h34" />
      <path d="M25 35l-4 7h5l-2 6" />
    </svg>`
  },
  {
    id: 'caixa-bancario',
    nome: 'Caixa Bancário',
    setor: 'Finanças',
    imagem: 'imagens/caixa-bancario.jpg',
    extintaEm2050: true,
    riscoAutomacao: 94,
    resumoHoje: 'Atendimento presencial em guichê de agência para saques, depósitos e boletos.',
    justificativa: 'Bancos 100% digitais, Pix e fim do papel-moeda tornam guichês obsoletos.',
    hojeVs2050: {
      hoje: 'Agências físicas de bairro com senhas, filas e atendimento no guichê.',
      futuro: 'Operações financeiras via app, biometria, moedas digitais e consultoria apenas remota.'
    },
    curiosidadeMediador: 'Desde a popularização dos bancos digitais e do Pix, milhares de agências bancárias tradicionais foram fechadas ou transformadas em escritórios sem dinheiro.',
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M8 24L32 10l24 14H8z" />
      <path d="M14 24v22M26 24v22M38 24v22M50 24v22" />
      <path d="M8 46h48M6 52h52" />
      <circle cx="32" cy="18" r="2.2" />
    </svg>`
  },
  {
    id: 'motorista-caminhao',
    nome: 'Motorista de Caminhão / Entregas Padrão',
    setor: 'Logística',
    imagem: 'imagens/motorista-caminhao.jpg',
    extintaEm2050: true,
    riscoAutomacao: 86,
    resumoHoje: 'Condução de caminhões em rodovias e entregas urbanas de curta distância.',
    justificativa: 'Caminhões autônomos em rodovias e drones dominam entregas padronizadas.',
    hojeVs2050: {
      hoje: 'Longas jornadas humanas ao volante em estradas e entregas porta a porta.',
      futuro: 'Frotas elétricas autônomas monitoradas remotamente por centrais de tráfego com IA.'
    },
    curiosidadeMediador: 'Trechos de rodovias retas e pátios fechados (como mineração e portos) já utilizam caminhões autônomos sem motorista na cabine.',
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="6" y="18" width="32" height="24" rx="3" />
      <path d="M38 24h11l7 8v10H38V24z" />
      <path d="M42 28h6l4 5h-10v-5z" />
      <circle cx="16" cy="46" r="5" />
      <circle cx="48" cy="46" r="5" />
      <path d="M21 46h22" />
      <path d="M12 12c4-3 10-3 14 0" />
    </svg>`
  },
  {
    id: 'tradutor-simples',
    nome: 'Tradutor de Textos Simples / Transcritor',
    setor: 'Idiomas',
    imagem: 'imagens/tradutor-simples.jpg',
    extintaEm2050: true,
    riscoAutomacao: 92,
    resumoHoje: 'Tradução de manuais, e-mails e documentos rotineiros e transcrição de áudios.',
    justificativa: 'IAs neurais e fones inteligentes traduzem textos e falas em tempo real.',
    hojeVs2050: {
      hoje: 'Tradução palavra por palavra de documentos técnicos e legendagem manual.',
      futuro: 'Fones tradutores simultâneos e IAs multimodais que traduzem texto, áudio e vídeo no ato.'
    },
    curiosidadeMediador: 'A função não some na arte ou diplomacia de alto nível, mas o trabalho comercial padrão de tradução e transcrição já encolheu fortemente com a IA.',
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="8" y="10" width="26" height="22" rx="4" />
      <rect x="30" y="32" width="26" height="22" rx="4" />
      <path d="M14 24l4-10 4 10M15.5 21h5" />
      <path d="M37 39h12M43 37v4c0 4-3 7-7 8M40 43c2 3 5 5 9 6" />
      <path d="M40 16c4 0 8 4 8 8M16 40c0 4 4 8 8 8" />
    </svg>`
  },
  {
    id: 'agente-viagens',
    nome: 'Agente de Viagens Tradicional',
    setor: 'Turismo',
    imagem: 'imagens/agente-viagens.jpg',
    extintaEm2050: true,
    riscoAutomacao: 89,
    resumoHoje: 'Cotação manual de passagens, reserva de hotéis e montagem de pacotes básicos.',
    justificativa: 'Assistentes de IA montam roteiros, comparam tarifas e remarcam voos só por voz.',
    hojeVs2050: {
      hoje: 'Consultar tabelas de companhias aéreas e montar roteiros padrão em agências.',
      futuro: 'Agentes digitais de viagem que negociam tarifas, otimizam escalas e ajustam reservas em tempo real.'
    },
    curiosidadeMediador: 'Hoje a maioria das pessoas já compra passagens e estadias por aplicativos; até 2050, um comando de voz fará todo o roteiro completo da viagem.',
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M54 12L36 26l-16-6-5 4 13 9-8 8-7-1-3 3 9 4 4 9 3-3-1-7 8-8 9 13 4-5-6-16 14-18z" />
      <circle cx="18" cy="18" r="6" stroke-dasharray="2 3" />
    </svg>`
  },
  {
    id: 'linha-montagem',
    nome: 'Operador de Linha de Montagem Repetitiva',
    setor: 'Indústria',
    imagem: 'imagens/linha-montagem.jpg',
    extintaEm2050: true,
    riscoAutomacao: 93,
    resumoHoje: 'Encaixe, embalagem e inspeção manual repetitiva em esteiras industriais.',
    justificativa: 'Robôs articulados com visão computacional operam esteiras 24h sem pausas.',
    hojeVs2050: {
      hoje: 'Movimentos manuais repetitivos ao longo de uma esteira de produção.',
      futuro: 'Braços robóticos autônomos guiados por sensores e poucos engenheiros supervisionando o sistema.'
    },
    curiosidadeMediador: 'Já existem "dark factories" (fábricas no escuro) que funcionam 24 horas sem iluminação humana porque toda a linha de montagem é automatizada.',
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 50h20" />
      <path d="M16 50l6-18 14-12 10 6" />
      <circle cx="22" cy="32" r="3" />
      <circle cx="36" cy="20" r="3" />
      <path d="M44 26l-3 6M46 26l4 6" />
      <rect x="38" y="38" width="16" height="12" rx="2" />
      <path d="M8 54h48" />
    </svg>`
  },
  {
    id: 'atendente-fastfood',
    nome: 'Atendente de Balcão de Fast-Food',
    setor: 'Alimentação',
    imagem: 'imagens/atendente-fastfood.jpg',
    extintaEm2050: true,
    riscoAutomacao: 90,
    resumoHoje: 'Anotação presencial de pedidos de lanches e cobrança no balcão.',
    justificativa: 'Totens digitais, pedidos no app e retirada em armários substituem o balcão.',
    hojeVs2050: {
      hoje: 'Funcionário anota o combo no caixa, cobra e chama a senha no balcão.',
      futuro: 'Pedido direto no app ou totem biométrico e entrega em armários inteligentes aquecidos.'
    },
    curiosidadeMediador: 'Repare na próxima ida ao shopping: em muitas redes de fast-food, as filas nos totens digitais já superam o atendimento no balcão tradicional.',
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M14 26c0-9 8-14 18-14s18 5 18 14H14z" />
      <path d="M12 33h40" />
      <path d="M14 39h36v5a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6v-5z" />
      <circle cx="25" cy="19" r="1" />
      <circle cx="33" cy="17" r="1" />
      <circle cx="39" cy="20" r="1" />
    </svg>`
  },

  /* ===================== 5 RESILIENTES / EM ALTA EM 2050 ===================== */
  {
    id: 'eletricista-encanador',
    nome: 'Eletricista / Encanador (Manutenção)',
    setor: 'Manutenção',
    imagem: 'imagens/eletricista-encanador.jpg',
    extintaEm2050: false,
    riscoAutomacao: 14,
    resumoHoje: 'Diagnóstico e reparo de instalações elétricas e hidráulicas em casas e prédios.',
    justificativa: 'Pegadinha! Reparar fios e canos em locais imprevisíveis exige destreza humana.',
    hojeVs2050: {
      hoje: 'Inspeção presencial, uso de ferramentas e reparo adaptado a cada imóvel.',
      futuro: 'Continua essencial e bem pago — usando óculos de realidade aumentada e sensores para achar falhas.'
    },
    curiosidadeMediador: 'É o famoso Paradoxo de Moravec: para um computador é fácil jogar xadrez ou gerar textos, mas abrir uma parede e improvisar num encanamento antigo é dificílimo para robôs!',
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M22 10l-8 8 6 6 8-8a10 10 0 0 1 12 12L22 46a6 6 0 0 1-8-8l18-18" />
      <path d="M44 12l-6 12h8l-6 14" />
      <circle cx="48" cy="48" r="6" />
      <path d="M48 45v6M45 48h6" />
    </svg>`
  },
  {
    id: 'psicologo-terapeuta',
    nome: 'Psicólogo / Terapeuta',
    setor: 'Saúde Mental',
    imagem: 'imagens/psicologo-terapeuta.jpg',
    extintaEm2050: false,
    riscoAutomacao: 9,
    resumoHoje: 'Escuta clínica, acolhimento emocional e acompanhamento psicoterapêutico.',
    justificativa: 'Empatia genuína, vínculo terapêutico e saúde mental seguem insubstituíveis.',
    hojeVs2050: {
      hoje: 'Sessões presenciais ou online centradas no vínculo humano e escuta clínica.',
      futuro: 'Profissão em forte expansão, com apoio de ferramentas digitais, mas insubstituível no cuidado humano.'
    },
    curiosidadeMediador: 'Chatbots podem dar dicas de respiração, mas pesquisas mostram que o principal fator de melhora em terapia é o vínculo real e humano entre paciente e profissional.',
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M22 52v-8c-6-3-10-9-10-17a18 18 0 0 1 36 0c0 6-2 10-5 14l2 11H22z" />
      <path d="M30 22c-3-4-9-2-9 3 0 5 9 10 9 10s9-5 9-10c0-5-6-7-9-3z" />
    </svg>`
  },
  {
    id: 'enfermeiro-cuidador',
    nome: 'Enfermeiro / Cuidador de Idosos',
    setor: 'Saúde & Cuidado',
    imagem: 'imagens/enfermeiro-cuidador.jpg',
    extintaEm2050: false,
    riscoAutomacao: 11,
    resumoHoje: 'Assistência hospitalar direta, administração de cuidados e apoio a idosos.',
    justificativa: 'Com o envelhecimento populacional, o cuidado físico e humano só vai crescer.',
    hojeVs2050: {
      hoje: 'Acompanhamento físico, monitoramento de sinais vitais e apoio humanizado.',
      futuro: 'Robôs ajudam a levantar peso e organizar remédios, mas o cuidado humano será ainda mais valorizado.'
    },
    curiosidadeMediador: 'Segundo o IBGE e a ONU, até 2050 o número de idosos vai mais que dobrar no Brasil — tornando a economia do cuidado uma das que mais geram empregos.',
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="10" y="16" width="44" height="36" rx="6" />
      <path d="M22 16v-4a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v4" />
      <path d="M32 26v16M24 34h16" />
      <path d="M16 44h6l3-5 4 9 3-4h16" />
    </svg>`
  },
  {
    id: 'professor-mentor',
    nome: 'Professor / Mentor Educacional',
    setor: 'Educação',
    imagem: 'imagens/professor-mentor.jpg',
    extintaEm2050: false,
    riscoAutomacao: 15,
    resumoHoje: 'Mediação pedagógica, desenvolvimento crítico e convivência escolar.',
    justificativa: 'A IA apoia exercícios, mas mentoria, senso crítico e vínculo são humanos.',
    hojeVs2050: {
      hoje: 'Ensino em sala com apoio crescente de recursos digitais e projetos práticos.',
      futuro: 'Menos trabalho burocrático de correção e muito mais mentoria, projetos criativos e vínculo com a turma.'
    },
    curiosidadeMediador: 'Esta eletiva é a prova viva: a IA ajuda a criar ferramentas e pesquisas, mas quem provoca o debate, acolhe a turma e dá sentido ao aprendizado é o professor!',
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M8 22l24-10 24 10-24 10L8 22z" />
      <path d="M18 27v14c0 5 6 9 14 9s14-4 14-9V27" />
      <path d="M52 24v16" />
      <circle cx="52" cy="43" r="2.5" />
    </svg>`
  },
  {
    id: 'energias-renovaveis',
    nome: 'Especialista em Energias Renováveis',
    setor: 'Sustentabilidade',
    imagem: 'imagens/energias-renovaveis.jpg',
    extintaEm2050: false,
    riscoAutomacao: 12,
    resumoHoje: 'Projetos de energia solar, eólica, hidrogênio verde e eficiência climática.',
    justificativa: 'A transição climática tornará energia solar, eólica e verde carreiras em alta.',
    hojeVs2050: {
      hoje: 'Instalação e planejamento de parques solares, eólicos e redes inteligentes.',
      futuro: 'Demanda massiva por engenheiros e técnicos de energia limpa, armazenamento e cidades sustentáveis.'
    },
    curiosidadeMediador: 'De acordo com o Fórum Econômico Mundial, especialistas em sustentabilidade e engenheiros de energia renovável estão entre as profissões que mais crescerão nas próximas décadas.',
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="32" cy="24" r="4" />
      <path d="M32 20V8c3 2 4 6 2 10" />
      <path d="M35.5 26l10 6c-3 2-7 1-9-2" />
      <path d="M28.5 26l-10 6c0-4 3-7 7-6" />
      <path d="M32 28v24M22 52h20" />
      <path d="M12 18a6 6 0 0 1 6-6" />
    </svg>`
  }
];
