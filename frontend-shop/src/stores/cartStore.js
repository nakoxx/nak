import { create } from 'zustand'

export const useCartStore = create((set, get) => ({
  items: JSON.parse(localStorage.getItem('cart') ?? '[]'),

  add: (product, option, qty = 1) => {
    const items = get().items
    const key   = `${product.id}_${option?.id ?? 'default'}`
    const exist = items.find((i) => i.key === key)
    const next  = exist
      ? items.map((i) => i.key === key ? { ...i, qty: i.qty + qty } : i)
      : [...items, { key, product, option, qty }]
    localStorage.setItem('cart', JSON.stringify(next))
    set({ items: next })
  },

  remove: (key) => {
    const next = get().items.filter((i) => i.key !== key)
    localStorage.setItem('cart', JSON.stringify(next))
    set({ items: next })
  },

  clear: () => {
    localStorage.removeItem('cart')
    set({ items: [] })
  },

  total: () => get().items.reduce((s, i) => s + i.qty, 0),
}))
