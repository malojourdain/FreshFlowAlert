'use client'

import { Search, SlidersHorizontal, ChevronDown } from 'lucide-react'
import { CATEGORIES, STORES } from '@/lib/data'
import { useState } from 'react'

interface FilterBarProps {
  search: string
  setSearch: (v: string) => void
  category: string
  setCategory: (v: string) => void
  store: string
  setStore: (v: string) => void
  sortBy: string
  setSortBy: (v: string) => void
  urgencyOnly: boolean
  setUrgencyOnly: (v: boolean) => void
  alertsOnly: boolean
  setAlertsOnly: (v: boolean) => void
  count: number
}

const SORT_OPTIONS = [
  { value: 'discount', label: 'Highest discount' },
  { value: 'expiry', label: 'Expires soonest' },
  { value: 'price_asc', label: 'Price: low → high' },
  { value: 'savings', label: 'Biggest savings' },
]

export default function FilterBar({
  search, setSearch,
  category, setCategory,
  store, setStore,
  sortBy, setSortBy,
  urgencyOnly, setUrgencyOnly,
  alertsOnly, setAlertsOnly,
  count,
}: FilterBarProps) {
  const [showAdvanced, setShowAdvanced] = useState(false)

  return (
    <div className="bg-white/70 backdrop-blur-sm border-b border-gray-100 sticky top-16 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-3">
        {/* Search + sort row */}
        <div className="flex gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted)]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products, stores…"
              className="w-full pl-9 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-300 focus:border-transparent transition-all"
            />
          </div>

          {/* Sort dropdown */}
          <div className="relative hidden sm:block">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none bg-gray-50 border border-gray-200 rounded-xl pl-3 pr-8 py-2.5 text-sm text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-green-300 cursor-pointer"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted)] pointer-events-none" />
          </div>

          {/* Advanced toggle */}
          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all ${
              showAdvanced
                ? 'bg-[var(--green-pale)] border-green-200 text-[var(--green-deep)]'
                : 'bg-gray-50 border-gray-200 text-[var(--muted)] hover:bg-gray-100'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span className="hidden sm:block">Filters</span>
          </button>
        </div>

        {/* Category pills */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                category === cat
                  ? 'bg-[var(--green-deep)] text-white shadow-sm'
                  : 'bg-gray-100 text-[var(--muted)] hover:bg-gray-200 hover:text-[var(--ink)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Advanced filters */}
        {showAdvanced && (
          <div className="flex flex-wrap gap-3 pt-1 animate-slide-up">
            {/* Store filter */}
            <div className="relative">
              <select
                value={store}
                onChange={(e) => setStore(e.target.value)}
                className="appearance-none bg-gray-50 border border-gray-200 rounded-xl pl-3 pr-8 py-2 text-xs text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-green-300 cursor-pointer"
              >
                {STORES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-[var(--muted)] pointer-events-none" />
            </div>

            {/* Toggle chips */}
            <button
              onClick={() => setUrgencyOnly(!urgencyOnly)}
              className={`px-3 py-2 rounded-xl border text-xs font-medium transition-all ${
                urgencyOnly
                  ? 'bg-red-50 border-red-200 text-red-700'
                  : 'bg-gray-50 border-gray-200 text-[var(--muted)] hover:bg-gray-100'
              }`}
            >
              ⏰ Expiring soon only
            </button>

            <button
              onClick={() => setAlertsOnly(!alertsOnly)}
              className={`px-3 py-2 rounded-xl border text-xs font-medium transition-all ${
                alertsOnly
                  ? 'bg-[var(--green-pale)] border-green-200 text-[var(--green-deep)]'
                  : 'bg-gray-50 border-gray-200 text-[var(--muted)] hover:bg-gray-100'
              }`}
            >
              🔔 My alerts only
            </button>

            <div className="ml-auto text-xs text-[var(--muted)] flex items-center">
              {count} product{count !== 1 ? 's' : ''} found
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
