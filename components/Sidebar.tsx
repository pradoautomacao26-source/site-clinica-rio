'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
  {
    href: '/dashboard',
    label: 'Dashboard',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="1" y="1" width="6.5" height="6.5" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <rect x="10.5" y="1" width="6.5" height="6.5" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <rect x="1" y="10.5" width="6.5" height="6.5" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <rect x="10.5" y="10.5" width="6.5" height="6.5" rx="2" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    href: '/leads',
    label: 'Leads',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="9" cy="5.5" r="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="M2 15c0-3.314 3.134-6 7-6s7 2.686 7 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    href: '/schedule',
    label: 'Agenda',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="2" y="3" width="14" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6 1.5V4.5M12 1.5V4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M2 7.5H16" stroke="currentColor" strokeWidth="1.5" />
        <path d="M5.5 11H9M5.5 13.5H12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    href: '/metrics',
    label: 'Métricas',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M2 14L6.5 9L9.5 12L13 7L16 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M2 16H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    href: '/reports',
    label: 'Relatórios',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="3" y="2" width="12" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6 6h6M6 9h6M6 12h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    href: '/settings',
    label: 'Configurações',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="9" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M9 1.5v2M9 14.5v2M1.5 9h2M14.5 9h2M3.57 3.57l1.42 1.42M13.01 13.01l1.42 1.42M14.43 3.57l-1.42 1.42M4.99 13.01l-1.42 1.42" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-[232px] flex-shrink-0 h-screen flex flex-col bg-white border-r border-bdr overflow-y-auto scrollbar-thin">
      {/* Logo */}
      <div className="px-5 py-5 flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-brand-dark flex items-center justify-center flex-shrink-0">
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
            <path d="M10 2L12.5 7H17.5L13.5 10.5L15 16L10 13L5 16L6.5 10.5L2.5 7H7.5L10 2Z" fill="white" fillOpacity="0.9" />
          </svg>
        </div>
        <span className="text-xl font-bold tracking-tight">
          <span className="text-ink">Aes</span>
          <span className="text-brand-base">thetix</span>
        </span>
      </div>

      {/* Nav section label */}
      <div className="px-5 pt-4 pb-2">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-muted/60">Menu</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 flex flex-col gap-0.5">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium text-sm transition-all ${
                isActive
                  ? 'bg-brand-dark text-white shadow-xs'
                  : 'text-muted hover:text-ink hover:bg-surf'
              }`}
            >
              <span className={isActive ? 'text-white' : 'text-current'}>
                {item.icon}
              </span>
              {item.label}
              {item.label === 'Leads' && (
                <span className={`ml-auto text-[10px] font-bold px-1.5 py-0.5 rounded-pill ${
                  isActive ? 'bg-white/20 text-white' : 'bg-brand-pale text-brand-base'
                }`}>
                  33
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      {/* Divider */}
      <div className="mx-4 my-3 border-t border-bdr" />

      {/* User card */}
      <div className="px-3 pb-4">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-surf transition cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-base to-brand-dark flex items-center justify-center flex-shrink-0">
            <span className="text-white text-xs font-bold">CS</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-ink truncate">Clínica Silva</p>
            <p className="text-xs text-muted truncate">Administrador</p>
          </div>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-muted flex-shrink-0">
            <path d="M5 3L9 7L5 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </aside>
  )
}
