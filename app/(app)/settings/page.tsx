'use client'

import { useState } from 'react'
import { teamMembers } from '@/lib/data'

const tabs = ['Perfil', 'Equipe', 'WhatsApp', 'Notificações']

function Toggle({ defaultOn = false }: { defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn)
  return (
    <button
      onClick={() => setOn(!on)}
      className={`relative w-10 h-6 rounded-pill transition-colors duration-200 ${on ? 'bg-brand-dark' : 'bg-bdr-2'}`}
    >
      <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-xs transition-all duration-200 ${on ? 'left-[18px]' : 'left-0.5'}`} />
    </button>
  )
}

function Input({ label, value, type = 'text' }: { label: string; value?: string; type?: string }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-muted mb-1.5 uppercase tracking-wide">{label}</label>
      <input
        type={type}
        defaultValue={value}
        className="w-full border border-bdr rounded-lg px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-brand-base focus:ring-2 focus:ring-brand-pale transition bg-white"
      />
    </div>
  )
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('Perfil')

  return (
    <div className="flex flex-col gap-6 max-w-[1200px] mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-ink">Configurações</h1>
        <p className="text-sm text-muted mt-0.5">Gerencie sua conta, equipe e integrações</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* ── Left Tab Nav ── */}
        <div className="lg:w-52 flex-shrink-0">
          <nav className="flex flex-col gap-0.5">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-left transition ${
                  activeTab === tab
                    ? 'bg-brand-dark text-white shadow-xs'
                    : 'text-muted hover:text-ink hover:bg-surf'
                }`}
              >
                {tab === 'Perfil' && (
                  <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                    <circle cx="7.5" cy="4.5" r="2.5" stroke="currentColor" strokeWidth="1.3" />
                    <path d="M1.5 13c0-2.761 2.686-5 6-5s6 2.239 6 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                  </svg>
                )}
                {tab === 'Equipe' && (
                  <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                    <circle cx="5" cy="4.5" r="2" stroke="currentColor" strokeWidth="1.3" />
                    <circle cx="10.5" cy="4.5" r="2" stroke="currentColor" strokeWidth="1.3" />
                    <path d="M1 13c0-2.209 1.79-4 4-4M7 13c0-2.209 1.79-4 4-4s4 1.791 4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                  </svg>
                )}
                {tab === 'WhatsApp' && (
                  <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                    <path d="M7.5 1a6.5 6.5 0 100 13 6.5 6.5 0 000-13z" stroke="currentColor" strokeWidth="1.3" />
                    <path d="M5 8s.5 1.5 2.5 1.5S10 8 10 8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                    <circle cx="5.5" cy="6" r="0.75" fill="currentColor" />
                    <circle cx="9.5" cy="6" r="0.75" fill="currentColor" />
                  </svg>
                )}
                {tab === 'Notificações' && (
                  <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                    <path d="M7.5 1.5C5.015 1.5 3 3.515 3 6v3L1.5 11h12L12 9V6c0-2.485-2.015-4.5-4.5-4.5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
                    <path d="M6 11.5a1.5 1.5 0 003 0" stroke="currentColor" strokeWidth="1.3" />
                  </svg>
                )}
                {tab}
              </button>
            ))}
          </nav>
        </div>

        {/* ── Right Content Panel ── */}
        <div className="flex-1 min-w-0">

          {/* ── Perfil ── */}
          {activeTab === 'Perfil' && (
            <div className="bg-white border border-bdr rounded-xl overflow-hidden shadow-xs">
              <div className="px-6 py-4 border-b border-bdr">
                <h2 className="text-base font-bold text-ink">Informações do Perfil</h2>
                <p className="text-xs text-muted mt-0.5">Dados da sua conta e da clínica</p>
              </div>
              <div className="p-6 flex flex-col gap-6">
                {/* Avatar */}
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-base to-brand-dark flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xl font-bold">DS</span>
                  </div>
                  <div>
                    <button className="text-sm font-semibold text-brand-base hover:text-brand-soft transition">Alterar foto</button>
                    <p className="text-xs text-muted mt-0.5">JPG, PNG ou GIF. Máximo 2MB.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input label="Nome completo" value="Dra. Ana Silva" />
                  <Input label="Email" value="ana.silva@clinica.com.br" type="email" />
                  <Input label="Telefone" value="(11) 99999-0000" type="tel" />
                  <Input label="CRM / Registro" value="12345-SP" />
                </div>

                <div className="border-t border-bdr pt-5">
                  <p className="text-xs font-semibold text-muted uppercase tracking-wide mb-3">Dados da Clínica</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input label="Nome da Clínica" value="Clínica Silva" />
                    <Input label="CNPJ" value="12.345.678/0001-90" />
                    <Input label="Endereço" value="R. das Flores, 123 — São Paulo" />
                    <Input label="Site" value="clinicasilva.com.br" />
                  </div>
                </div>

                <div className="border-t border-bdr pt-5">
                  <p className="text-xs font-semibold text-muted uppercase tracking-wide mb-3">Segurança</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input label="Senha atual" type="password" value="••••••••" />
                    <Input label="Nova senha" type="password" />
                  </div>
                </div>

                <div className="flex justify-end gap-3">
                  <button className="px-5 py-2.5 border border-bdr rounded-pill text-sm font-medium text-muted hover:bg-surf transition">
                    Cancelar
                  </button>
                  <button className="px-5 py-2.5 bg-brand-dark text-white rounded-pill text-sm font-semibold hover:bg-brand-mid hover:-translate-y-0.5 transition shadow-green">
                    Salvar alterações →
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ── Equipe ── */}
          {activeTab === 'Equipe' && (
            <div className="bg-white border border-bdr rounded-xl overflow-hidden shadow-xs">
              <div className="px-6 py-4 border-b border-bdr flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-ink">Membros da Equipe</h2>
                  <p className="text-xs text-muted mt-0.5">{teamMembers.length} membros · 2 ativos</p>
                </div>
                <button className="inline-flex items-center gap-1.5 text-sm font-semibold bg-brand-dark text-white px-4 py-2 rounded-pill hover:bg-brand-mid transition">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M6 1v10M1 6h10" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                  Convidar
                </button>
              </div>
              <div className="divide-y divide-bdr">
                {teamMembers.map((m) => (
                  <div key={m.name} className="flex items-center gap-4 px-6 py-4 hover:bg-surf transition">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${m.gradient} flex items-center justify-center flex-shrink-0`}>
                      <span className="text-white text-sm font-bold">{m.initials}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-ink">{m.name}</p>
                      <p className="text-xs text-muted">{m.role}</p>
                    </div>
                    <span className={`text-xs font-semibold rounded-pill px-2.5 py-0.5 ${
                      m.status === 'Ativo' ? 'bg-brand-pale text-brand-base' : 'bg-surf-2 text-muted'
                    }`}>
                      {m.status}
                    </span>
                    <button className="text-muted hover:text-ink transition">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <circle cx="8" cy="3.5" r="1" fill="currentColor" />
                        <circle cx="8" cy="8" r="1" fill="currentColor" />
                        <circle cx="8" cy="12.5" r="1" fill="currentColor" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
              <div className="px-6 py-4 bg-surf border-t border-bdr">
                <p className="text-xs text-muted">Convites por e-mail · sem custo adicional no plano atual</p>
              </div>
            </div>
          )}

          {/* ── WhatsApp ── */}
          {activeTab === 'WhatsApp' && (
            <div className="flex flex-col gap-4">
              {/* Connection status */}
              <div className="bg-white border border-bdr rounded-xl p-6 shadow-xs">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h2 className="text-base font-bold text-ink">Conexão WhatsApp</h2>
                    <p className="text-xs text-muted mt-0.5">Número vinculado à plataforma</p>
                  </div>
                  <div className="flex items-center gap-2 bg-brand-pale border border-brand-light/30 rounded-pill px-3 py-1.5">
                    <span className="w-2 h-2 rounded-full bg-brand-base animate-pulse" />
                    <span className="text-xs font-semibold text-brand-base">Conectado</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-surf border border-bdr rounded-xl">
                  <div className="w-10 h-10 rounded-full bg-brand-lime flex items-center justify-center flex-shrink-0">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="#152E28">
                      <path d="M10 2a8 8 0 100 16A8 8 0 0010 2zm0 1.5a6.5 6.5 0 110 13 6.5 6.5 0 010-13zm-1.5 3.5v5l4 2.5.75-1.2-3.25-2V7H8.5z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-ink">(11) 99999-0000</p>
                    <p className="text-xs text-muted">Clínica Silva · WhatsApp Business API</p>
                  </div>
                  <button className="text-xs font-medium text-danger hover:text-red-700 transition border border-red-200 rounded-pill px-3 py-1.5">
                    Desconectar
                  </button>
                </div>
              </div>

              {/* Auto-response settings */}
              <div className="bg-white border border-bdr rounded-xl p-6 shadow-xs">
                <h3 className="text-sm font-bold text-ink mb-4">Configurações de Atendimento</h3>
                <div className="flex flex-col gap-5">
                  {[
                    { label: 'Resposta automática com IA', desc: 'IA responde imediatamente a novos leads', on: true },
                    { label: 'Fora do horário comercial', desc: 'Ativa respostas automáticas fora do expediente', on: true },
                    { label: 'Follow-up automático', desc: 'Envia follow-up após X horas sem resposta', on: false },
                    { label: 'Confirmação de consulta', desc: 'Envia lembrete 24h antes do agendamento', on: true },
                  ].map((s) => (
                    <div key={s.label} className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-ink">{s.label}</p>
                        <p className="text-xs text-muted mt-0.5">{s.desc}</p>
                      </div>
                      <Toggle defaultOn={s.on} />
                    </div>
                  ))}
                </div>
                <div className="mt-5 pt-4 border-t border-bdr">
                  <label className="block text-xs font-semibold text-muted mb-1.5 uppercase tracking-wide">Delay de resposta automática</label>
                  <select className="w-full border border-bdr rounded-lg px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-brand-base bg-white">
                    <option>Imediato (0 segundos)</option>
                    <option>30 segundos</option>
                    <option>1 minuto</option>
                    <option>2 minutos</option>
                  </select>
                  <p className="text-xs text-muted mt-1.5">Um pequeno delay deixa a resposta mais natural.</p>
                </div>
              </div>
            </div>
          )}

          {/* ── Notificações ── */}
          {activeTab === 'Notificações' && (
            <div className="bg-white border border-bdr rounded-xl overflow-hidden shadow-xs">
              <div className="px-6 py-4 border-b border-bdr">
                <h2 className="text-base font-bold text-ink">Preferências de Notificação</h2>
                <p className="text-xs text-muted mt-0.5">Escolha quando e como ser notificado</p>
              </div>
              <div className="divide-y divide-bdr">
                {[
                  { label: 'Novo lead capturado', desc: 'Sempre que um novo lead entrar no sistema', on: true },
                  { label: 'Lead sem resposta há +4h', desc: 'Alerta de lead aguardando atenção da equipe', on: true },
                  { label: 'Follow-up pendente', desc: 'Lembrete de follow-up agendado mas não enviado', on: true },
                  { label: 'Consulta confirmada', desc: 'Quando um paciente confirmar agendamento', on: true },
                  { label: 'Lead marcado como frio', desc: 'Lead inativo por mais de 30 dias', on: false },
                  { label: 'Relatório semanal', desc: 'Resumo de métricas toda segunda-feira às 9h', on: true },
                  { label: 'Metas atingidas', desc: 'Quando a clínica atingir metas de conversão', on: false },
                ].map((n) => (
                  <div key={n.label} className="flex items-center justify-between gap-4 px-6 py-4 hover:bg-surf transition">
                    <div>
                      <p className="text-sm font-semibold text-ink">{n.label}</p>
                      <p className="text-xs text-muted mt-0.5">{n.desc}</p>
                    </div>
                    <Toggle defaultOn={n.on} />
                  </div>
                ))}
              </div>
              <div className="px-6 py-4 border-t border-bdr">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-semibold text-muted uppercase tracking-wide">Canal de notificação</p>
                </div>
                <div className="flex gap-2">
                  {['Email', 'WhatsApp', 'Push'].map((c) => (
                    <label key={c} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" defaultChecked={c !== 'Push'} className="accent-brand-dark" />
                      <span className="text-sm text-ink">{c}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}
