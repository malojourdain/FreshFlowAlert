'use client'

import { useState, useEffect } from 'react'
import { Bell, Leaf, Menu, X, Sparkles, Store } from 'lucide-react'

const TICKER_ITEMS = [
  '🍓 Strawberries -50% · 2 days left',
  '🐟 Salmon Fillet -40% · TODAY only',
  '🍞 Sourdough -42% · Last 3 loaves',
  '🧀 Brie de Meaux -33% · 3 days',
  '🍗 Chicken Breast -33% · 2 days',
  '🥬 Baby Spinach -38% · 4 days',
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [alertCount] = useState(3)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <>
      {/* Price Drop Ticker */}
      <div className="ticker-wrapper bg-[var(--green-deep)] text-white py-2 text-sm">
        <div className="ticker-content">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="mx-8 opacity-90 font-mono text-xs tracking-wide">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-green-100'
            : 'bg-[var(--cream)]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-[var(--green-fresh)] to-[var(--green-deep)] flex items-center justify-center shadow-lg">
                  <Leaf className="w-5 h-5 text-white" />
                </div>
                <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-[8px] text-white font-bold">↓</span>
                </div>
              </div>
              <div>
                <span className="font-display font-bold text-lg text-[var(--green-deep)] leading-none block">
                  FreshFlow
                </span>
                <span className="text-[10px] font-mono text-[var(--green-fresh)] uppercase tracking-widest leading-none">
                  Alert
                </span>
              </div>
            </div>

            {/* Center Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {[
                { label: 'Alerts', icon: Bell, active: true },
                { label: 'Nearby', icon: Store, active: false },
                { label: 'Impact', icon: Sparkles, active: false },
              ].map(({ label, icon: Icon, active }) => (
                <button
                  key={label}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    active
                      ? 'bg-[var(--green-pale)] text-[var(--green-deep)]'
                      : 'text-[var(--muted)] hover:text-[var(--ink)] hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-3">
              {/* Alert bell */}
              <button className="relative p-2 rounded-full hover:bg-green-50 transition-colors">
                <Bell className="w-5 h-5 text-[var(--green-deep)]" />
                {alertCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] text-white font-bold flex items-center justify-center price-drop-badge">
                    {alertCount}
                  </span>
                )}
              </button>

              {/* User avatar */}
              <button className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--green-light)] to-[var(--green-fresh)] flex items-center justify-center text-white text-xs font-bold">
                J
              </button>

              {/* Mobile menu */}
              <button
                className="md:hidden p-2 rounded-full hover:bg-gray-100"
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 py-3 space-y-1 animate-slide-up">
            {['Alerts', 'Nearby', 'Impact', 'Settings'].map((item) => (
              <button
                key={item}
                className="w-full text-left px-4 py-3 rounded-xl hover:bg-green-50 text-sm font-medium text-[var(--ink)]"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </header>
    </>
  )
}
