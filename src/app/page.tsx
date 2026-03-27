'use client'

import { useState, useMemo } from 'react'
import Header from '@/components/Header'
import HeroStats from '@/components/HeroStats'
import FilterBar from '@/components/FilterBar'
import ProductCard from '@/components/ProductCard'
import ProductDetailModal from '@/components/ProductDetailModal'
import ImpactSection from '@/components/ImpactSection'
import { PRODUCTS, type Product } from '@/lib/data'

export default function Home() {
  const [products, setProducts] = useState<Product[]>(PRODUCTS)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  // Filters
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [store, setStore] = useState('All Stores')
  const [sortBy, setSortBy] = useState('expiry')
  const [urgencyOnly, setUrgencyOnly] = useState(false)
  const [alertsOnly, setAlertsOnly] = useState(false)

  const toggleAlert = (id: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isAlertOn: !p.isAlertOn } : p))
    )
    // Also update selected product if open
    setSelectedProduct((prev) =>
      prev?.id === id ? { ...prev, isAlertOn: !prev.isAlertOn } : prev
    )
  }

  const filteredProducts = useMemo(() => {
    let list = [...products]

    if (search) {
      const q = search.toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.store.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
    }

    if (category !== 'All') {
      list = list.filter((p) => p.category === category)
    }

    if (store !== 'All Stores') {
      list = list.filter((p) => p.store === store)
    }

    if (urgencyOnly) {
      list = list.filter((p) => p.urgency === 'critical' || p.urgency === 'high')
    }

    if (alertsOnly) {
      list = list.filter((p) => p.isAlertOn)
    }

    // Sort
    list.sort((a, b) => {
      switch (sortBy) {
        case 'discount': return b.discount - a.discount
        case 'expiry': return a.daysToExpiry - b.daysToExpiry
        case 'price_asc': return a.currentPrice - b.currentPrice
        case 'savings':
          return (b.originalPrice - b.currentPrice) - (a.originalPrice - a.currentPrice)
        default: return 0
      }
    })

    return list
  }, [products, search, category, store, sortBy, urgencyOnly, alertsOnly])

  return (
    <div className="min-h-screen relative z-10">
      <Header />
      <HeroStats />
      
      <FilterBar
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        store={store}
        setStore={setStore}
        sortBy={sortBy}
        setSortBy={setSortBy}
        urgencyOnly={urgencyOnly}
        setUrgencyOnly={setUrgencyOnly}
        alertsOnly={alertsOnly}
        setAlertsOnly={setAlertsOnly}
        count={filteredProducts.length}
      />

      {/* Products grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {filteredProducts.length > 0 ? (
          <>
            {/* Urgent items banner */}
            {filteredProducts.filter((p) => p.urgency === 'critical').length > 0 && (
              <div className="flex items-center gap-3 bg-red-50 border border-red-100 rounded-2xl px-4 py-3 mb-6">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse flex-shrink-0" />
                <p className="text-sm text-red-700">
                  <span className="font-semibold">
                    {filteredProducts.filter((p) => p.urgency === 'critical').length} items
                  </span>{' '}
                  expiring within 48 hours — maximum discounts available
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredProducts.map((product, i) => (
                <div
                  key={product.id}
                  className="animate-slide-up opacity-0"
                  style={{
                    animationDelay: `${i * 60}ms`,
                    animationFillMode: 'forwards',
                  }}
                >
                  <ProductCard
                    product={product}
                    onToggleAlert={toggleAlert}
                    onSelect={setSelectedProduct}
                    selected={selectedProduct?.id === product.id}
                  />
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🥬</div>
            <h3 className="font-display text-xl font-semibold text-[var(--ink)] mb-2">
              No products match your filters
            </h3>
            <p className="text-[var(--muted)] text-sm">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}
      </main>

      <ImpactSection />

      {/* Footer */}
      <footer className="bg-[var(--green-deep)] text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="font-display font-bold text-xl mb-1">FreshFlowAlert</div>
            <p className="text-white/40 text-sm">Powered by FreshFlow Optimizer · Reducing waste, one price drop at a time.</p>
          </div>
          <div className="flex gap-6 text-sm text-white/50">
            <a href="#" className="hover:text-white/90 transition-colors">For retailers</a>
            <a href="#" className="hover:text-white/90 transition-colors">Privacy</a>
            <a href="#" className="hover:text-white/90 transition-colors">API</a>
            <a href="#" className="hover:text-white/90 transition-colors">About</a>
          </div>
        </div>
      </footer>

      {/* Product detail modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onToggleAlert={toggleAlert}
        />
      )}
    </div>
  )
}
