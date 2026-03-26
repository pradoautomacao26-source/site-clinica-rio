'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // Simulate auth delay
    await new Promise((resolve) => setTimeout(resolve, 600))
    router.push('/dashboard')
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden">
      {/* LEFT PANEL */}
      <div className="hidden lg:flex lg:w-1/2 bg-brand-dark flex-col justify-between p-12 relative overflow-hidden">
        {/* Decorative grid */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute bottom-0 right-0 grid grid-cols-6 gap-3 p-8 opacity-20">
            {Array.from({ length: 36 }).map((_, i) => (
              <div
                key={i}
                className="w-10 h-10 rounded-xl bg-brand-base"
                style={{ opacity: Math.random() * 0.8 + 0.2 }}
              />
            ))}
          </div>
          <div className="absolute top-32 -left-16 w-64 h-64 rounded-full bg-brand-base opacity-10 blur-3xl" />
          <div className="absolute bottom-32 right-16 w-48 h-48 rounded-full bg-brand-soft opacity-15 blur-2xl" />
        </div>

        {/* Logo */}
        <div className="relative z-10">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-brand-base flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 2L12.5 7H17.5L13.5 10.5L15 16L10 13L5 16L6.5 10.5L2.5 7H7.5L10 2Z" fill="white" fillOpacity="0.9" />
              </svg>
            </div>
            <span className="text-2xl font-bold tracking-tight">
              <span className="text-white">Aes</span>
              <span className="text-brand-base">thetix</span>
            </span>
          </div>
        </div>

        {/* Main content */}
        <div className="relative z-10 flex flex-col gap-8">
          <div>
            <h1 className="text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
              Sua clínica no<br />próximo nível.
            </h1>
            <p className="text-brand-light text-base leading-relaxed max-w-xs">
              Gerencie leads, agenda e métricas em um só lugar. Feito para clínicas de estética.
            </p>
          </div>

          {/* Checkmarks */}
          <div className="flex flex-col gap-3">
            {[
              '14 dias grátis, sem cartão',
              'Integração com WhatsApp',
              'Conforme LGPD',
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-brand-base flex items-center justify-center flex-shrink-0">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M2 5L4 7L8 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span className="text-white/80 text-sm font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom tagline */}
        <div className="relative z-10">
          <p className="text-brand-light/60 text-xs">
            © 2026 Aesthetix. Todos os direitos reservados.
          </p>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="flex-1 flex items-center justify-center bg-white p-8">
        <div className="w-full max-w-sm">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 rounded-lg bg-brand-dark flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                <path d="M10 2L12.5 7H17.5L13.5 10.5L15 16L10 13L5 16L6.5 10.5L2.5 7H7.5L10 2Z" fill="white" fillOpacity="0.9" />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight">
              <span className="text-ink">Aes</span>
              <span className="text-brand-base">thetix</span>
            </span>
          </div>

          <h2 className="text-3xl font-extrabold text-ink tracking-tight mb-1">
            Bom dia! 👋
          </h2>
          <p className="text-muted text-sm mb-8">
            Entre na sua conta para continuar
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-sm font-semibold text-ink">
                E-mail
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="voce@clinica.com.br"
                className="border border-bdr rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand-base focus:ring-2 focus:ring-brand-pale transition w-full text-ink placeholder:text-muted/60 bg-white"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="text-sm font-semibold text-ink">
                  Senha
                </label>
                <a href="#" className="text-xs text-brand-base hover:text-brand-soft font-medium">
                  Esqueceu a senha?
                </a>
              </div>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="border border-bdr rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand-base focus:ring-2 focus:ring-brand-pale transition w-full text-ink placeholder:text-muted/60 bg-white"
              />
            </div>

            {/* Remember me */}
            <div className="flex items-center gap-2">
              <input
                id="remember"
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="w-4 h-4 rounded border-bdr-2 text-brand-base focus:ring-brand-pale cursor-pointer accent-brand-dark"
              />
              <label htmlFor="remember" className="text-sm text-muted cursor-pointer select-none">
                Lembrar de mim
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="bg-brand-dark text-white rounded-pill px-6 py-3 font-semibold hover:bg-brand-mid transition -translate-y-0 hover:-translate-y-0.5 hover:shadow-green w-full flex items-center justify-center gap-2 mt-1 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
            >
              {loading ? (
                <>
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Entrando...
                </>
              ) : (
                <>
                  Entrar
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </>
              )}
            </button>
          </form>

          <p className="text-center text-sm text-muted mt-6">
            Não tem conta?{' '}
            <a href="#" className="text-brand-base font-semibold hover:text-brand-soft">
              Cadastre-se
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
