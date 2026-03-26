'use client'

import { useState } from 'react'
import { createPortal } from 'react-dom'
import {
  metricsFunnel,
  weeklyLeadsChart,
  weeklyConversionChart,
  activeDuvidas,
  identifiedObjections,
  suggestedActionsMap,
} from '@/lib/data'

// ── Donut chart ──────────────────────────────────────────────
const DONUT_R = 52
const DONUT_CX = 64
const DONUT_CY = 64
const DONUT_C = 2 * Math.PI * DONUT_R

const donutSegments = (() => {
  const total = metricsFunnel.reduce((s, d) => s + d.count, 0)
  const colors = ['#7BB09E', '#3EA38C', '#C9A84C', '#1E4038', '#152E28']
  let cumulative = 0
  return metricsFunnel.map((d, i) => {
    const length = Math.max(0, (d.count / total) * DONUT_C - 1.5)
    const offset = DONUT_C / 4 - cumulative
    cumulative += (d.count / total) * DONUT_C
    return { ...d, length, offset, color: colors[i], percent: Math.round((d.count / total) * 100) }
  })
})()

// ── Tooltip content ──────────────────────────────────────────
const tooltipContent: Record<string, { explanation: string; action: string }> = {
  'Dúvida sobre procedimento': {
    explanation: 'O lead quer entender como o procedimento funciona antes de avançar.',
    action: 'Explique o procedimento com clareza, mostre antes e depois e use depoimentos de pacientes para construir confiança.',
  },
  'Dúvida sobre preço': {
    explanation: 'O lead está avaliando custo-benefício e hesita pelo investimento.',
    action: 'Reforce o valor entregue, apresente resultados concretos e ofereça condições de parcelamento.',
  },
  'Dúvida sobre localização': {
    explanation: 'O lead tem dúvidas sobre como chegar ou sobre a acessibilidade da clínica.',
    action: 'Informe sobre estacionamento e transporte próximo. Ofereça horários flexíveis para facilitar a visita.',
  },
  'Indecisão': {
    explanation: 'O lead ainda não tomou uma decisão sobre dar o próximo passo.',
    action: 'Reduza o risco com garantias e depoimentos reais. Facilite o agendamento de uma consulta inicial.',
  },
  'Objeção de preço': {
    explanation: 'O lead hesita em avançar por conta do valor do procedimento.',
    action: 'Reforce o valor e os resultados esperados. Apresente opções de parcelamento ou condições especiais.',
  },
  'Objeção de localização': {
    explanation: 'O lead tem preocupações com a distância ou dificuldade de acesso.',
    action: 'Destaque a facilidade de acesso, ofereça mais opções de horário e reforce a qualidade do atendimento.',
  },
}

// ── Line chart ───────────────────────────────────────────────
const LC_W = 400
const LC_H = 110
const LC_PAD = 16

function LineChart({ values, labels }: { values: number[]; labels: string[] }) {
  const maxV = Math.max(...values)
  const minV = Math.min(...values)
  const range = maxV - minV || 1
  const iW = LC_W - LC_PAD * 2
  const iH = LC_H - LC_PAD * 2

  const pts = values.map((v, i) => ({
    x: LC_PAD + (i / (values.length - 1)) * iW,
    y: LC_PAD + (1 - (v - minV) / range) * iH,
  }))

  const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')
  const last = pts[pts.length - 1]
  const areaPath = `${linePath} L${last.x.toFixed(1)},${LC_H} L${pts[0].x.toFixed(1)},${LC_H} Z`

  return (
    <div>
      <svg width="100%" viewBox={`0 0 ${LC_W} ${LC_H}`} preserveAspectRatio="none" style={{ height: LC_H, display: 'block' }}>
        <defs>
          <linearGradient id="lc-stroke" x1="0" y1="0" x2={LC_W} y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#43ACE6" />
            <stop offset="100%" stopColor="#7B61FF" />
          </linearGradient>
          <linearGradient id="lc-fill" x1="0" y1="0" x2="0" y2={LC_H} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#43ACE6" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#7B61FF" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill="url(#lc-fill)" />
        <path
          d={linePath}
          fill="none"
          stroke="url(#lc-stroke)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="flex justify-between mt-2">
        {labels.map((l) => (
          <span key={l} className="text-[10px] font-medium text-muted">{l}</span>
        ))}
      </div>
    </div>
  )
}

// ── Section header ───────────────────────────────────────────
function SectionHeader({ title, description }: { title: string; description: string }) {
  return (
    <div className="mt-4">
      <div className="flex items-center gap-2.5 mb-1.5">
        <div className="w-1 h-3.5 rounded-full bg-brand-base flex-shrink-0" />
        <p className="text-xs font-extrabold uppercase tracking-wider text-ink">{title}</p>
        <div className="flex-1 h-px bg-bdr" />
      </div>
      <p className="text-xs text-muted pl-[14px]">{description}</p>
    </div>
  )
}

const evolutionOptions = ['Leads ao longo do tempo', 'Conversão ao longo do tempo'] as const
type EvolutionOption = typeof evolutionOptions[number]

export default function MetricsPage() {
  const [period, setPeriod] = useState('Este Mês')
  const [evolutionOption, setEvolutionOption] = useState<EvolutionOption>('Leads ao longo do tempo')
  const [activeTooltip, setActiveTooltip] = useState<{ label: string; x: number; y: number } | null>(null)

  function handleTooltip(e: React.MouseEvent, label: string) {
    e.stopPropagation()
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    const safeLeft = Math.min(rect.left, (typeof window !== 'undefined' ? window.innerWidth : 600) - 295)
    setActiveTooltip({ label, x: safeLeft, y: rect.bottom + 8 })
  }

  return (
    <div className="flex flex-col gap-5 max-w-[1200px] mx-auto">

      {/* Cabeçalho */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink">Métricas</h1>
          <p className="text-sm text-muted mt-0.5">Análise aprofundada do funil de pacientes</p>
        </div>
        <div className="flex items-center gap-1 bg-surf border border-bdr rounded-xl p-1">
          {(['Hoje', 'Esta Semana', 'Este Mês'] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                period === p ? 'bg-brand-dark text-white shadow-xs' : 'text-muted hover:text-ink'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* ═══ SECTION: PERFORMANCE ═══ */}
      <SectionHeader title="Performance" description="Acompanhe tendências e evolução dos resultados" />

      {/* Evolução */}
      <div className="bg-white border border-bdr rounded-xl p-6 shadow-xs">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-ink mb-0.5">🏆 Evolução</p>
            <p className="text-xs text-muted">Tendência ao longo das últimas 8 semanas · {period}</p>
          </div>
          <div className="flex items-center gap-1 bg-surf border border-bdr rounded-xl p-1">
            {evolutionOptions.map((opt) => (
              <button
                key={opt}
                onClick={() => setEvolutionOption(opt)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  evolutionOption === opt ? 'bg-brand-dark text-white shadow-xs' : 'text-muted hover:text-ink'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
        {evolutionOption === 'Leads ao longo do tempo' ? (
          <LineChart values={weeklyLeadsChart.map((d) => d.count)} labels={weeklyLeadsChart.map((d) => d.week)} />
        ) : (
          <LineChart values={weeklyConversionChart.map((d) => d.rate)} labels={weeklyConversionChart.map((d) => d.week)} />
        )}
        <div className="mt-4 pt-3 border-t border-bdr flex items-center gap-3">
          <div className="w-3 h-3 rounded-sm flex-shrink-0" style={{ background: 'linear-gradient(90deg, #43ACE6, #7B61FF)' }} />
          <span className="text-xs text-muted">{evolutionOption}</span>
        </div>
      </div>

      {/* ═══ SECTION: FUNIL ═══ */}
      <SectionHeader title="Funil" description="Analise a progressão e distribuição dos leads" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Jornada dos Leads */}
        <div className="bg-white border border-bdr rounded-xl p-6 shadow-xs">
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-ink mb-0.5">📊 Jornada dos Leads</p>
              <p className="text-xs text-muted">{period} · todas as origens</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-base bg-brand-pale border border-brand-light/30 rounded-pill px-2.5 py-1">
              <span className="w-2 h-2 rounded-full bg-brand-base inline-block animate-pulse" />
              34% conversão
            </div>
          </div>
          <div className="flex flex-col gap-4">
            {[
              { from: 'Novo', to: 'Lead', percent: 73 },
              { from: 'Lead', to: 'Pré-agendamento', percent: 63 },
              { from: 'Pré-agendamento', to: 'Agendado', percent: 82 },
            ].map((rate) => (
              <div key={`${rate.from}-${rate.to}`}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-ink">{rate.from}</span>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-muted flex-shrink-0">
                      <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="text-sm font-medium text-ink">{rate.to}</span>
                  </div>
                  <span className="text-sm font-bold text-brand-base">{rate.percent}%</span>
                </div>
                <div className="w-full h-2.5 bg-surf-2 rounded-pill overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-brand-base to-brand-dark rounded-pill transition-all duration-700"
                    style={{ width: `${rate.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-bdr flex items-center justify-between">
            <span className="text-sm text-muted">Conversão total (Novo → Paciente)</span>
            <span className="text-lg font-extrabold gradient-text">34%</span>
          </div>
        </div>

        {/* Distribuição por Estágio */}
        <div className="bg-white border border-bdr rounded-xl p-6 shadow-xs">
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-ink mb-0.5">Distribuição por Estágio</p>
              <p className="text-xs text-muted">Proporção de leads ativos por fase</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex-shrink-0">
              <svg width="128" height="128" viewBox="0 0 128 128">
                {donutSegments.map((seg) => (
                  <circle
                    key={seg.label}
                    cx={DONUT_CX}
                    cy={DONUT_CY}
                    r={DONUT_R}
                    fill="none"
                    stroke={seg.color}
                    strokeWidth="16"
                    strokeDasharray={`${seg.length} ${DONUT_C}`}
                    strokeDashoffset={seg.offset}
                    strokeLinecap="butt"
                  />
                ))}
                <text x="64" y="59" textAnchor="middle" fontSize="18" fontWeight="800" fill="#12121A" fontFamily="system-ui, sans-serif">138</text>
                <text x="64" y="74" textAnchor="middle" fontSize="9" fill="#6B6E68" fontFamily="system-ui, sans-serif">leads ativos</text>
              </svg>
            </div>
            <div className="flex flex-col gap-2.5 flex-1 min-w-0">
              {donutSegments.map((seg) => (
                <div key={seg.label} className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ backgroundColor: seg.color }} />
                  <span className="text-xs font-medium text-ink flex-1 truncate">{seg.label}</span>
                  <span className="text-xs font-bold text-muted flex-shrink-0">{seg.count}</span>
                  <span className="text-[10px] text-muted/60 flex-shrink-0 w-8 text-right">{seg.percent}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* ═══ SECTION: INTELIGÊNCIA ═══ */}
      <SectionHeader title="Inteligência" description="Veja dúvidas, objeções e ações de apoio à decisão" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Dúvidas Ativas */}
        <div className="bg-white border border-bdr rounded-xl p-6 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-widest text-ink mb-1">Dúvidas Ativas</p>
          <p className="text-xs text-muted mb-5">Clique para ver a ação recomendada</p>
          <div className="flex flex-col gap-4">
            {activeDuvidas.map((doubt) => (
              <div
                key={doubt.label}
                className="cursor-pointer group"
                onClick={(e) => handleTooltip(e, doubt.label)}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-ink group-hover:text-brand-base transition">{doubt.label}</span>
                  <span className="text-xs font-bold text-brand-dark">{doubt.count} leads</span>
                </div>
                <div className="w-full h-2 bg-surf-2 rounded-pill overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-brand-base to-brand-dark rounded-pill transition-all duration-700"
                    style={{ width: `${doubt.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Objeções Identificadas */}
        <div className="bg-white border border-bdr rounded-xl p-6 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-widest text-ink mb-1">Objeções Identificadas</p>
          <p className="text-xs text-muted mb-5">Clique para ver a ação recomendada</p>
          <div className="flex flex-col gap-4">
            {identifiedObjections.map((obj) => (
              <div
                key={obj.label}
                className="cursor-pointer group"
                onClick={(e) => handleTooltip(e, obj.label)}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-semibold text-ink group-hover:text-gold transition">{obj.label}</span>
                  <span className="text-xs font-bold text-muted">{obj.count} leads</span>
                </div>
                <div className="w-full h-2 bg-surf-2 rounded-pill overflow-hidden">
                  <div
                    className="h-full rounded-pill transition-all duration-700"
                    style={{ width: `${obj.percent}%`, background: 'linear-gradient(90deg, #C9A84C, #F5E6A3)' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Ações Sugeridas */}
      <div className="bg-white border border-bdr rounded-xl p-6 shadow-xs">
        <p className="text-[11px] font-bold uppercase tracking-widest text-ink mb-1">Ações Sugeridas</p>
        <p className="text-xs text-muted mb-3">Clique em qualquer linha para ver a explicação completa</p>
        <div className="flex flex-col gap-0.5">
          {suggestedActionsMap.map((item) => (
            <div
              key={item.trigger}
              className="flex items-center gap-3 py-2 px-3 rounded-lg hover:bg-surf transition cursor-pointer"
              onClick={(e) => handleTooltip(e, item.trigger)}
            >
              <span className="text-xs text-muted flex-1">{item.trigger}</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-bdr-2 flex-shrink-0">
                <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-xs font-semibold text-brand-base bg-brand-pale border border-brand-light/30 rounded-lg px-2.5 py-1 flex-shrink-0 min-w-[140px] text-center">
                {item.action}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 🧠 Insight */}
      <div className="bg-white border border-bdr rounded-xl p-5 shadow-xs flex items-start gap-4">
        <div className="w-9 h-9 rounded-lg bg-brand-pale flex items-center justify-center flex-shrink-0 mt-0.5">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-brand-base">
            <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.3" />
            <path d="M8 5V8.5M8 10.5V11" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
        </div>
        <div className="flex-1">
          <p className="text-[11px] font-bold uppercase tracking-widest text-ink mb-1">🧠 Insight</p>
          <p className="text-sm font-bold text-ink">Leads na fase de valores têm maior taxa de agendamento com prova social</p>
          <p className="text-xs text-muted mt-1 max-w-lg">Enviar depoimentos ou antes/depois no momento certo aumenta a conversão desta fase em até 3×.</p>
        </div>
        <button className="flex-shrink-0 bg-brand-dark text-white text-xs font-semibold px-4 py-2 rounded-pill hover:bg-brand-mid transition whitespace-nowrap self-center">
          Ver relatório →
        </button>
      </div>

      {/* Tooltip portal */}
      {activeTooltip && typeof document !== 'undefined' && createPortal(
        <>
          <div className="fixed inset-0 z-40" onClick={() => setActiveTooltip(null)} />
          <div
            style={{ position: 'fixed', top: activeTooltip.y, left: activeTooltip.x, zIndex: 50, maxWidth: '280px', minWidth: '220px' }}
            className="bg-white border border-bdr rounded-xl shadow-lg p-4"
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <p className="text-xs font-bold text-ink leading-snug">{activeTooltip.label}</p>
              <button onClick={() => setActiveTooltip(null)} className="text-muted hover:text-ink flex-shrink-0 mt-0.5">
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                  <path d="M1 1l9 9M10 1L1 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <p className="text-xs text-muted leading-relaxed">
              {tooltipContent[activeTooltip.label]?.explanation ?? 'Sem informação disponível.'}
            </p>
            {tooltipContent[activeTooltip.label]?.action && (
              <div className="mt-2.5 pt-2 border-t border-bdr">
                <p className="text-[10px] font-bold text-brand-base uppercase tracking-widest mb-1">Ação recomendada</p>
                <p className="text-xs text-ink leading-relaxed">{tooltipContent[activeTooltip.label].action}</p>
              </div>
            )}
          </div>
        </>,
        document.body
      )}

    </div>
  )
}
