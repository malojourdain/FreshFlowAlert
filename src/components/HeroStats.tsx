'use client'

import { Leaf, TrendingDown, Package, Wind } from 'lucide-react'
import { USER_STATS } from '@/lib/data'
import { useEffect, useRef, useState } from 'react'

function AnimatedNumber({ value, decimals = 0, prefix = '', suffix = '' }: {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
}) {
  const [display, setDisplay] = useState(0)
  const ref = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    let start = 0
    const duration = 1500
    const step = 16
    const increment = value / (duration / step)

    ref.current = setInterval(() => {
      start += increment
      if (start >= value) {
        setDisplay(value)
        clearInterval(ref.current!)
      } else {
        setDisplay(start)
      }
    }, step)

    return () => clearInterval(ref.current!)
  }, [value])

  return (
    <span>
      {prefix}{display.toFixed(decimals)}{suffix}
    </span>
  )
}

export default function HeroStats() {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--green-deep)] to-[#0a2e10]" />
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'radial-gradient(circle at 30% 50%, #7dd07d 0%, transparent 60%), radial-gradient(circle at 70% 30%, #4db84d 0%, transparent 50%)'
        }}
      />
      
      {/* Decorative leaf shapes */}
      <div className="absolute top-8 right-12 opacity-10 text-8xl leaf-float select-none">🌿</div>
      <div className="absolute bottom-4 left-8 opacity-8 text-6xl leaf-float select-none" style={{animationDelay: '2s'}}>🍃</div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Headline */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 mb-4 text-green-300 text-sm font-medium">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Live price tracking active
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-3 leading-tight">
            Fresh food, <span className="text-[var(--green-light)]">dropping prices</span>
          </h1>
          <p className="text-white/60 max-w-xl mx-auto text-base">
            Save money on food that's perfectly fine — while helping supermarkets cut waste and keep the planet cleaner.
          </p>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            {
              icon: TrendingDown,
              label: 'Saved This Month',
              value: USER_STATS.totalSaved,
              display: <AnimatedNumber value={USER_STATS.totalSaved} decimals={2} prefix="€" />,
              color: '#7dd07d',
              bg: 'rgba(125,208,125,0.12)',
            },
            {
              icon: Package,
              label: 'Items Rescued',
              value: USER_STATS.itemsRescued,
              display: <AnimatedNumber value={USER_STATS.itemsRescued} suffix=" items" />,
              color: '#87ceeb',
              bg: 'rgba(135,206,235,0.12)',
            },
            {
              icon: Wind,
              label: 'CO₂ Prevented',
              value: USER_STATS.co2Prevented,
              display: <AnimatedNumber value={USER_STATS.co2Prevented} decimals={1} suffix=" kg" />,
              color: '#ffd700',
              bg: 'rgba(255,215,0,0.10)',
            },
            {
              icon: Leaf,
              label: 'Avg Discount',
              value: USER_STATS.avgDiscount,
              display: <AnimatedNumber value={USER_STATS.avgDiscount} suffix="% off" />,
              color: '#ff9966',
              bg: 'rgba(255,153,102,0.12)',
            },
          ].map(({ icon: Icon, label, display, color, bg }) => (
            <div
              key={label}
              className="rounded-2xl border border-white/10 p-5 backdrop-blur-sm"
              style={{ background: bg }}
            >
              <div className="flex items-center gap-2 mb-2">
                <Icon className="w-4 h-4" style={{ color }} />
                <span className="text-white/50 text-xs font-medium uppercase tracking-wider">{label}</span>
              </div>
              <div className="font-display text-2xl font-bold text-white">
                {display}
              </div>
            </div>
          ))}
        </div>

        {/* Alert preferences row */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
          <span className="text-white/40">Get alerted when:</span>
          {['Discount > 30%', 'Expiry ≤ 3 days', 'Organic only', 'My stores'].map((filter) => (
            <button
              key={filter}
              className="bg-white/10 hover:bg-white/20 text-white/80 rounded-full px-3 py-1.5 transition-colors border border-white/15 text-xs font-medium"
            >
              {filter}
            </button>
          ))}
          <button className="bg-[var(--green-fresh)] text-white rounded-full px-4 py-1.5 text-xs font-semibold hover:bg-green-500 transition-colors">
            + Add filter
          </button>
        </div>
      </div>
    </section>
  )
}
