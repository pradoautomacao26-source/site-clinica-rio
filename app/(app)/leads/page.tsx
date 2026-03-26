'use client'

import { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { leads, FunnelStage } from '@/lib/data'

type FilterTab = 'Todos' | FunnelStage
type ColumnFilter = 'source' | 'funnelStage' | 'conversationPhase' | 'procedure' | 'diagnosis' | 'interestLevel'

const allStages: FunnelStage[] = ['Novo', 'Lead', 'Pré-agendamento', 'Agendado', 'Paciente']

const columnFilterOptions: Record<ColumnFilter, string[]> = {
  source: ['WhatsApp', 'Instagram', 'Site'],
  funnelStage: allStages,
  conversationPhase: [
    'Boas-vindas',
    'Explicação do procedimento',
    'Discussão de valores',
    'Encaminhado — agendamento',
    'Encaminhado — dúvida',
  ],
  procedure: Array.from(new Set(leads.map((l) => l.procedure))).sort(),
  diagnosis: [
    'Sem resposta',
    'Dúvida sobre investimento',
    'Aguardando retorno',
    'Em atendimento humano',
    'Em andamento',
  ],
  interestLevel: ['Baixo interesse', 'Interesse moderado', 'Alto interesse'],
}

const avatarGradientMap: Record<string, string> = {
  'from-brand-base to-brand-dark': 'linear-gradient(135deg, #3EA38C, #152E28)',
  'from-purple-400 to-purple-700': 'linear-gradient(135deg, #c084fc, #7e22ce)',
  'from-blue-400 to-blue-700': 'linear-gradient(135deg, #60a5fa, #1d4ed8)',
  'from-emerald-400 to-emerald-700': 'linear-gradient(135deg, #34d399, #047857)',
  'from-gray-400 to-gray-600': 'linear-gradient(135deg, #9ca3af, #4b5563)',
  'from-pink-400 to-pink-700': 'linear-gradient(135deg, #f472b6, #be185d)',
  'from-orange-400 to-orange-700': 'linear-gradient(135deg, #fb923c, #c2410c)',
  'from-teal-400 to-teal-700': 'linear-gradient(135deg, #2dd4bf, #0f766e)',
  'from-violet-400 to-violet-700': 'linear-gradient(135deg, #a78bfa, #6d28d9)',
  'from-rose-400 to-rose-700': 'linear-gradient(135deg, #fb7185, #be123c)',
  'from-cyan-400 to-cyan-700': 'linear-gradient(135deg, #22d3ee, #0e7490)',
  'from-amber-400 to-amber-700': 'linear-gradient(135deg, #fbbf24, #b45309)',
}

function sourceBadgeClass(source: string) {
  if (source === 'WhatsApp') return 'bg-brand-lime/20 text-brand-dark border border-brand-lime/40'
  if (source === 'Instagram') return 'bg-pink-50 text-pink-700 border border-pink-200'
  return 'bg-blue-50 text-blue-700 border border-blue-200'
}

function stageBadgeClass(stage: string) {
  if (stage === 'Novo') return 'bg-surf text-muted border border-bdr'
  if (stage === 'Lead') return 'bg-brand-pale text-brand-dark border border-brand-light/30'
  if (stage === 'Pré-agendamento') return 'bg-amber-50 text-amber-800 border border-amber-200'
  if (stage === 'Agendado') return 'bg-brand-dark text-white'
  if (stage === 'Paciente') return 'bg-emerald-50 text-emerald-800 border border-emerald-200'
  return 'bg-surf text-muted'
}

function diagnosisBadgeClass(diagnosis: string) {
  if (diagnosis === 'Sem resposta') return 'bg-red-50 text-danger border border-red-200'
  if (diagnosis === 'Dúvida sobre investimento') return 'bg-amber-50 text-amber-700 border border-amber-200'
  if (diagnosis === 'Aguardando retorno') return 'bg-blue-50 text-blue-700 border border-blue-200'
  if (diagnosis === 'Em atendimento humano') return 'bg-purple-50 text-purple-700 border border-purple-200'
  if (diagnosis === 'Em andamento') return 'bg-brand-pale text-brand-base border border-brand-light/30'
  return 'bg-surf text-muted'
}

function InterestDots({ level }: { level: string }) {
  const count = level === 'Baixo interesse' ? 1 : level === 'Interesse moderado' ? 2 : 3
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1">
        {[1, 2, 3].map((n) => (
          <span
            key={n}
            className={`w-2 h-2 rounded-full inline-block ${
              n <= count
                ? count === 1
                  ? 'bg-gray-400'
                  : count === 2
                  ? 'bg-brand-soft'
                  : 'bg-brand-dark'
                : 'bg-bdr-2'
            }`}
          />
        ))}
      </div>
      <span
        className={`text-xs ${
          count === 1
            ? 'text-muted'
            : count === 2
            ? 'text-ink-mid'
            : 'font-semibold text-ink'
        }`}
      >
        {level}
      </span>
    </div>
  )
}

function FilterableHeader({
  label,
  filterKey,
  openFilter,
  setOpenFilter,
  active,
  onClear,
  onSelect,
  className,
}: {
  label: string
  filterKey: ColumnFilter
  openFilter: ColumnFilter | null
  setOpenFilter: (k: ColumnFilter | null) => void
  active: string | undefined
  onClear: () => void
  onSelect: (value: string) => void
  className?: string
}) {
  const isOpen = openFilter === filterKey
  const options = columnFilterOptions[filterKey]
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [dropdownPos, setDropdownPos] = useState({ top: 0, left: 0 })

  useEffect(() => {
    if (isOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect()
      setDropdownPos({ top: rect.bottom + 6, left: rect.left })
    }
  }, [isOpen])

  return (
    <th className={`text-left px-4 py-3 ${className ?? ''}`}>
      <div data-column-filter="true">
        <button
          ref={buttonRef}
          onClick={() => setOpenFilter(isOpen ? null : filterKey)}
          className={`flex items-center gap-1.5 transition ${
            active ? 'text-brand-base' : 'text-muted hover:text-ink'
          }`}
        >
          <span className="text-[10px] font-semibold uppercase tracking-widest whitespace-nowrap">{label}</span>
          <svg
            width="8"
            height="6"
            viewBox="0 0 8 6"
            fill="none"
            className={`flex-shrink-0 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`}
          >
            <path d="M1 1l3 3 3-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {active && <span className="w-1.5 h-1.5 rounded-full bg-brand-base flex-shrink-0" />}
        </button>

        {isOpen && typeof document !== 'undefined' && createPortal(
          <div
            data-column-filter="true"
            style={{ position: 'fixed', top: dropdownPos.top, left: dropdownPos.left, zIndex: 9999 }}
            className="bg-white border border-bdr rounded-xl shadow-lg py-1.5 min-w-[170px]"
          >
            <button
              onClick={() => { onClear(); setOpenFilter(null) }}
              className={`flex items-center w-full px-3.5 py-2 text-xs text-left transition ${
                !active ? 'text-brand-base font-semibold bg-brand-pale' : 'text-muted hover:bg-surf'
              }`}
            >
              Todos
            </button>
            <div className="h-px bg-bdr mx-2 my-1" />
            {options.map((option) => (
              <button
                key={option}
                onClick={() => { onSelect(option); setOpenFilter(null) }}
                className={`flex items-center w-full px-3.5 py-2 text-xs text-left transition ${
                  active === option
                    ? 'text-brand-base font-semibold bg-brand-pale'
                    : 'text-ink hover:bg-surf'
                }`}
              >
                {option}
              </button>
            ))}
          </div>,
          document.body
        )}
      </div>
    </th>
  )
}

const dropdownActions = [
  { label: 'Agendar', danger: false },
  { label: 'Marcar como paciente', danger: false },
  { label: 'Transferir para assistente', danger: false },
  { label: 'Retomar contato', danger: false },
  { label: 'Agendamento cancelado', danger: true },
  { label: 'Não compareceu', danger: true },
]

export default function LeadsPage() {
  const [activeTab, setActiveTab] = useState<FilterTab>('Todos')
  const [search, setSearch] = useState('')
  const [openDropdownId, setOpenDropdownId] = useState<number | null>(null)
  const [columnFilters, setColumnFilters] = useState<Partial<Record<ColumnFilter, string>>>({})
  const [openColumnFilter, setOpenColumnFilter] = useState<ColumnFilter | null>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Read URL params on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const stage = params.get('stage')
    if (stage && (allStages as string[]).includes(stage)) {
      setActiveTab(stage as FunnelStage)
    }
    const filters: Partial<Record<ColumnFilter, string>> = {}
    const diagnosis = params.get('diagnosis')
    if (diagnosis) filters.diagnosis = diagnosis
    const conversationPhase = params.get('conversationPhase')
    if (conversationPhase) filters.conversationPhase = conversationPhase
    const interestLevel = params.get('interestLevel')
    if (interestLevel) filters.interestLevel = interestLevel
    if (Object.keys(filters).length > 0) setColumnFilters(filters)
  }, [])

  // Click outside for actions dropdown
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenDropdownId(null)
      }
    }
    if (openDropdownId !== null) {
      document.addEventListener('mousedown', handleClick)
    }
    return () => document.removeEventListener('mousedown', handleClick)
  }, [openDropdownId])

  // Click outside for column filter dropdowns
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (!(e.target as Element).closest('[data-column-filter]')) {
        setOpenColumnFilter(null)
      }
    }
    if (openColumnFilter !== null) {
      document.addEventListener('mousedown', handleClick)
    }
    return () => document.removeEventListener('mousedown', handleClick)
  }, [openColumnFilter])

  const filteredLeads = leads.filter((lead) => {
    const matchesTab = activeTab === 'Todos' || lead.funnelStage === activeTab
    const matchesSearch =
      search === '' ||
      lead.name.toLowerCase().includes(search.toLowerCase()) ||
      lead.procedure.toLowerCase().includes(search.toLowerCase())
    const matchesSource = !columnFilters.source || lead.source === columnFilters.source
    const matchesFunnelStage = !columnFilters.funnelStage || lead.funnelStage === columnFilters.funnelStage
    const matchesConversationPhase = !columnFilters.conversationPhase || lead.conversationPhase === columnFilters.conversationPhase
    const matchesProcedure = !columnFilters.procedure || lead.procedure === columnFilters.procedure
    const matchesDiagnosis = !columnFilters.diagnosis || lead.diagnosis === columnFilters.diagnosis
    const matchesInterestLevel = !columnFilters.interestLevel || lead.interestLevel === columnFilters.interestLevel
    return matchesTab && matchesSearch && matchesSource && matchesFunnelStage && matchesConversationPhase && matchesProcedure && matchesDiagnosis && matchesInterestLevel
  })

  const tabCounts: Record<FilterTab, number> = {
    Todos: leads.length,
    Novo: leads.filter((l) => l.funnelStage === 'Novo').length,
    Lead: leads.filter((l) => l.funnelStage === 'Lead').length,
    'Pré-agendamento': leads.filter((l) => l.funnelStage === 'Pré-agendamento').length,
    Agendado: leads.filter((l) => l.funnelStage === 'Agendado').length,
    Paciente: leads.filter((l) => l.funnelStage === 'Paciente').length,
  }

  const filterTabs: FilterTab[] = ['Todos', ...allStages]

  const activeColumnFilterCount = Object.keys(columnFilters).length

  function makeFilterProps(filterKey: ColumnFilter) {
    return {
      filterKey,
      openFilter: openColumnFilter,
      setOpenFilter: setOpenColumnFilter,
      active: columnFilters[filterKey],
      onClear: () => setColumnFilters((f) => { const n = { ...f }; delete n[filterKey]; return n }),
      onSelect: (v: string) => setColumnFilters((f) => ({ ...f, [filterKey]: v })),
    }
  }

  return (
    <div className="flex flex-col gap-5 max-w-[1200px] mx-auto">

      {/* Top bar */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-ink tracking-tight">Leads</h1>
          <p className="text-sm text-muted mt-0.5">{leads.length} leads no sistema · atualizado em tempo real</p>
        </div>
      </div>

      {/* Filter tabs + search */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex items-center gap-1 overflow-x-auto pb-0.5 flex-1">
          {filterTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-semibold transition whitespace-nowrap ${
                activeTab === tab
                  ? 'bg-brand-dark text-white shadow-xs'
                  : 'text-muted hover:text-ink hover:bg-surf border border-bdr bg-white'
              }`}
            >
              {tab}
              <span className={`text-xs font-bold rounded-pill px-1.5 py-0 ${
                activeTab === tab ? 'text-white/70' : 'text-muted'
              }`}>
                {tabCounts[tab]}
              </span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          {activeColumnFilterCount > 0 && (
            <button
              onClick={() => setColumnFilters({})}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-brand-pale text-brand-base border border-brand-light/40 hover:bg-brand-light/20 transition whitespace-nowrap"
            >
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M2 2l6 6M8 2L2 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
              {activeColumnFilterCount} filtro{activeColumnFilterCount > 1 ? 's' : ''}
            </button>
          )}
          <div className="flex items-center gap-2 bg-white border border-bdr rounded-lg px-3 py-2 sm:w-52">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-muted flex-shrink-0">
              <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.3" />
              <path d="M9.5 9.5L12.5 12.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
            <input
              type="text"
              placeholder="Buscar lead..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent text-sm text-ink placeholder:text-muted/60 border-none outline-none w-full"
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-bdr rounded-xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table-auto w-full text-sm">
            <thead>
              <tr className="border-b border-bdr bg-surf">
                <th className="text-left px-5 py-3 text-[10px] font-semibold text-muted uppercase tracking-widest min-w-[200px]">Lead</th>
                <FilterableHeader label="Origem" {...makeFilterProps('source')} className="min-w-[110px]" />
                <FilterableHeader label="Status" {...makeFilterProps('funnelStage')} className="min-w-[140px]" />
                <FilterableHeader label="Fase" {...makeFilterProps('conversationPhase')} className="min-w-[200px]" />
                <FilterableHeader label="Procedimento" {...makeFilterProps('procedure')} className="min-w-[180px]" />
                <FilterableHeader label="Diagnóstico" {...makeFilterProps('diagnosis')} className="min-w-[180px]" />
                <FilterableHeader label="Interesse" {...makeFilterProps('interestLevel')} className="min-w-[150px]" />
                <th className="text-left px-4 py-3 text-[10px] font-semibold text-muted uppercase tracking-widest min-w-[160px]">Ação sugerida</th>
                <th className="text-left px-4 py-3 text-[10px] font-semibold text-muted uppercase tracking-widest min-w-[100px]">Última interação</th>
                <th className="text-left px-4 py-3 text-[10px] font-semibold text-muted uppercase tracking-widest min-w-[80px]">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.map((lead) => (
                <tr
                  key={lead.id}
                  className="border-b border-bdr/50 hover:bg-surf transition group"
                >
                  {/* Lead */}
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: avatarGradientMap[lead.avatarGradient] ?? 'linear-gradient(135deg, #3EA38C, #152E28)' }}
                      >
                        <span className="text-white text-xs font-bold">{lead.initials}</span>
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-ink text-sm leading-tight truncate">{lead.name}</p>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <p className="text-xs text-muted truncate">{lead.phone}</p>
                          <span className="text-[10px] font-medium bg-surf border border-bdr rounded-pill px-1.5 py-0.5 text-muted flex-shrink-0">
                            {lead.state}
                          </span>
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Origem */}
                  <td className="px-4 py-3.5">
                    <span className={`text-xs font-semibold rounded-pill px-2.5 py-0.5 ${sourceBadgeClass(lead.source)}`}>
                      {lead.source}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="px-4 py-3.5">
                    <span className={`text-xs font-semibold rounded-pill px-2.5 py-0.5 ${stageBadgeClass(lead.funnelStage)}`}>
                      {lead.funnelStage}
                    </span>
                  </td>

                  {/* Fase */}
                  <td className="px-4 py-3.5">
                    <span className="text-xs text-muted leading-snug">
                      {lead.conversationPhase.startsWith('Encaminhado') ? (
                        <>
                          <span className="text-brand-base font-medium">Encaminhado</span>
                          {lead.conversationPhase.replace('Encaminhado', '')}
                        </>
                      ) : (
                        lead.conversationPhase
                      )}
                    </span>
                  </td>

                  {/* Procedimento */}
                  <td className="px-4 py-3.5">
                    <span className="text-sm text-ink">{lead.procedure}</span>
                  </td>

                  {/* Diagnóstico */}
                  <td className="px-4 py-3.5">
                    <span className={`text-xs font-semibold rounded-pill px-2.5 py-0.5 ${diagnosisBadgeClass(lead.diagnosis)}`}>
                      {lead.diagnosis}
                    </span>
                  </td>

                  {/* Nível de interesse */}
                  <td className="px-4 py-3.5">
                    <InterestDots level={lead.interestLevel} />
                  </td>

                  {/* Ação sugerida */}
                  <td className="px-4 py-3.5">
                    <span className="text-xs text-muted italic">{lead.suggestedAction}</span>
                  </td>

                  {/* Última interação */}
                  <td className="px-4 py-3.5">
                    <span className="text-xs text-muted whitespace-nowrap">{lead.lastInteraction}</span>
                  </td>

                  {/* Ações */}
                  <td className="px-4 py-3.5">
                    <div className="relative" ref={openDropdownId === lead.id ? dropdownRef : undefined}>
                      <button
                        onClick={() => setOpenDropdownId(openDropdownId === lead.id ? null : lead.id)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surf border border-transparent hover:border-bdr transition text-muted hover:text-ink"
                        title="Mais ações"
                      >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <circle cx="8" cy="3.5" r="1" fill="currentColor" />
                          <circle cx="8" cy="8" r="1" fill="currentColor" />
                          <circle cx="8" cy="12.5" r="1" fill="currentColor" />
                        </svg>
                      </button>

                      {openDropdownId === lead.id && (
                        <div className="absolute right-0 top-9 z-10 bg-white border border-bdr rounded-xl shadow-lg py-1.5 w-48">
                          {dropdownActions.map((action) => (
                            <button
                              key={action.label}
                              onClick={() => setOpenDropdownId(null)}
                              className={`flex items-center gap-2 w-full px-4 py-2 text-sm text-left transition ${
                                action.danger
                                  ? 'text-danger hover:bg-red-50'
                                  : 'text-ink hover:bg-surf'
                              }`}
                            >
                              {action.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredLeads.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-12 h-12 rounded-full bg-surf flex items-center justify-center mb-3">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-muted">
                <circle cx="10" cy="7" r="4" stroke="currentColor" strokeWidth="1.5" />
                <path d="M3 18c0-3.866 3.134-7 7-7s7 3.134 7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <p className="text-sm font-semibold text-ink mb-1">Nenhum lead encontrado</p>
            <p className="text-xs text-muted">Tente mudar os filtros ou aguarde novos leads chegarem</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-xs text-muted">
        <span>Mostrando {filteredLeads.length} de {leads.length} leads</span>
        <div className="flex items-center gap-1">
          <button className="bg-surf border border-bdr rounded-md px-3 py-1.5 font-medium text-ink hover:bg-brand-pale hover:border-brand-light transition disabled:opacity-40">
            ← Anterior
          </button>
          <span className="px-3 py-1.5 bg-brand-dark text-white rounded-md font-semibold">1</span>
          <button className="bg-surf border border-bdr rounded-md px-3 py-1.5 font-medium text-ink hover:bg-brand-pale hover:border-brand-light transition">
            Próximo →
          </button>
        </div>
      </div>

    </div>
  )
}
