'use client'

import { useState } from 'react'
import { funnelBottleneck } from '@/lib/data'

export default function ReportsPage() {
  const [exported, setExported] = useState(false)

  function handleExport() {
    setExported(true)
    setTimeout(() => setExported(false), 2500)
  }

  const sections = [
    {
      id: 'visao-geral',
      title: 'Visão Geral',
      description: 'Resumo dos principais indicadores do período selecionado',
      items: ['Total de leads', 'Taxa de conversão', 'Agendamentos realizados', 'Tempo médio até agendamento'],
    },
    {
      id: 'funil',
      title: 'Funil',
      description: 'Distribuição e progressão dos leads por estágio',
      items: ['Leads por fase atual', 'Jornada dos leads (taxas por etapa)', 'Fase da conversa'],
    },
    {
      id: 'gargalo',
      title: 'Gargalo do Funil',
      description: 'Principal ponto de perda identificado no período',
      items: [funnelBottleneck.message, `Queda de ${funnelBottleneck.dropPercent}% entre Lead e Pré-agendamento`],
    },
    {
      id: 'fase-conversa',
      title: 'Fase da Conversa',
      description: 'Distribuição dos leads por fase do atendimento',
      items: ['Boas-vindas', 'Explicação do procedimento', 'Discussão de valores', 'Encaminhado — agendamento', 'Encaminhado — dúvida'],
    },
  ]

  return (
    <div className="flex flex-col gap-6 max-w-[900px] mx-auto">

      {/* Cabeçalho */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink">Relatórios</h1>
          <p className="text-sm text-muted mt-0.5">Exporte um relatório consolidado do desempenho da clínica</p>
        </div>
        <button
          onClick={handleExport}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-pill text-sm font-semibold transition shadow-xs ${
            exported ? 'bg-emerald-500 text-white' : 'bg-brand-dark text-white hover:bg-brand-mid'
          }`}
        >
          {exported ? (
            <>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2.5 7L5.5 10L11.5 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Exportado!
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M7 2v7M4 6l3 3 3-3M2 10v1.5A1.5 1.5 0 003.5 13h7a1.5 1.5 0 001.5-1.5V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Exportar Relatório
            </>
          )}
        </button>
      </div>

      {/* O que será incluído */}
      <div className="bg-white border border-bdr rounded-xl p-6 shadow-xs">
        <p className="text-[10px] font-bold uppercase tracking-widest text-muted/70 mb-4">O que será incluído no relatório</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {sections.map((section) => (
            <div key={section.id} className="flex gap-3 p-4 bg-surf rounded-xl border border-bdr/60">
              <div className="w-7 h-7 rounded-lg bg-brand-pale flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-brand-base">
                  <rect x="2" y="1.5" width="10" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
                  <path d="M4.5 5h5M4.5 7.5h5M4.5 10h3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-bold text-ink mb-0.5">{section.title}</p>
                <p className="text-xs text-muted mb-2">{section.description}</p>
                <ul className="flex flex-col gap-0.5">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-center gap-1.5 text-xs text-muted">
                      <span className="w-1 h-1 rounded-full bg-brand-base flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Nota */}
      <div className="flex items-start gap-3 p-4 bg-brand-pale/50 border border-brand-light/30 rounded-xl">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-brand-base flex-shrink-0 mt-0.5">
          <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.3" />
          <path d="M8 5.5V8.5M8 10.5V11" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
        <p className="text-xs text-brand-dark">
          O relatório é gerado com base nos dados do período selecionado no dashboard. Para alterar o período, volte ao
          <span className="font-semibold"> Dashboard</span> e selecione o filtro desejado antes de exportar.
        </p>
      </div>

    </div>
  )
}
