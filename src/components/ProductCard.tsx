'use client'

import { useState } from 'react'
import { Bell, BellOff, Clock, MapPin, TrendingDown, Leaf, ChevronDown, ChevronUp } from 'lucide-react'
import type { Product } from '@/lib/data'
import PriceChart from './PriceChart'

interface ProductCardProps {
  product: Product
  onToggleAlert: (id: string) => void
  onSelect: (product: Product) => void
  selected: boolean
}

const URGENCY_CONFIG = {
  critical: {
    label: 'Expires tomorrow!',
    badgeClass: 'bg-red-50 text-red-700 border-red-200',
    barColor: 'bg-red-500',
    barWidth: '100%',
    dotColor: 'bg-red-500',
  },
  high: {
    label: 'Expires soon',
    badgeClass: 'bg-orange-50 text-orange-700 border-orange-200',
    barColor: 'bg-orange-400',
    barWidth: '66%',
    dotColor: 'bg-orange-400',
  },
  medium: {
    label: 'Good timing',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
    barColor: 'bg-amber-400',
    barWidth: '40%',
    dotColor: 'bg-amber-400',
  },
  low: {
    label: 'Plenty of time',
    badgeClass: 'bg-green-50 text-green-700 border-green-200',
    barColor: 'bg-green-500',
    barWidth: '20%',
    dotColor: 'bg-green-500',
  },
}

export default function ProductCard({ product, onToggleAlert, onSelect, selected }: ProductCardProps) {
  const [chartExpanded, setChartExpanded] = useState(false)
  const urgency = URGENCY_CONFIG[product.urgency]

  const savingsAmount = (product.originalPrice - product.currentPrice).toFixed(2)

  return (
    <article
      className={`card-organic overflow-hidden transition-all duration-300 ${
        selected ? 'ring-2 ring-[var(--green-fresh)] ring-offset-2' : ''
      }`}
    >
      {/* Top strip — urgency indicator */}
      <div className="h-1 bg-gray-100 relative overflow-hidden">
        <div
          className={`h-full ${urgency.barColor} transition-all duration-500`}
          style={{ width: urgency.barWidth }}
        />
      </div>

      <div className="p-5">
        {/* Header row */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            {/* Emoji icon */}
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[var(--green-pale)] to-white flex items-center justify-center text-2xl shadow-sm border border-green-100">
              {product.emoji}
            </div>
            <div>
              <h3 className="font-display font-semibold text-[var(--ink)] text-base leading-tight">
                {product.name}
              </h3>
              <div className="flex items-center gap-1.5 mt-1">
                <MapPin className="w-3 h-3 text-[var(--muted)]" />
                <span className="text-xs text-[var(--muted)]">{product.store}</span>
                <span className="text-[var(--muted)] text-xs">·</span>
                <span className="text-xs text-[var(--muted)]">{product.category}</span>
              </div>
            </div>
          </div>

          {/* Alert toggle */}
          <button
            onClick={() => onToggleAlert(product.id)}
            className={`p-2 rounded-full transition-all ${
              product.isAlertOn
                ? 'bg-[var(--green-pale)] text-[var(--green-fresh)] hover:bg-green-200'
                : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
            }`}
            title={product.isAlertOn ? 'Disable alert' : 'Enable alert'}
          >
            {product.isAlertOn ? (
              <Bell className="w-4 h-4" />
            ) : (
              <BellOff className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Price block */}
        <div className="flex items-end justify-between mb-4">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-3xl font-bold text-[var(--green-deep)]">
                €{product.currentPrice.toFixed(2)}
              </span>
              <span className="text-sm text-[var(--muted)] line-through">
                €{product.originalPrice.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <span className="inline-flex items-center gap-1 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                <TrendingDown className="w-3 h-3" />
                -{product.discount}%
              </span>
              <span className="text-xs text-green-700 font-medium">
                Save €{savingsAmount}
              </span>
            </div>
          </div>

          {/* Expiry badge */}
          <div className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border ${urgency.badgeClass}`}>
            <Clock className="w-3 h-3" />
            {product.daysToExpiry === 1 ? 'Today' : product.daysToExpiry === 0 ? 'NOW' : `${product.daysToExpiry} days`}
          </div>
        </div>

        {/* Quick info row */}
        <div className="flex items-center gap-3 text-xs text-[var(--muted)] mb-4 pb-4 border-b border-gray-100">
          <span className="font-mono">{product.weight}</span>
          <span>·</span>
          <span>{product.stock} {product.stockUnit} left</span>
          <span>·</span>
          <div className="flex items-center gap-1">
            <Leaf className="w-3 h-3 text-green-500" />
            <span>{product.co2Saved}kg CO₂ saved</span>
          </div>
        </div>

        {/* Mini chart preview */}
        <div className="mb-3">
          <button
            onClick={() => setChartExpanded(!chartExpanded)}
            className="w-full flex items-center justify-between text-xs text-[var(--muted)] hover:text-[var(--ink)] transition-colors group"
          >
            <span className="font-medium group-hover:text-[var(--green-fresh)]">
              Price evolution & forecast
            </span>
            {chartExpanded ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>

          {chartExpanded && (
            <div className="mt-3 animate-fade-scale">
              <PriceChart product={product} compact />
            </div>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => onSelect(product)}
            className="flex-1 bg-[var(--green-pale)] hover:bg-green-200 text-[var(--green-deep)] text-sm font-medium py-2.5 rounded-xl transition-colors"
          >
            View details
          </button>
          <button className="flex-1 btn-primary text-sm py-2.5">
            Set alert
          </button>
        </div>
      </div>
    </article>
  )
}
