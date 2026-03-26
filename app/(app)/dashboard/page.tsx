'use client'

import Link from 'next/link'
import { useState } from 'react'
import {
  attentionLeads,
  leadSources,
  conversationPhaseDistribution,
  topProcedures,
  highPriorityLeads,
  periodKPIs,
  periodFunnelStages,
} from '@/lib/data'

const periods = ['Hoje', 'Esta semana', 'Este mês'] as const
type Period = typeof periods[number]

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

export default function DashboardPage() {
  const [period, setPeriod] = useState<Period>('Este mês')
  const [hoveredSource, setHoveredSource] = useState<string | null>(null)
  const kpis = periodKPIs[period]
  const funnel = periodFunnelStages[period]

  return (
    <div className="flex flex-col gap-5 max-w-[1200px] mx-auto">

      {/* ── Filtro de Período ── */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <p className="text-xs text-muted">Dados atualizados automaticamente</p>
        <div className="flex items-center gap-1 bg-white border border-bdr rounded-xl p-1 shadow-xs">
          {periods.map((p) => (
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

      {/* ═══════════════════════════════════════════════════════ */}
      {/* SECTION: PERFORMANCE COMERCIAL                         */}
      {/* ═══════════════════════════════════════════════════════ */}
      <SectionHeader
        title="Performance Comercial"
        description="Acompanhe os principais indicadores de resultado do funil"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

        {/* Total de Leads */}
        <div className="bg-white border border-bdr rounded-xl p-5 shadow-xs hover:-translate-y-0.5 hover:shadow-md transition cursor-default">
          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="text-[10px] font-bold text-muted uppercase tracking-widest mb-1">Total de Leads</p>
              <p className="text-4xl font-extrabold tracking-tight gradient-text">{kpis.totalLeads.value}</p>
            </div>
            <div className="w-9 h-9 rounded-lg bg-brand-pale flex items-center justify-center flex-shrink-0">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="text-brand-base">
                <circle cx="9" cy="5.5" r="3" stroke="currentColor" strokeWidth="1.5" />
                <path d="M2 15c0-3.314 3.134-6 7-6s7 2.686 7 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
          </div>
          <p className="text-xs font-medium text-brand-base mb-3">{kpis.totalLeads.change}</p>
          <div className="w-full bg-surf-2 rounded-pill overflow-hidden" style={{ height: '3px' }}>
            <div className="h-full bg-gradient-to-r from-brand-base to-brand-dark rounded-pill" style={{ width: '74%' }} />
          </div>
        </div>

        {/* Tempo Médio para Agendamento */}
        <div className="bg-white border border-bdr rounded-xl p-5 shadow-xs hover:-translate-y-0.5 hover:shadow-md transition cursor-default">
          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="text-[10px] font-bold text-muted uppercase tracking-widest mb-1">Tempo p/ Agendamento</p>
              <div className="flex items-baseline gap-1">
                <p className="text-4xl font-extrabold tracking-tight gradient-text">{kpis.avgTimeToBooking.value}</p>
                <span className="text-sm font-semibold text-muted">dias</span>
              </div>
            </div>
            <div className="w-9 h-9 rounded-lg bg-brand-pale flex items-center justify-center flex-shrink-0">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="text-brand-base">
                <circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.5" />
                <path d="M9 5.5V9l2.5 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
          <p className="text-xs font-medium text-brand-base mb-3">{kpis.avgTimeToBooking.change}</p>
          <div className="w-full bg-surf-2 rounded-pill overflow-hidden" style={{ height: '3px' }}>
            <div className="h-full bg-gradient-to-r from-brand-base to-brand-dark rounded-pill" style={{ width: `${(kpis.avgTimeToBooking.value / 5) * 100}%` }} />
          </div>
        </div>

        {/* Taxa de Conversão — destaque dourado */}
        <div className="bg-white border border-bdr rounded-xl p-5 shadow-xs hover:-translate-y-0.5 hover:shadow-md transition cursor-default relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-gold to-gold-light" />
          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="text-[10px] font-bold text-muted uppercase tracking-widest mb-1">Taxa de Conversão</p>
              <p className="text-4xl font-extrabold tracking-tight text-gold">{kpis.conversionRate.value}</p>
            </div>
            <div className="w-9 h-9 rounded-lg bg-gold-pale flex items-center justify-center flex-shrink-0">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="text-gold">
                <path d="M2 14l4-5 3 3.5 3-5 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
          <p className="text-xs font-medium text-gold mb-3">{kpis.conversionRate.change}</p>
          <div className="w-full bg-surf-2 rounded-pill overflow-hidden" style={{ height: '3px' }}>
            <div className="h-full bg-gradient-to-r from-gold to-gold-light rounded-pill" style={{ width: kpis.conversionRate.value }} />
          </div>
        </div>

        {/* Agendados */}
        <div className="bg-white border border-bdr rounded-xl p-5 shadow-xs hover:-translate-y-0.5 hover:shadow-md transition cursor-default">
          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="text-[10px] font-bold text-muted uppercase tracking-widest mb-1">Agendados</p>
              <p className="text-4xl font-extrabold tracking-tight gradient-text">{kpis.agendados.value}</p>
            </div>
            <div className="w-9 h-9 rounded-lg bg-brand-pale flex items-center justify-center flex-shrink-0">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="text-brand-base">
                <rect x="2.5" y="3.5" width="13" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
                <path d="M6 2V5M12 2V5M2.5 8H15.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M6 11.5h2M10 11.5h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
          </div>
          <p className="text-xs font-medium text-brand-base mb-3">{kpis.agendados.change}</p>
          <div className="w-full bg-surf-2 rounded-pill overflow-hidden" style={{ height: '3px' }}>
            <div className="h-full bg-gradient-to-r from-brand-base to-brand-dark rounded-pill" style={{ width: '58%' }} />
          </div>
        </div>

      </div>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* SECTION: OPERAÇÃO                                      */}
      {/* ═══════════════════════════════════════════════════════ */}
      <SectionHeader
        title="Operação"
        description="Identifique rapidamente o que precisa de ação"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Leads que Exigem Atenção */}
        <div className="bg-white border border-bdr rounded-xl p-6 shadow-xs">
          <div className="flex items-center gap-2 mb-4">
            <p className="text-[11px] font-bold uppercase tracking-widest text-ink">⚠️ Leads que Exigem Atenção</p>
          </div>
          <div className="flex flex-col gap-2">
            {attentionLeads.map((item) => (
              <Link
                key={item.label}
                href={`/leads?diagnosis=${encodeURIComponent(item.filter)}`}
                className="flex items-center gap-3 py-2.5 px-3 rounded-lg hover:bg-surf transition group cursor-pointer"
              >
                <span
                  className={`w-2 h-2 rounded-full flex-shrink-0 ${
                    item.color === 'danger' ? 'bg-danger' : item.color === 'warn' ? 'bg-warn' : 'bg-brand-base'
                  }`}
                />
                <span className="text-sm font-medium text-ink flex-1 group-hover:text-brand-base transition">{item.label}</span>
                <span
                  className={`text-xs font-bold rounded-pill px-2.5 py-0.5 flex-shrink-0 ${
                    item.color === 'danger' ? 'bg-red-50 text-danger' : item.color === 'warn' ? 'bg-yellow-50 text-warn' : 'bg-brand-pale text-brand-dark'
                  }`}
                >
                  {item.count}
                </span>
                <span className="text-xs text-muted hidden sm:block">{item.description}</span>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-muted/40 group-hover:text-brand-base transition flex-shrink-0">
                  <path d="M2.5 6h7M7 3l2.5 3L7 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            ))}
          </div>
        </div>

        {/* Leads Prioritários */}
        <div className="bg-white border border-bdr rounded-xl p-6 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-widest text-ink mb-4">Leads Prioritários</p>
          <div className="flex flex-col gap-3">
            {highPriorityLeads.map((item) => {
              const barWidth = item.type === 'success' ? 72 : item.type === 'gold' ? 45 : 100
              const href =
                item.type === 'success'
                  ? `/leads?interestLevel=${encodeURIComponent('Alto interesse')}`
                  : `/leads?stage=${encodeURIComponent('Pré-agendamento')}`
              return (
                <Link key={item.label} href={href} className="flex items-center gap-3 group">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-medium text-ink group-hover:text-brand-base transition">{item.label}</p>
                      <span
                        className={`text-xs font-bold rounded-pill px-2.5 py-0.5 flex-shrink-0 ml-2 ${
                          item.type === 'success' ? 'bg-brand-pale text-brand-base' : item.type === 'gold' ? 'bg-gold-pale text-gold' : 'bg-yellow-50 text-warn'
                        }`}
                      >
                        {item.count}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-surf-2 rounded-pill overflow-hidden">
                        <div
                          className={`h-full rounded-pill ${
                            item.type === 'gold' ? 'bg-gold' : item.type === 'warn' ? 'bg-warn' : ''
                          }`}
                          style={{
                            width: `${barWidth}%`,
                            ...(item.type === 'success' ? { backgroundColor: '#7BB09E' } : {}),
                          }}
                        />
                      </div>
                      <p className="text-xs text-muted flex-shrink-0">{item.description}</p>
                    </div>
                  </div>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-muted/30 group-hover:text-brand-base transition flex-shrink-0">
                    <path d="M2.5 6h7M7 3l2.5 3L7 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              )
            })}
          </div>
        </div>

      </div>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* SECTION: FUNIL                                         */}
      {/* ═══════════════════════════════════════════════════════ */}
      <SectionHeader
        title="Funil"
        description="Visualize a progressão dos leads ao longo da jornada"
      />

      {/* Leads por Fase Atual */}
      <div className="bg-white border border-bdr rounded-xl p-6 shadow-xs">
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-ink mb-0.5">Leads por Fase Atual</p>
            <p className="text-xs text-muted">{period} · clique para filtrar</p>
          </div>
          <span className="flex items-center gap-1.5 text-xs font-semibold bg-brand-pale text-brand-base border border-brand-light/30 rounded-pill px-2.5 py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-base animate-pulse inline-block" />
            Ao vivo
          </span>
        </div>
        <div className="flex flex-col gap-2.5">
          {funnel.map((row, idx) => (
            <Link
              key={row.label}
              href={`/leads?stage=${encodeURIComponent(row.label)}`}
              className="flex items-center gap-3 group"
            >
              <span className="text-sm font-medium text-muted w-36 flex-shrink-0 group-hover:text-ink transition">{row.label}</span>
              <div className="flex-1 h-8 bg-surf-2 rounded-lg overflow-hidden relative">
                <div
                  className="h-full rounded-lg flex items-center justify-end pr-3 transition-all duration-700 group-hover:opacity-80"
                  style={{
                    width: `${row.percent}%`,
                    backgroundColor: ['#74BFE8', '#43ACE6', '#2B96D0', '#3EA38C', '#1E4038'][idx],
                  }}
                >
                  <span className="text-xs font-bold text-white/90">{row.count}</span>
                </div>
              </div>
              <span className="text-sm font-bold text-ink w-8 text-right flex-shrink-0">{row.count}</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-muted/30 group-hover:text-brand-base transition flex-shrink-0">
                <path d="M2.5 6h7M7 3l2.5 3L7 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          ))}
        </div>
      </div>

      {/* Fase da Conversa */}
      <div className="bg-white border border-bdr rounded-xl p-6 shadow-xs">
        <p className="text-[11px] font-bold uppercase tracking-widest text-ink mb-1">Fase da Conversa</p>
        <p className="text-xs text-muted mb-5">Distribuição · {period}</p>
        <div className="flex flex-col gap-3">
          {conversationPhaseDistribution.map((row, idx) => {
            const isEncaminhadoDuvida = row.phase === 'Encaminhado — dúvida'
            const isEncaminhadoAgendamento = row.phase === 'Encaminhado — agendamento'
            return (
              <Link
                key={row.phase}
                href={`/leads?conversationPhase=${encodeURIComponent(row.phase)}`}
                className="flex items-center gap-3 group"
              >
                <span className="text-sm text-muted flex-shrink-0 w-[180px] leading-tight group-hover:text-ink transition">{row.phase}</span>
                <div className="flex-1 h-6 bg-surf-2 rounded-md overflow-hidden">
                  <div
                    className="h-full rounded-md transition-all duration-700 flex items-center justify-end pr-2 group-hover:opacity-80"
                    style={{
                      width: `${row.percent}%`,
                      backgroundColor: isEncaminhadoDuvida
                        ? '#FCD34D'
                        : isEncaminhadoAgendamento
                        ? '#1E4038'
                        : (['rgba(62,163,140,0.40)', 'rgba(62,163,140,0.62)', 'rgba(62,163,140,0.84)'][idx] ?? 'rgba(62,163,140,0.62)'),
                    }}
                  >
                    <span className="text-[10px] font-bold text-white/90 leading-none">{row.percent}%</span>
                  </div>
                </div>
                <span className="text-xs font-bold text-ink w-8 text-right flex-shrink-0">{row.count}</span>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-muted/20 group-hover:text-brand-base transition flex-shrink-0">
                  <path d="M2.5 6h7M7 3l2.5 3L7 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            )
          })}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* SECTION: AQUISIÇÃO E DEMANDA                           */}
      {/* ═══════════════════════════════════════════════════════ */}
      <SectionHeader
        title="Aquisição e Demanda"
        description="Entenda de onde vêm os leads e quais procedimentos despertam mais interesse"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Origem dos Leads */}
        <div className="bg-white border border-bdr rounded-xl p-6 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-widest text-ink mb-4">Origem dos Leads</p>
          <div className="flex items-end justify-around pt-2 gap-2">
            {leadSources.map((s) => {
              const isHovered = hoveredSource === s.source
              return (
                <div
                  key={s.source}
                  className="flex flex-col items-center gap-2 cursor-default"
                  onMouseEnter={() => setHoveredSource(s.source)}
                  onMouseLeave={() => setHoveredSource(null)}
                >
                  <span className="text-sm font-bold text-ink">{s.percent}%</span>
                  <div className="relative bg-surf-2 rounded-t-lg" style={{ height: '80px', width: '48px' }}>
                    <div
                      className="absolute bottom-0 left-0 right-0 rounded-t-lg transition-all duration-300"
                      style={{
                        height: `${s.percent}%`,
                        backgroundColor: isHovered ? '#43ACE6' : '#74BFE8',
                      }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-muted text-center leading-tight">{s.source}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Top Procedimentos */}
        <div className="bg-white border border-bdr rounded-xl p-6 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-widest text-ink mb-1">Top Procedimentos</p>
          <p className="text-xs text-muted mb-4">Mais citados · {period}</p>
          <div className="flex flex-col gap-3">
            {topProcedures.map((proc, idx) => (
              <div key={proc.name} className="flex items-center gap-3">
                <span className="text-xs font-semibold text-muted w-4 flex-shrink-0 text-right">{idx + 1}</span>
                <span className="text-sm text-ink flex-1 font-medium">{proc.name}</span>
                <div className="w-20 h-5 bg-brand-pale rounded-md overflow-hidden flex-shrink-0">
                  <div
                    className="h-full bg-brand-base rounded-md transition-all duration-700"
                    style={{ width: `${proc.percent}%` }}
                  />
                </div>
                <span className="text-xs font-bold text-muted w-16 text-right flex-shrink-0">
                  {proc.count} ({proc.sharePercent}%)
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  )
}
