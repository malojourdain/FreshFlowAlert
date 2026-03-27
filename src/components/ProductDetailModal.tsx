'use client'

import { X, MapPin, Clock, TrendingDown, Leaf, Star, Bell, ShoppingBag, Info, BarChart2 } from 'lucide-react'
import type { Product } from '@/lib/data'
import PriceChart from './PriceChart'

interface ProductDetailModalProps {
  product: Product
  onClose: () => void
  onToggleAlert: (id: string) => void
}

const NUTRITION_COLORS: Record<string, string> = {
  A: '#16a34a',
  B: '#65a30d',
  C: '#ca8a04',
  D: '#ea580c',
  E: '#dc2626',
}

export default function ProductDetailModal({ product, onClose, onToggleAlert }: ProductDetailModalProps) {
  const savingsAmount = (product.originalPrice - product.currentPrice).toFixed(2)
  const nutritionColor = NUTRITION_COLORS[product.nutritionScore] || '#9ca3af'

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-[var(--cream)] rounded-t-3xl md:rounded-3xl w-full md:max-w-2xl max-h-[92vh] overflow-y-auto shadow-2xl animate-slide-up">
        
        {/* Header */}
        <div className="sticky top-0 bg-[var(--cream)]/95 backdrop-blur-sm z-10 flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{product.emoji}</span>
            <div>
              <h2 className="font-display font-bold text-lg text-[var(--ink)]">{product.name}</h2>
              <div className="flex items-center gap-1 text-xs text-[var(--muted)]">
                <MapPin className="w-3 h-3" />
                <span>{product.store} · {product.storeLocation}</span>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5 text-[var(--muted)]" />
          </button>
        </div>

        <div className="p-6 space-y-6">

          {/* Price hero */}
          <div className="bg-gradient-to-br from-[var(--green-deep)] to-[#0a2e10] rounded-2xl p-5 text-white relative overflow-hidden">
            <div className="absolute top-3 right-4 text-6xl opacity-10">{product.emoji}</div>
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-baseline gap-3 mb-1">
                  <span className="font-display text-4xl font-bold">€{product.currentPrice.toFixed(2)}</span>
                  <span className="text-white/50 line-through text-lg">€{product.originalPrice.toFixed(2)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="bg-red-500 text-white text-sm font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                    <TrendingDown className="w-3.5 h-3.5" />
                    -{product.discount}% OFF
                  </span>
                  <span className="text-green-300 text-sm">You save €{savingsAmount}</span>
                </div>
              </div>
              <div className="text-right">
                <div className={`flex items-center gap-1 text-sm font-medium px-3 py-1 rounded-full ${
                  product.daysToExpiry <= 1 ? 'bg-red-500/20 text-red-300' :
                  product.daysToExpiry <= 3 ? 'bg-orange-500/20 text-orange-300' :
                  'bg-green-500/20 text-green-300'
                }`}>
                  <Clock className="w-3.5 h-3.5" />
                  {product.daysToExpiry <= 1 ? 'Expires TODAY' : `${product.daysToExpiry} days left`}
                </div>
                <p className="text-white/40 text-xs mt-1">Best by: {product.expiryDate}</p>
              </div>
            </div>
          </div>

          {/* Product info */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: ShoppingBag, label: 'Weight', value: product.weight },
              { icon: BarChart2, label: 'Stock left', value: `${product.stock} ${product.stockUnit}` },
              { icon: Leaf, label: 'CO₂ saved', value: `${product.co2Saved} kg` },
              { icon: Star, label: 'Nutrition', value: product.nutritionScore, color: nutritionColor },
            ].map(({ icon: Icon, label, value, color }) => (
              <div key={label} className="card-organic p-4 flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-[var(--green-pale)] flex items-center justify-center">
                  <Icon className="w-4 h-4 text-[var(--green-fresh)]" />
                </div>
                <div>
                  <p className="text-xs text-[var(--muted)]">{label}</p>
                  <p className="font-semibold text-sm" style={color ? { color } : {}}>
                    {value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Description */}
          <div className="bg-[var(--soil-pale)] rounded-2xl p-4 flex gap-3">
            <Info className="w-4 h-4 text-[var(--soil-warm)] mt-0.5 flex-shrink-0" />
            <p className="text-sm text-[var(--soil-dark)]">{product.description}</p>
          </div>

          {/* Price chart */}
          <div className="card-organic p-5">
            <h3 className="font-display font-semibold text-base mb-4 text-[var(--ink)]">
              Price Evolution & AI Forecast
            </h3>
            <PriceChart product={product} />

            {/* Optimizer explanation */}
            <div className="mt-4 p-3 bg-[var(--green-pale)] rounded-xl">
              <p className="text-xs text-[var(--green-deep)] leading-relaxed">
                <span className="font-semibold">How FreshFlow calculates this:</span> Our AI optimizer considers historical 
                sales velocity, current stock, expected demand, and days to expiry to schedule 
                progressive price reductions — maximising revenue for the store while minimising waste.
              </p>
            </div>
          </div>

          {/* Forecast milestones */}
          <div>
            <h3 className="font-display font-semibold text-base mb-3 text-[var(--ink)]">
              Upcoming price drops
            </h3>
            <div className="space-y-2">
              {product.projectedPrices
                .filter((_, i) => i > 0 && i % Math.max(1, Math.floor(product.projectedPrices.length / 3)) === 0)
                .slice(0, 3)
                .map((point, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-orange-50 rounded-xl border border-orange-100">
                    <div>
                      <p className="text-sm font-medium text-[var(--ink)]">{point.date}</p>
                      <p className="text-xs text-[var(--muted)]">Projected price</p>
                    </div>
                    <div className="text-right">
                      <p className="font-display font-bold text-orange-600">€{point.price.toFixed(2)}</p>
                      <p className="text-xs text-orange-500">-{point.discount}% off original</p>
                    </div>
                  </div>
                ))}
              {product.projectedPrices.length === 0 && (
                <p className="text-sm text-[var(--muted)] text-center py-3">No further drops projected — act now!</p>
              )}
            </div>
          </div>

          {/* CTA */}
          <div className="flex gap-3 pb-2">
            <button
              onClick={() => onToggleAlert(product.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl font-medium text-sm transition-all ${
                product.isAlertOn
                  ? 'bg-[var(--green-pale)] text-[var(--green-deep)] hover:bg-green-200'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Bell className="w-4 h-4" />
              {product.isAlertOn ? 'Alert active ✓' : 'Enable alert'}
            </button>
            <button className="flex-1 btn-primary py-3.5 rounded-2xl text-sm flex items-center justify-center gap-2">
              <ShoppingBag className="w-4 h-4" />
              Navigate to store
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
