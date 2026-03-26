'use client'

import { useState } from 'react'
import { appointments } from '@/lib/data'

const DAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
const MONTHS = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro']

const calendarDays = [
  { day: 23, prev: true }, { day: 24, prev: true }, { day: 25, prev: true },
  { day: 26, prev: true }, { day: 27, prev: true }, { day: 28, prev: true }, { day: 1 },
  { day: 2 }, { day: 3 }, { day: 4 }, { day: 5 }, { day: 6 }, { day: 7 }, { day: 8 },
  { day: 9 }, { day: 10 }, { day: 11 }, { day: 12 }, { day: 13 }, { day: 14 }, { day: 15 },
  { day: 16 }, { day: 17 }, { day: 18, today: true }, { day: 19 }, { day: 20 }, { day: 21 }, { day: 22 },
  { day: 23 }, { day: 24 }, { day: 25 }, { day: 26 }, { day: 27 }, { day: 28 }, { day: 29 },
  { day: 30 }, { day: 31 }, { day: 1, next: true }, { day: 2, next: true }, { day: 3, next: true }, { day: 4, next: true }, { day: 5, next: true },
]

const timeSlots = [
  '08:00','09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00',
]

const dayAppointments = [
  {
    id: 1, time: '09:00', endTime: '09:45', duration: '45 min',
    name: 'Ana Ferreira', procedure: 'Harmonização Facial',
    phone: '(11) 99123-4567', initials: 'AF',
    color: 'bg-brand-pale border-brand-base/40 text-brand-dark',
    dot: 'bg-brand-base',
  },
  {
    id: 2, time: '11:00', endTime: '11:30', duration: '30 min',
    name: 'Juliana Santos', procedure: 'Botox',
    phone: '(21) 97890-1234', initials: 'JS',
    color: 'bg-brand-pale border-brand-base/40 text-brand-dark',
    dot: 'bg-brand-soft',
  },
  {
    id: 3, time: '14:30', endTime: '15:30', duration: '60 min',
    name: 'Carla Mendes', procedure: 'Skinbooster',
    phone: '(21) 97345-6789', initials: 'CM',
    color: 'bg-brand-pale border-brand-base/40 text-brand-dark',
    dot: 'bg-brand-light',
  },
  {
    id: 4, time: '16:00', endTime: '17:30', duration: '90 min',
    name: 'Pedro Alves', procedure: 'Laser CO2',
    phone: '(31) 95567-8901', initials: 'PA',
    color: 'bg-amber-50 border-amber-300/60 text-amber-900',
    dot: 'bg-amber-400',
  },
]

const upcoming = [
  { date: 'Hoje, 18 Mar', name: 'Ana Ferreira', procedure: 'Harmonização', time: '09:00' },
  { date: 'Hoje, 18 Mar', name: 'Juliana Santos', procedure: 'Botox', time: '11:00' },
  { date: 'Hoje, 18 Mar', name: 'Carla Mendes', procedure: 'Skinbooster', time: '14:30' },
  { date: 'Sex, 20 Mar', name: 'Mariana Lima', procedure: 'Peeling', time: '10:00' },
  { date: 'Sex, 20 Mar', name: 'Bruno Costa', procedure: 'Bioestimulador', time: '15:00' },
]

export default function SchedulePage() {
  const [selectedDay, setSelectedDay] = useState(18)
  const [showModal, setShowModal] = useState(false)

  return (
    <div className="flex flex-col gap-6 max-w-[1200px] mx-auto">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink">Agenda</h1>
          <p className="text-sm text-muted mt-0.5">Março 2026 · 4 consultas hoje</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-2 bg-brand-dark text-white text-sm font-semibold px-5 py-2.5 rounded-pill hover:bg-brand-mid hover:-translate-y-0.5 transition shadow-green"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 2v10M2 7h10" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
          Nova Consulta
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[280px_1fr] gap-4">
        {/* ── Left Panel ── */}
        <div className="flex flex-col gap-4">
          {/* Mini Calendar */}
          <div className="bg-white border border-bdr rounded-xl p-5 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <button className="w-7 h-7 rounded-lg bg-surf border border-bdr flex items-center justify-center hover:bg-surf-2 transition">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M9 11L5 7l4-4" stroke="#6B6E68" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
              <h3 className="text-sm font-bold text-ink">Março 2026</h3>
              <button className="w-7 h-7 rounded-lg bg-surf border border-bdr flex items-center justify-center hover:bg-surf-2 transition">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M5 3l4 4-4 4" stroke="#6B6E68" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
            </div>
            <div className="grid grid-cols-7 mb-2">
              {DAYS.map((d) => (
                <div key={d} className="text-center text-[10px] font-semibold text-muted py-1">{d}</div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-y-0.5">
              {calendarDays.map((d, i) => (
                <button
                  key={i}
                  onClick={() => !d.prev && !d.next && setSelectedDay(d.day)}
                  className={`
                    aspect-square flex items-center justify-center rounded-lg text-xs font-medium transition
                    ${d.prev || d.next ? 'text-bdr-2 cursor-default' : 'hover:bg-surf cursor-pointer'}
                    ${d.today ? 'bg-brand-dark text-white font-bold hover:bg-brand-mid' : ''}
                    ${!d.today && !d.prev && !d.next && d.day === selectedDay ? 'bg-brand-pale text-brand-base font-semibold ring-1 ring-brand-light' : ''}
                    ${!d.today && !d.prev && !d.next && d.day !== selectedDay ? 'text-ink' : ''}
                  `}
                >
                  {d.day}
                </button>
              ))}
            </div>
          </div>

          {/* Upcoming Appointments */}
          <div className="bg-white border border-bdr rounded-xl p-5 shadow-xs flex-1">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-ink">Próximas Consultas</h3>
              <span className="text-xs font-semibold bg-brand-pale text-brand-base border border-brand-light/30 rounded-pill px-2 py-0.5">
                {upcoming.length}
              </span>
            </div>
            <div className="flex flex-col gap-3">
              {upcoming.map((a, i) => (
                <div key={i} className="flex items-start gap-3 group cursor-pointer">
                  <div className="w-1.5 rounded-full bg-brand-base mt-1 self-stretch min-h-[32px] group-hover:bg-brand-dark transition" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-muted">{a.date} · {a.time}</p>
                    <p className="text-sm font-semibold text-ink mt-0.5">{a.name}</p>
                    <p className="text-xs text-muted">{a.procedure}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Day View ── */}
        <div className="bg-white border border-bdr rounded-xl shadow-xs overflow-hidden">
          {/* Day header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-bdr bg-surf">
            <div className="flex items-center gap-3">
              <button className="w-8 h-8 rounded-lg bg-white border border-bdr flex items-center justify-center hover:bg-surf-2 transition">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M9 11L5 7l4-4" stroke="#6B6E68" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
              <div>
                <h2 className="text-base font-bold text-ink tracking-tight">Quarta, 18 de Março</h2>
                <p className="text-xs text-muted">4 consultas agendadas</p>
              </div>
              <button className="w-8 h-8 rounded-lg bg-white border border-bdr flex items-center justify-center hover:bg-surf-2 transition">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M5 3l4 4-4 4" stroke="#6B6E68" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
            </div>
            <div className="flex items-center gap-2 text-xs">
              {['Dia', 'Semana', 'Mês'].map((v) => (
                <button key={v} className={`px-3 py-1.5 rounded-lg font-medium transition ${v === 'Dia' ? 'bg-brand-dark text-white' : 'text-muted hover:bg-surf-2'}`}>{v}</button>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div className="overflow-y-auto" style={{ maxHeight: 'calc(100vh - 280px)' }}>
            <div className="relative">
              {timeSlots.map((slot, idx) => (
                <div key={slot} className="flex border-b border-bdr/50 min-h-[72px]">
                  <div className="w-16 flex-shrink-0 flex items-start justify-end pr-3 pt-2">
                    <span className="text-[11px] font-medium text-muted">{slot}</span>
                  </div>
                  <div className="flex-1 relative border-l border-bdr/50 px-3 py-1.5">
                    {/* Appointment blocks */}
                    {dayAppointments.filter((a) => {
                      const hour = parseInt(a.time.split(':')[0])
                      const slotHour = parseInt(slot.split(':')[0])
                      const slotMin = parseInt(slot.split(':')[1])
                      const aMin = parseInt(a.time.split(':')[1])
                      return hour === slotHour && aMin >= slotMin && aMin < slotMin + 60
                    }).map((appt) => (
                      <div
                        key={appt.id}
                        className={`border rounded-lg px-3 py-2 cursor-pointer hover:shadow-sm transition group ${appt.color}`}
                      >
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full flex-shrink-0 ${appt.dot}`} />
                          <span className="text-xs font-bold">{appt.time} – {appt.endTime}</span>
                          <span className="text-xs opacity-60">· {appt.duration}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1.5">
                          <div className="w-6 h-6 rounded-full bg-brand-dark/20 flex items-center justify-center flex-shrink-0">
                            <span className="text-[9px] font-bold text-brand-dark">{appt.initials}</span>
                          </div>
                          <div>
                            <p className="text-sm font-semibold leading-tight">{appt.name}</p>
                            <p className="text-xs opacity-70">{appt.procedure} · {appt.phone}</p>
                          </div>
                          <div className="ml-auto flex gap-1.5 opacity-0 group-hover:opacity-100 transition">
                            <button className="w-6 h-6 rounded bg-white/60 flex items-center justify-center hover:bg-white transition">
                              <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 10l2.5-1 5.5-5.5-1.5-1.5L3 7.5 2 10z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/></svg>
                            </button>
                            <button className="w-6 h-6 rounded bg-white/60 flex items-center justify-center hover:bg-red-50 transition">
                              <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M9 3L3 9M3 3l6 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* New Appointment Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-lg w-full max-w-md mx-4 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-bdr">
              <h2 className="text-base font-bold text-ink">Nova Consulta</h2>
              <button onClick={() => setShowModal(false)} className="w-8 h-8 rounded-full bg-surf flex items-center justify-center hover:bg-surf-2 transition">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M10.5 3.5L3.5 10.5M3.5 3.5l7 7" stroke="#6B6E68" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </button>
            </div>
            <div className="p-6 flex flex-col gap-4">
              {[
                { label: 'Paciente', placeholder: 'Nome do paciente', type: 'text' },
                { label: 'Procedimento', placeholder: 'Ex: Botox, Harmonização...', type: 'text' },
                { label: 'Data', placeholder: '', type: 'date' },
                { label: 'Horário', placeholder: '', type: 'time' },
                { label: 'Duração', placeholder: 'Ex: 30min', type: 'text' },
              ].map((f) => (
                <div key={f.label}>
                  <label className="block text-xs font-semibold text-muted mb-1.5 uppercase tracking-wide">{f.label}</label>
                  <input
                    type={f.type}
                    placeholder={f.placeholder}
                    className="w-full border border-bdr rounded-lg px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-brand-base focus:ring-2 focus:ring-brand-pale transition"
                  />
                </div>
              ))}
              <div className="flex gap-3 mt-2">
                <button onClick={() => setShowModal(false)} className="flex-1 border border-bdr rounded-pill py-2.5 text-sm font-medium text-muted hover:bg-surf transition">
                  Cancelar
                </button>
                <button onClick={() => setShowModal(false)} className="flex-1 bg-brand-dark text-white rounded-pill py-2.5 text-sm font-semibold hover:bg-brand-mid transition">
                  Agendar →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
