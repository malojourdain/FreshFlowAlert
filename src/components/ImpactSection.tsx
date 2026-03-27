'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { Leaf, TrendingDown, Recycle, Heart, Building2, ArrowRight } from 'lucide-react'
import { PLATFORM_METRICS } from '@/lib/data'

const wasteData = [
  { month: 'Oct', before: 18, after: 5 },
  { month: 'Nov', before: 22, after: 6 },
  { month: 'Dec', before: 15, after: 4 },
  { month: 'Jan', before: 20, after: 5 },
  { month: 'Feb', before: 19, after: 4 },
  { month: 'Mar', before: 17, after: 4 },
]

export default function ImpactSection() {
  return (
    <section className="bg-[var(--green-pale)]/40 border-t border-green-100 py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 bg-[var(--green-fresh)]/10 text-[var(--green-deep)] text-xs font-semibold uppercase tracking-wider px-4 py-2 rounded-full mb-3">
            <Recycle className="w-3.5 h-3.5" />
            Powered by FreshFlow Optimizer SaaS
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[var(--ink)] mb-3">
            Zero waste, <span className="text-[var(--green-fresh)]">maximum value</span>
          </h2>
          <p className="text-[var(--muted)] max-w-2xl mx-auto">
            Our AI optimizer continuously adjusts prices based on sales velocity, expiry proximity, and 
            historical patterns — so supermarkets stay profitable and consumers save money.
          </p>
        </div>

        {/* Metrics grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            {
              icon: Recycle,
              value: `${PLATFORM_METRICS.wasteReduction}%`,
              label: 'Waste reduction',
              sub: 'avg across partner stores',
              color: 'text-green-600',
              bg: 'bg-green-50',
            },
            {
              icon: TrendingDown,
              value: `${PLATFORM_METRICS.revenueRecovered}%`,
              label: 'Revenue recovered',
              sub: 'vs. unsold disposal',
              color: 'text-blue-600',
              bg: 'bg-blue-50',
            },
            {
              icon: Leaf,
              value: `${PLATFORM_METRICS.avgMarkdownTiming}d`,
              label: 'Avg markdown timing',
              sub: 'before best-before date',
              color: 'text-amber-600',
              bg: 'bg-amber-50',
            },
            {
              icon: Heart,
              value: `${PLATFORM_METRICS.customerSatisfaction}/5`,
              label: 'Customer satisfaction',
              sub: 'from alert recipients',
              color: 'text-pink-600',
              bg: 'bg-pink-50',
            },
          ].map(({ icon: Icon, value, label, sub, color, bg }) => (
            <div key={label} className="card-organic p-5 text-center">
              <div className={`w-10 h-10 rounded-2xl ${bg} ${color} flex items-center justify-center mx-auto mb-3`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className={`font-display text-3xl font-bold ${color} mb-1`}>{value}</div>
              <p className="text-sm font-semibold text-[var(--ink)]">{label}</p>
              <p className="text-xs text-[var(--muted)] mt-0.5">{sub}</p>
            </div>
          ))}
        </div>

        {/* Chart + explanation */}
        <div className="grid md:grid-cols-2 gap-6 items-start">
          {/* Waste chart */}
          <div className="card-organic p-6">
            <h3 className="font-display font-semibold text-base mb-1 text-[var(--ink)]">
              Food waste per store (% of stock)
            </h3>
            <p className="text-xs text-[var(--muted)] mb-4">Before vs. after FreshFlow deployment</p>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={wasteData} barCategoryGap="30%">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} />
                <Tooltip formatter={(v: number) => [`${v}%`]} />
                <Bar dataKey="before" name="Before" fill="#fca5a5" radius={[4, 4, 0, 0]} />
                <Bar dataKey="after" name="After FreshFlow" fill="#86efac" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* How it works */}
          <div className="card-organic p-6">
            <h3 className="font-display font-semibold text-base mb-4 text-[var(--ink)]">
              How the optimizer works
            </h3>
            <div className="space-y-4">
              {[
                {
                  step: '01',
                  title: 'Ingest data',
                  desc: 'Sales history, current velocity, stock levels, and calendar patterns flow into the model.',
                  color: 'bg-green-100 text-green-700',
                },
                {
                  step: '02',
                  title: 'Predict demand',
                  desc: 'ML models forecast expected sales for each SKU over its remaining shelf life.',
                  color: 'bg-blue-100 text-blue-700',
                },
                {
                  step: '03',
                  title: 'Schedule markdowns',
                  desc: 'Optimal price curves are generated — gradual drops that clear stock without sacrificing margin.',
                  color: 'bg-amber-100 text-amber-700',
                },
                {
                  step: '04',
                  title: 'Alert customers',
                  desc: 'FreshFlowAlert notifies shoppers at each milestone, driving timely purchases.',
                  color: 'bg-pink-100 text-pink-700',
                },
              ].map(({ step, title, desc, color }) => (
                <div key={step} className="flex gap-3">
                  <div className={`w-8 h-8 rounded-xl ${color} flex items-center justify-center font-mono text-xs font-bold flex-shrink-0`}>
                    {step}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--ink)]">{title}</p>
                    <p className="text-xs text-[var(--muted)] leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 pt-4 border-t border-gray-100">
              <button className="flex items-center gap-2 text-[var(--green-fresh)] text-sm font-medium hover:gap-3 transition-all">
                <Building2 className="w-4 h-4" />
                Partner with FreshFlow (for retailers)
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
