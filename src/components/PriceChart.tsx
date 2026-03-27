'use client'

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Legend,
} from 'recharts'
import type { Product } from '@/lib/data'

interface PriceChartProps {
  product: Product
  compact?: boolean
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white rounded-xl shadow-lg border border-green-100 p-3 text-xs">
        <p className="font-medium text-[var(--ink)] mb-1">{label}</p>
        {payload.map((p: any) => (
          <div key={p.name} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
            <span className="text-[var(--muted)]">{p.name}:</span>
            <span className="font-semibold text-[var(--ink)]">€{Number(p.value).toFixed(2)}</span>
          </div>
        ))}
      </div>
    )
  }
  return null
}

export default function PriceChart({ product, compact = false }: PriceChartProps) {
  const today = new Date().toISOString().split('T')[0]

  // Merge history + projected, marking the split
  const historyData = product.priceHistory.map((p) => ({
    date: p.date.slice(5), // MM-DD
    fullDate: p.date,
    actual: p.price,
    projected: null as number | null,
    original: p.originalPrice,
  }))

  const projectedData = product.projectedPrices.slice(1).map((p) => ({
    date: p.date.slice(5),
    fullDate: p.date,
    actual: null as number | null,
    projected: p.price,
    original: null as number | null,
  }))

  const allData = [...historyData, ...projectedData]

  const minPrice = Math.min(
    ...product.priceHistory.map((p) => p.price),
    ...product.projectedPrices.map((p) => p.price)
  )
  const maxPrice = product.originalPrice

  const height = compact ? 140 : 220

  return (
    <div>
      {!compact && (
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-0.5 bg-[var(--green-fresh)]" />
              <span className="text-[var(--muted)]">Actual price</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-0.5 border-t-2 border-dashed border-orange-400" />
              <span className="text-[var(--muted)]">AI forecast</span>
            </div>
          </div>
          <span className="text-xs text-[var(--muted)]">
            Original: <span className="font-semibold line-through">€{maxPrice.toFixed(2)}</span>
          </span>
        </div>
      )}

      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={allData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id={`gradActual-${product.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2ea02e" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#2ea02e" stopOpacity={0} />
            </linearGradient>
            <linearGradient id={`gradProjected-${product.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ea580c" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#ea580c" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />

          <XAxis
            dataKey="date"
            tick={{ fontSize: 9, fill: '#9ca3af' }}
            tickLine={false}
            axisLine={false}
            interval={compact ? 3 : 2}
          />
          <YAxis
            domain={[Math.max(0, minPrice * 0.8), maxPrice * 1.05]}
            tick={{ fontSize: 9, fill: '#9ca3af' }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `€${v.toFixed(1)}`}
            hide={compact}
          />

          <Tooltip content={<CustomTooltip />} />

          {/* Original price reference line */}
          <ReferenceLine
            y={maxPrice}
            stroke="rgba(0,0,0,0.15)"
            strokeDasharray="4 4"
            label={compact ? undefined : {
              value: `Original €${maxPrice.toFixed(2)}`,
              position: 'insideTopRight',
              fontSize: 9,
              fill: '#9ca3af',
            }}
          />

          {/* Today reference line */}
          <ReferenceLine
            x={today.slice(5)}
            stroke="rgba(46,160,46,0.4)"
            strokeDasharray="2 2"
          />

          {/* Actual price area */}
          <Area
            type="monotone"
            dataKey="actual"
            stroke="#2ea02e"
            strokeWidth={2}
            fill={`url(#gradActual-${product.id})`}
            name="Actual"
            connectNulls={false}
            dot={false}
            activeDot={{ r: 4, fill: '#2ea02e', strokeWidth: 0 }}
          />

          {/* Projected price area */}
          <Area
            type="monotone"
            dataKey="projected"
            stroke="#ea580c"
            strokeWidth={2}
            strokeDasharray="5 3"
            fill={`url(#gradProjected-${product.id})`}
            name="Forecast"
            connectNulls={false}
            dot={false}
            activeDot={{ r: 4, fill: '#ea580c', strokeWidth: 0 }}
          />
        </AreaChart>
      </ResponsiveContainer>

      {!compact && (
        <p className="text-xs text-[var(--muted)] mt-2 text-center">
          AI forecast based on sales velocity, stock levels, and historical patterns
        </p>
      )}
    </div>
  )
}
