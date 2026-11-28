// Panier de démonstration, conservé dans le navigateur (localStorage).
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Livre } from './catalogue'

export type Ligne = { slug: string; titre: string; prix: number; image: string; q: number }
type Panier = { lignes: Ligne[]; ajouter: (l: Livre) => void; changer: (slug: string, d: number) => void; vider: () => void; total: number; nombre: number }

const KEY = 'ntsame-panier'
const Ctx = createContext<Panier | null>(null)
const lire = (): Ligne[] => { try { return JSON.parse(localStorage.getItem(KEY) || '[]') } catch { return [] } }

export function CartProvider({ children }: { children: ReactNode }) {
  const [lignes, set] = useState<Ligne[]>(lire)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(lignes)) } catch { /* navigation privée */ } }, [lignes])
  const ajouter = (l: Livre) => set(c => c.some(x => x.slug === l.slug)
    ? c.map(x => (x.slug === l.slug ? { ...x, q: x.q + 1 } : x))
    : [...c, { slug: l.slug, titre: l.titre, prix: l.prix, image: l.image, q: 1 }])
  const changer = (slug: string, d: number) => set(c => c.map(x => (x.slug === slug ? { ...x, q: x.q + d } : x)).filter(x => x.q > 0))
  const vider = () => set([])
  const total = lignes.reduce((a, x) => a + x.prix * x.q, 0)
  const nombre = lignes.reduce((a, x) => a + x.q, 0)
  return <Ctx.Provider value={{ lignes, ajouter, changer, vider, total, nombre }}>{children}</Ctx.Provider>
}

export const usePanier = () => {
  const c = useContext(Ctx)
  if (!c) throw new Error('usePanier hors de CartProvider')
  return c
}
