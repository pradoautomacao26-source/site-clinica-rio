'use client'

import { usePathname } from 'next/navigation'

const pageTitles: Record<string, { title: string; breadcrumb: string[] }> = {
  '/dashboard': { title: 'Dashboard', breadcrumb: ['Dashboard'] },
  '/leads': { title: 'Leads', breadcrumb: ['Dashboard', 'Leads'] },
  '/schedule': { title: 'Agenda', breadcrumb: ['Dashboard', 'Agenda'] },
  '/metrics': { title: 'Métricas', breadcrumb: ['Dashboard', 'Métricas'] },
  '/reports': { title: 'Relatórios', breadcrumb: ['Dashboard', 'Relatórios'] },
  '/settings': { title: 'Configurações', breadcrumb: ['Dashboard', 'Configurações'] },
}

export default function Header() {
  const pathname = usePathname()
  const pageInfo = pageTitles[pathname] ?? { title: 'Dashboard', breadcrumb: ['Dashboard'] }

  return (
    <header className="h-16 flex-shrink-0 bg-white border-b border-bdr flex items-center px-6 gap-4">
      {/* Left: title + breadcrumb */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 text-xs text-muted mb-0.5">
          {pageInfo.breadcrumb.map((crumb, idx) => (
            <span key={idx} className="flex items-center gap-1.5">
              {idx > 0 && (
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M3.5 2L6.5 5L3.5 8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
              <span className={idx === pageInfo.breadcrumb.length - 1 ? 'text-ink font-medium' : ''}>
                {crumb}
              </span>
            </span>
          ))}
        </div>
        <h1 className="text-lg font-bold text-ink tracking-tight leading-none">
          {pageInfo.title}
        </h1>
      </div>

      {/* Search bar (hidden on small screens) */}
      <div className="hidden md:flex items-center gap-2 bg-surf border border-bdr rounded-lg px-3 py-2 w-56">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-muted flex-shrink-0">
          <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.3" />
          <path d="M9.5 9.5L12.5 12.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
        <input
          type="text"
          placeholder="Buscar..."
          className="bg-transparent text-sm text-ink placeholder:text-muted/60 border-none outline-none w-full"
        />
      </div>

      {/* Notification bell */}
      <button className="relative bg-surf border border-bdr rounded-lg p-2 hover:bg-brand-pale hover:border-brand-light transition">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-ink">
          <path d="M8 1.5C5.515 1.5 3.5 3.515 3.5 6V9.5L2 11H14L12.5 9.5V6C12.5 3.515 10.485 1.5 8 1.5Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M6.5 11.5C6.5 12.328 7.172 13 8 13C8.828 13 9.5 12.328 9.5 11.5" stroke="currentColor" strokeWidth="1.3" />
        </svg>
        <span className="absolute top-1 right-1 w-2 h-2 bg-danger rounded-full border border-white" />
      </button>

      {/* User avatar */}
      <div className="flex items-center gap-2.5 cursor-pointer group">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-base to-brand-dark flex items-center justify-center">
          <span className="text-white text-xs font-bold">CS</span>
        </div>
        <div className="hidden md:block">
          <p className="text-sm font-semibold text-ink leading-none">Clínica Silva</p>
          <p className="text-xs text-muted">Admin</p>
        </div>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-muted hidden md:block">
          <path d="M3 5L7 9L11 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </header>
  )
}
