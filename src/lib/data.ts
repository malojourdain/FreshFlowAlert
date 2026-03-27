export type UrgencyLevel = 'critical' | 'high' | 'medium' | 'low'

export interface PricePoint {
  date: string
  price: number
  originalPrice: number
  discount: number
}

export interface Product {
  id: string
  name: string
  category: string
  emoji: string
  store: string
  storeLocation: string
  originalPrice: number
  currentPrice: number
  discount: number
  daysToExpiry: number
  expiryDate: string
  stock: number
  stockUnit: string
  priceHistory: PricePoint[]
  projectedPrices: PricePoint[]
  savedPercent: number
  co2Saved: number // kg CO2 per kg saved
  isAlertOn: boolean
  urgency: UrgencyLevel
  description: string
  nutritionScore: string
  weight: string
}

function generatePriceHistory(
  originalPrice: number,
  currentPrice: number,
  daysBack: number
): PricePoint[] {
  const points: PricePoint[] = []
  const today = new Date()
  
  for (let i = daysBack; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(d.getDate() - i)
    const progress = (daysBack - i) / daysBack
    // Gentle curve: stays near original, then drops sharply near expiry
    const dropFactor = Math.pow(progress, 2.5)
    const price = originalPrice - (originalPrice - currentPrice) * dropFactor
    const rounded = Math.round(price * 100) / 100
    points.push({
      date: d.toISOString().split('T')[0],
      price: rounded,
      originalPrice,
      discount: Math.round(((originalPrice - rounded) / originalPrice) * 100),
    })
  }
  return points
}

function generateProjectedPrices(
  currentPrice: number,
  daysToExpiry: number
): PricePoint[] {
  const points: PricePoint[] = []
  const today = new Date()
  
  for (let i = 0; i <= daysToExpiry; i++) {
    const d = new Date(today)
    d.setDate(d.getDate() + i)
    const progress = i / Math.max(daysToExpiry, 1)
    const floorPrice = currentPrice * 0.3
    const price = currentPrice - (currentPrice - floorPrice) * Math.pow(progress, 1.5)
    const rounded = Math.round(price * 100) / 100
    points.push({
      date: d.toISOString().split('T')[0],
      price: rounded,
      originalPrice: currentPrice,
      discount: Math.round(((currentPrice - rounded) / currentPrice) * 100),
    })
  }
  return points
}

const todayPlus = (days: number) => {
  const d = new Date()
  d.setDate(d.getDate() + days)
  return d.toISOString().split('T')[0]
}

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Organic Strawberries',
    category: 'Fruits',
    emoji: '🍓',
    store: 'GreenMart',
    storeLocation: 'Aisle 3 — Fresh Produce',
    originalPrice: 4.99,
    currentPrice: 2.49,
    discount: 50,
    daysToExpiry: 2,
    expiryDate: todayPlus(2),
    stock: 12,
    stockUnit: 'punnets',
    savedPercent: 50,
    co2Saved: 0.8,
    isAlertOn: true,
    urgency: 'critical',
    description: 'Sweet, locally grown organic strawberries. Picked at peak ripeness.',
    nutritionScore: 'A',
    weight: '400g',
    priceHistory: generatePriceHistory(4.99, 2.49, 10),
    projectedPrices: generateProjectedPrices(2.49, 2),
  },
  {
    id: 'p2',
    name: 'Free-Range Salmon Fillet',
    category: 'Fish & Seafood',
    emoji: '🐟',
    store: 'GreenMart',
    storeLocation: 'Fish Counter',
    originalPrice: 12.50,
    currentPrice: 7.49,
    discount: 40,
    daysToExpiry: 1,
    expiryDate: todayPlus(1),
    stock: 5,
    stockUnit: 'portions',
    savedPercent: 40,
    co2Saved: 2.1,
    isAlertOn: true,
    urgency: 'critical',
    description: 'Wild-caught Atlantic salmon, rich in omega-3. Best consumed today.',
    nutritionScore: 'A',
    weight: '250g',
    priceHistory: generatePriceHistory(12.50, 7.49, 5),
    projectedPrices: generateProjectedPrices(7.49, 1),
  },
  {
    id: 'p3',
    name: 'Aged Brie de Meaux',
    category: 'Dairy & Cheese',
    emoji: '🧀',
    store: 'FreshCorner',
    storeLocation: 'Cheese Section',
    originalPrice: 8.20,
    currentPrice: 5.50,
    discount: 33,
    daysToExpiry: 3,
    expiryDate: todayPlus(3),
    stock: 8,
    stockUnit: 'pieces',
    savedPercent: 33,
    co2Saved: 1.3,
    isAlertOn: false,
    urgency: 'high',
    description: 'Authentic French Brie at perfect ripeness. Creamy, buttery flavour.',
    nutritionScore: 'B',
    weight: '200g',
    priceHistory: generatePriceHistory(8.20, 5.50, 12),
    projectedPrices: generateProjectedPrices(5.50, 3),
  },
  {
    id: 'p4',
    name: 'Sourdough Loaf',
    category: 'Bakery',
    emoji: '🍞',
    store: 'ArtisanBake',
    storeLocation: 'Bakery Shelf B',
    originalPrice: 3.80,
    currentPrice: 2.20,
    discount: 42,
    daysToExpiry: 1,
    expiryDate: todayPlus(1),
    stock: 3,
    stockUnit: 'loaves',
    savedPercent: 42,
    co2Saved: 0.5,
    isAlertOn: false,
    urgency: 'critical',
    description: 'Hand-crafted sourdough with a crispy crust. Baked this morning.',
    nutritionScore: 'B',
    weight: '800g',
    priceHistory: generatePriceHistory(3.80, 2.20, 3),
    projectedPrices: generateProjectedPrices(2.20, 1),
  },
  {
    id: 'p5',
    name: 'Baby Spinach Mix',
    category: 'Vegetables',
    emoji: '🥬',
    store: 'GreenMart',
    storeLocation: 'Aisle 3 — Fresh Produce',
    originalPrice: 2.90,
    currentPrice: 1.80,
    discount: 38,
    daysToExpiry: 4,
    expiryDate: todayPlus(4),
    stock: 20,
    stockUnit: 'bags',
    savedPercent: 38,
    co2Saved: 0.3,
    isAlertOn: true,
    urgency: 'high',
    description: 'Young tender spinach leaves, triple-washed and ready to eat.',
    nutritionScore: 'A',
    weight: '150g',
    priceHistory: generatePriceHistory(2.90, 1.80, 8),
    projectedPrices: generateProjectedPrices(1.80, 4),
  },
  {
    id: 'p6',
    name: 'Greek Yogurt (Full Fat)',
    category: 'Dairy & Cheese',
    emoji: '🥛',
    store: 'FreshCorner',
    storeLocation: 'Dairy Aisle',
    originalPrice: 3.50,
    currentPrice: 2.40,
    discount: 31,
    daysToExpiry: 5,
    expiryDate: todayPlus(5),
    stock: 15,
    stockUnit: 'pots',
    savedPercent: 31,
    co2Saved: 0.6,
    isAlertOn: false,
    urgency: 'medium',
    description: 'Authentic strained Greek yogurt. Rich, creamy, and high in protein.',
    nutritionScore: 'A',
    weight: '500g',
    priceHistory: generatePriceHistory(3.50, 2.40, 10),
    projectedPrices: generateProjectedPrices(2.40, 5),
  },
  {
    id: 'p7',
    name: 'Heirloom Tomatoes',
    category: 'Vegetables',
    emoji: '🍅',
    store: 'GreenMart',
    storeLocation: 'Aisle 3 — Fresh Produce',
    originalPrice: 3.20,
    currentPrice: 2.50,
    discount: 22,
    daysToExpiry: 6,
    expiryDate: todayPlus(6),
    stock: 25,
    stockUnit: 'packs',
    savedPercent: 22,
    co2Saved: 0.4,
    isAlertOn: false,
    urgency: 'medium',
    description: 'Rainbow heirloom tomatoes, vine-ripened for exceptional flavour.',
    nutritionScore: 'A',
    weight: '500g',
    priceHistory: generatePriceHistory(3.20, 2.50, 7),
    projectedPrices: generateProjectedPrices(2.50, 6),
  },
  {
    id: 'p8',
    name: 'Free-Range Chicken Breast',
    category: 'Meat & Poultry',
    emoji: '🍗',
    store: 'ArtisanBake',
    storeLocation: 'Butcher Counter',
    originalPrice: 7.80,
    currentPrice: 5.20,
    discount: 33,
    daysToExpiry: 2,
    expiryDate: todayPlus(2),
    stock: 7,
    stockUnit: 'packs',
    savedPercent: 33,
    co2Saved: 3.2,
    isAlertOn: true,
    urgency: 'critical',
    description: 'British free-range chicken breast, sustainably farmed.',
    nutritionScore: 'A',
    weight: '600g',
    priceHistory: generatePriceHistory(7.80, 5.20, 7),
    projectedPrices: generateProjectedPrices(5.20, 2),
  },
]

export const CATEGORIES = ['All', 'Fruits', 'Vegetables', 'Dairy & Cheese', 'Fish & Seafood', 'Meat & Poultry', 'Bakery']

export const STORES = ['All Stores', 'GreenMart', 'FreshCorner', 'ArtisanBake']

export interface SavingsStats {
  totalSaved: number
  co2Prevented: number
  itemsRescued: number
  avgDiscount: number
}

export const USER_STATS: SavingsStats = {
  totalSaved: 47.30,
  co2Prevented: 12.4,
  itemsRescued: 34,
  avgDiscount: 38,
}

// SaaS platform metrics (for business/operator view)
export interface PlatformMetrics {
  wasteReduction: number // percent
  revenueRecovered: number // % of revenue that would have been lost
  avgMarkdownTiming: number // days before expiry
  customerSatisfaction: number
}

export const PLATFORM_METRICS: PlatformMetrics = {
  wasteReduction: 73,
  revenueRecovered: 91,
  avgMarkdownTiming: 3.2,
  customerSatisfaction: 4.7,
}
