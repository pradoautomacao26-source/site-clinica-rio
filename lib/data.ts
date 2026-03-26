// ─── Types ────────────────────────────────────────────────────

export type FunnelStage = 'Novo' | 'Lead' | 'Pré-agendamento' | 'Agendado' | 'Paciente'
export type ConversationPhase =
  | 'Boas-vindas'
  | 'Explicação do procedimento'
  | 'Discussão de valores'
  | 'Encaminhado — agendamento'
  | 'Encaminhado — dúvida'
export type Diagnosis =
  | 'Sem resposta'
  | 'Dúvida sobre investimento'
  | 'Aguardando retorno'
  | 'Em atendimento humano'
  | 'Em andamento'
export type SuggestedAction =
  | 'Retomar contato'
  | 'Enviar prova social'
  | 'Sugerir agendamento'
  | 'Acompanhar atendimento'
  | 'Revisar conversa'
  | 'Aguardar resposta'
export type InterestLevel = 'Baixo interesse' | 'Interesse moderado' | 'Alto interesse'
export type LeadSource = 'WhatsApp' | 'Instagram' | 'Site'

export interface Lead {
  id: number
  name: string
  phone: string
  source: LeadSource
  funnelStage: FunnelStage
  conversationPhase: ConversationPhase
  procedure: string
  diagnosis: Diagnosis
  suggestedAction: SuggestedAction
  interestLevel: InterestLevel
  lastInteraction: string
  initials: string
  avatarGradient: string
  state: string
}

// ─── DDD → State mapping ────────────────────────────────────

export function dddToState(phone: string): string {
  const match = phone.replace(/\D/g, '').match(/^(\d{2})/)
  if (!match) return '—'
  const ddd = match[1]
  const map: Record<string, string> = {
    '11': 'SP', '12': 'SP', '13': 'SP', '14': 'SP', '15': 'SP',
    '16': 'SP', '17': 'SP', '18': 'SP', '19': 'SP',
    '21': 'RJ', '22': 'RJ', '24': 'RJ',
    '27': 'ES', '28': 'ES',
    '31': 'MG', '32': 'MG', '33': 'MG', '34': 'MG',
    '35': 'MG', '37': 'MG', '38': 'MG',
    '41': 'PR', '42': 'PR', '43': 'PR', '44': 'PR', '45': 'PR', '46': 'PR',
    '47': 'SC', '48': 'SC', '49': 'SC',
    '51': 'RS', '53': 'RS', '54': 'RS', '55': 'RS',
    '61': 'DF',
    '62': 'GO', '64': 'GO',
    '63': 'TO',
    '65': 'MT', '66': 'MT',
    '67': 'MS',
    '68': 'AC',
    '69': 'RO',
    '71': 'BA', '73': 'BA', '74': 'BA', '75': 'BA', '77': 'BA',
    '79': 'SE',
    '81': 'PE', '87': 'PE',
    '82': 'AL',
    '83': 'PB',
    '84': 'RN',
    '85': 'CE', '88': 'CE',
    '86': 'PI', '89': 'PI',
    '91': 'PA', '93': 'PA', '94': 'PA',
    '92': 'AM', '97': 'AM',
    '95': 'RR',
    '96': 'AP',
    '98': 'MA', '99': 'MA',
  }
  return map[ddd] ?? '—'
}

// ─── Leads ────────────────────────────────────────────────────

export const leads: Lead[] = [
  {
    id: 1,
    name: 'Ana Ferreira',
    phone: '(11) 99123-4567',
    source: 'WhatsApp',
    funnelStage: 'Novo',
    conversationPhase: 'Boas-vindas',
    procedure: 'Harmonização Facial',
    diagnosis: 'Em andamento',
    suggestedAction: 'Aguardar resposta',
    interestLevel: 'Interesse moderado',
    lastInteraction: '2 min atrás',
    initials: 'AF',
    avatarGradient: 'from-brand-base to-brand-dark',
    state: dddToState('(11) 99123-4567'),
  },
  {
    id: 2,
    name: 'Rafael Costa',
    phone: '(21) 98234-5678',
    source: 'Instagram',
    funnelStage: 'Lead',
    conversationPhase: 'Explicação do procedimento',
    procedure: 'Botox',
    diagnosis: 'Aguardando retorno',
    suggestedAction: 'Enviar prova social',
    interestLevel: 'Alto interesse',
    lastInteraction: '34 min atrás',
    initials: 'RC',
    avatarGradient: 'from-purple-400 to-purple-700',
    state: dddToState('(21) 98234-5678'),
  },
  {
    id: 3,
    name: 'Carla Mendes',
    phone: '(31) 97345-6789',
    source: 'Site',
    funnelStage: 'Pré-agendamento',
    conversationPhase: 'Discussão de valores',
    procedure: 'Skinbooster',
    diagnosis: 'Dúvida sobre investimento',
    suggestedAction: 'Enviar prova social',
    interestLevel: 'Interesse moderado',
    lastInteraction: '1h atrás',
    initials: 'CM',
    avatarGradient: 'from-blue-400 to-blue-700',
    state: dddToState('(31) 97345-6789'),
  },
  {
    id: 4,
    name: 'Juliana Rocha',
    phone: '(11) 96456-7890',
    source: 'WhatsApp',
    funnelStage: 'Agendado',
    conversationPhase: 'Encaminhado — agendamento',
    procedure: 'Preenchimento Labial',
    diagnosis: 'Em andamento',
    suggestedAction: 'Acompanhar atendimento',
    interestLevel: 'Alto interesse',
    lastInteraction: '2h atrás',
    initials: 'JR',
    avatarGradient: 'from-emerald-400 to-emerald-700',
    state: dddToState('(11) 96456-7890'),
  },
  {
    id: 5,
    name: 'Pedro Alves',
    phone: '(41) 95567-8901',
    source: 'Instagram',
    funnelStage: 'Lead',
    conversationPhase: 'Explicação do procedimento',
    procedure: 'Laser CO2',
    diagnosis: 'Sem resposta',
    suggestedAction: 'Retomar contato',
    interestLevel: 'Baixo interesse',
    lastInteraction: '5h atrás',
    initials: 'PA',
    avatarGradient: 'from-gray-400 to-gray-600',
    state: dddToState('(41) 95567-8901'),
  },
  {
    id: 6,
    name: 'Marina Souza',
    phone: '(11) 94678-9012',
    source: 'WhatsApp',
    funnelStage: 'Novo',
    conversationPhase: 'Boas-vindas',
    procedure: 'Harmonização Facial',
    diagnosis: 'Em andamento',
    suggestedAction: 'Aguardar resposta',
    interestLevel: 'Interesse moderado',
    lastInteraction: '5 min atrás',
    initials: 'MS',
    avatarGradient: 'from-pink-400 to-pink-700',
    state: dddToState('(11) 94678-9012'),
  },
  {
    id: 7,
    name: 'Fernanda Lima',
    phone: '(51) 93789-0123',
    source: 'Site',
    funnelStage: 'Pré-agendamento',
    conversationPhase: 'Discussão de valores',
    procedure: 'Botox',
    diagnosis: 'Dúvida sobre investimento',
    suggestedAction: 'Enviar prova social',
    interestLevel: 'Interesse moderado',
    lastInteraction: '3h atrás',
    initials: 'FL',
    avatarGradient: 'from-orange-400 to-orange-700',
    state: dddToState('(51) 93789-0123'),
  },
  {
    id: 8,
    name: 'Bruno Martins',
    phone: '(61) 92890-1234',
    source: 'WhatsApp',
    funnelStage: 'Lead',
    conversationPhase: 'Encaminhado — dúvida',
    procedure: 'Skinbooster',
    diagnosis: 'Em atendimento humano',
    suggestedAction: 'Acompanhar atendimento',
    interestLevel: 'Alto interesse',
    lastInteraction: '45 min atrás',
    initials: 'BM',
    avatarGradient: 'from-teal-400 to-teal-700',
    state: dddToState('(61) 92890-1234'),
  },
  {
    id: 9,
    name: 'Isabela Nunes',
    phone: '(71) 91901-2345',
    source: 'Instagram',
    funnelStage: 'Paciente',
    conversationPhase: 'Encaminhado — agendamento',
    procedure: 'Laser CO2',
    diagnosis: 'Em andamento',
    suggestedAction: 'Acompanhar atendimento',
    interestLevel: 'Alto interesse',
    lastInteraction: '1 dia atrás',
    initials: 'IN',
    avatarGradient: 'from-violet-400 to-violet-700',
    state: dddToState('(71) 91901-2345'),
  },
  {
    id: 10,
    name: 'Thiago Barbosa',
    phone: '(21) 99012-3456',
    source: 'WhatsApp',
    funnelStage: 'Novo',
    conversationPhase: 'Boas-vindas',
    procedure: 'Preenchimento Labial',
    diagnosis: 'Sem resposta',
    suggestedAction: 'Retomar contato',
    interestLevel: 'Baixo interesse',
    lastInteraction: '6h atrás',
    initials: 'TB',
    avatarGradient: 'from-rose-400 to-rose-700',
    state: dddToState('(21) 99012-3456'),
  },
  {
    id: 11,
    name: 'Larissa Campos',
    phone: '(11) 98123-4567',
    source: 'Site',
    funnelStage: 'Agendado',
    conversationPhase: 'Encaminhado — agendamento',
    procedure: 'Harmonização Facial',
    diagnosis: 'Aguardando retorno',
    suggestedAction: 'Sugerir agendamento',
    interestLevel: 'Alto interesse',
    lastInteraction: '20 min atrás',
    initials: 'LC',
    avatarGradient: 'from-cyan-400 to-cyan-700',
    state: dddToState('(11) 98123-4567'),
  },
  {
    id: 12,
    name: 'Eduardo Pires',
    phone: '(31) 97234-5678',
    source: 'Instagram',
    funnelStage: 'Paciente',
    conversationPhase: 'Encaminhado — agendamento',
    procedure: 'Botox',
    diagnosis: 'Em andamento',
    suggestedAction: 'Revisar conversa',
    interestLevel: 'Interesse moderado',
    lastInteraction: '2 dias atrás',
    initials: 'EP',
    avatarGradient: 'from-amber-400 to-amber-700',
    state: dddToState('(31) 97234-5678'),
  },
]

// ─── Dashboard KPIs ───────────────────────────────────────────

export const dashboardKPIs = {
  totalLeads: { value: 148, change: '+24 esta semana', trend: 'up' },
  conversionRate: { value: '34%', change: '+4pp vs mês ant.', trend: 'up' },
  semResposta: { value: 7, change: '3 há mais de 4h', trend: 'down' },
  agendados: { value: 23, change: '+5 hoje', trend: 'up' },
}

// ─── Funnel Stages ────────────────────────────────────────────

export const funnelStages = [
  { label: 'Novo', count: 48, percent: 100 },
  { label: 'Lead', count: 35, percent: 73 },
  { label: 'Pré-agendamento', count: 22, percent: 46 },
  { label: 'Agendado', count: 18, percent: 38 },
  { label: 'Paciente', count: 15, percent: 31 },
]

// ─── Attention Leads ─────────────────────────────────────────

export const attentionLeads = [
  { label: 'Lead não respondeu', count: 7, description: '3 há mais de 4h', color: 'danger', filter: 'Sem resposta' },
  { label: 'Em atendimento humano', count: 3, description: 'Requer acompanhamento', color: 'warn', filter: 'Em atendimento humano' },
  { label: 'Aguardando retorno', count: 12, description: 'Lead respondeu, aguarda equipe', color: 'brand', filter: 'Aguardando retorno' },
]

// ─── Conversation Phase Distribution ─────────────────────────

export const conversationPhaseDistribution = [
  { phase: 'Boas-vindas', count: 12, percent: 25 },
  { phase: 'Explicação do procedimento', count: 18, percent: 38 },
  { phase: 'Discussão de valores', count: 9, percent: 19 },
  { phase: 'Encaminhado — agendamento', count: 6, percent: 13 },
  { phase: 'Encaminhado — dúvida', count: 3, percent: 6 },
]

// ─── Top Procedures ───────────────────────────────────────────

export const topProcedures = [
  { name: 'Harmonização Facial', count: 28, percent: 100, sharePercent: 29 },
  { name: 'Botox', count: 24, percent: 86, sharePercent: 25 },
  { name: 'Skinbooster', count: 18, percent: 64, sharePercent: 19 },
  { name: 'Preenchimento Labial', count: 14, percent: 50, sharePercent: 15 },
  { name: 'Laser CO2', count: 12, percent: 43, sharePercent: 12 },
]

// ─── Objections ───────────────────────────────────────────────

export const objections = [
  { label: 'Dúvida sobre investimento', count: 9, percent: 64 },
  { label: 'Dúvida sobre procedimento', count: 4, percent: 29 },
  { label: 'Localização', count: 2, percent: 14 },
  { label: 'Indecisão', count: 1, percent: 7 },
]

// ─── Lead Sources ─────────────────────────────────────────────

export const leadSources = [
  { source: 'WhatsApp', percent: 54 },
  { source: 'Instagram', percent: 28 },
  { source: 'Site', percent: 18 },
]

// ─── Weekly Bar Data ──────────────────────────────────────────

export const weeklyBarData = [
  { day: 'Seg', captured: 12, responded: 9 },
  { day: 'Ter', captured: 18, responded: 14 },
  { day: 'Qua', captured: 23, responded: 19 },
  { day: 'Qui', captured: 15, responded: 12 },
  { day: 'Sex', captured: 28, responded: 22 },
  { day: 'Sáb', captured: 9, responded: 7 },
  { day: 'Dom', captured: 4, responded: 3 },
]

// ─── Appointments ─────────────────────────────────────────────

export const appointments = [
  {
    id: 1,
    time: '09:00',
    duration: '45min',
    name: 'Ana Ferreira',
    procedure: 'Harmonização Facial',
    color: 'brand',
    gridRow: 2,
  },
  {
    id: 2,
    time: '11:00',
    duration: '30min',
    name: 'Juliana Santos',
    procedure: 'Botox',
    color: 'brand',
    gridRow: 6,
  },
  {
    id: 3,
    time: '14:30',
    duration: '60min',
    name: 'Carla Mendes',
    procedure: 'Skinbooster',
    color: 'brand',
    gridRow: 13,
  },
  {
    id: 4,
    time: '16:00',
    duration: '90min',
    name: 'Pedro Alves',
    procedure: 'Laser CO2',
    color: 'warn',
    gridRow: 16,
  },
]

// ─── Team Members ─────────────────────────────────────────────

export const teamMembers = [
  { name: 'Dra. Ana Silva', role: 'Administrador', status: 'Ativo', initials: 'AS', gradient: 'from-brand-base to-brand-dark' },
  { name: 'Carlos Ferreira', role: 'Recepcionista', status: 'Ativo', initials: 'CF', gradient: 'from-blue-400 to-blue-700' },
  { name: 'Mariana Costa', role: 'Atendente', status: 'Inativo', initials: 'MC', gradient: 'from-gray-400 to-gray-600' },
]

// ─── Metrics / Weekly chart ───────────────────────────────────

export const metricsData = {
  totalLeads: { value: 148, change: '+32%', period: 'vs período ant.' },
  conversionRate: { value: '34%', change: '+12pp', period: '' },
  agendados: { value: 23, change: '+5 hoje', period: '' },
  semResposta: { value: 7, change: '3 há +4h', period: '' },
}

export const metricsFunnel = [
  { label: 'Novo', count: 48, percent: 100 },
  { label: 'Lead', count: 35, percent: 73 },
  { label: 'Pré-agendamento', count: 22, percent: 46 },
  { label: 'Agendado', count: 18, percent: 38 },
  { label: 'Paciente', count: 15, percent: 31 },
]

export const weeklyLeadsChart = [
  { week: 'Sem 1', count: 28 },
  { week: 'Sem 2', count: 35 },
  { week: 'Sem 3', count: 42 },
  { week: 'Sem 4', count: 31 },
  { week: 'Sem 5', count: 48 },
  { week: 'Sem 6', count: 52 },
  { week: 'Sem 7', count: 45 },
  { week: 'Sem 8', count: 58 },
]

// ─── Weekly Conversion Chart ──────────────────────────────────

export const weeklyConversionChart = [
  { week: 'Sem 1', rate: 28 },
  { week: 'Sem 2', rate: 31 },
  { week: 'Sem 3', rate: 29 },
  { week: 'Sem 4', rate: 34 },
  { week: 'Sem 5', rate: 32 },
  { week: 'Sem 6', rate: 36 },
  { week: 'Sem 7', rate: 34 },
  { week: 'Sem 8', rate: 38 },
]

// ─── Funnel Conversion Rates (between stages) ─────────────────

export const funnelConversionRates = [
  { from: 'Novo', to: 'Lead', percent: 73, drop: 27 },
  { from: 'Lead', to: 'Pré-agendamento', percent: 63, drop: 37 },
  { from: 'Pré-agendamento', to: 'Agendado', percent: 82, drop: 18 },
]

// ─── Funnel Bottleneck ────────────────────────────────────────

export const funnelBottleneck = {
  stage: 'Pré-agendamento',
  message: 'Maior queda no estágio Pré-agendamento',
  dropPercent: 37,
}

// ─── High Priority Leads ──────────────────────────────────────

export const highPriorityLeads = [
  { label: 'Alto interesse', count: 8, description: 'Prontos para conversão', type: 'success' },
  { label: 'Quase agendados', count: 5, description: 'Aguardam confirmação', type: 'gold' },
  { label: 'Em pré-agendamento', count: 22, description: 'Na fase de decisão', type: 'warn' },
]

// ─── Active Doubts ────────────────────────────────────────────

export const activeDuvidas = [
  { label: 'Dúvida sobre procedimento', count: 12, percent: 48 },
  { label: 'Dúvida sobre preço', count: 9, percent: 36 },
  { label: 'Dúvida sobre localização', count: 4, percent: 16 },
  { label: 'Indecisão', count: 6, percent: 24 },
]

// ─── Identified Objections (separate from doubts) ─────────────

export const identifiedObjections = [
  { label: 'Objeção de preço', count: 9, percent: 64 },
  { label: 'Objeção de localização', count: 2, percent: 14 },
  { label: 'Indecisão', count: 1, percent: 7 },
]

// ─── Suggested Actions Map ────────────────────────────────────

export const suggestedActionsMap = [
  { trigger: 'Dúvida sobre procedimento', action: 'Explicar procedimento' },
  { trigger: 'Dúvida sobre preço', action: 'Enviar tabela de preços' },
  { trigger: 'Objeção de preço', action: 'Mostrar prova social' },
  { trigger: 'Objeção de localização', action: 'Oferecer alternativas' },
  { trigger: 'Indecisão', action: 'Reforçar benefícios' },
]

// ─── Period-specific KPIs ─────────────────────────────────────

export const periodKPIs = {
  'Hoje': {
    totalLeads: { value: 12, change: '+3 nas últimas horas' },
    conversionRate: { value: '25%', change: '+2pp vs ontem' },
    semResposta: { value: 3, change: '1 há mais de 2h' },
    agendados: { value: 4, change: '+1 hoje' },
    avgTimeToBooking: { value: 1.8, change: '-0.3 dias vs média' },
  },
  'Esta semana': {
    totalLeads: { value: 48, change: '+12 vs semana ant.' },
    conversionRate: { value: '31%', change: '+2pp vs semana ant.' },
    semResposta: { value: 5, change: '2 há mais de 4h' },
    agendados: { value: 12, change: '+3 esta semana' },
    avgTimeToBooking: { value: 2.1, change: '-0.4 dias vs semana ant.' },
  },
  'Este mês': {
    totalLeads: { value: 148, change: '+24 esta semana' },
    conversionRate: { value: '34%', change: '+4pp vs mês ant.' },
    semResposta: { value: 7, change: '3 há mais de 4h' },
    agendados: { value: 23, change: '+5 hoje' },
    avgTimeToBooking: { value: 2.3, change: '-0.5 dias vs mês ant.' },
  },
}

// ─── Period-specific Funnel Stages ────────────────────────────

export const periodFunnelStages = {
  'Hoje': [
    { label: 'Novo', count: 5, percent: 100 },
    { label: 'Lead', count: 4, percent: 80 },
    { label: 'Pré-agendamento', count: 2, percent: 40 },
    { label: 'Agendado', count: 2, percent: 40 },
    { label: 'Paciente', count: 1, percent: 20 },
  ],
  'Esta semana': [
    { label: 'Novo', count: 18, percent: 100 },
    { label: 'Lead', count: 14, percent: 78 },
    { label: 'Pré-agendamento', count: 8, percent: 44 },
    { label: 'Agendado', count: 7, percent: 39 },
    { label: 'Paciente', count: 5, percent: 28 },
  ],
  'Este mês': [
    { label: 'Novo', count: 48, percent: 100 },
    { label: 'Lead', count: 35, percent: 73 },
    { label: 'Pré-agendamento', count: 22, percent: 46 },
    { label: 'Agendado', count: 18, percent: 38 },
    { label: 'Paciente', count: 15, percent: 31 },
  ],
}
