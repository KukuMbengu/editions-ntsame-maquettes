// Composants communs aux trois pistes. Leur apparence vient des variables de la piste (src/theme/theme.css).
import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, ShoppingBag } from 'lucide-react'
import type { Livre } from '../lib/catalogue'
import { usePanier } from '../lib/cart'

export const Wrap = ({ children, className = '' }: { children: ReactNode; className?: string }) =>
  <div className={`mx-auto w-full max-w-wrap px-5 md:px-8 ${className}`}>{children}</div>

// Apparition douce des sections au défilement
export const Reveal = ({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) =>
  <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.05 }} transition={{ duration: .5, delay, ease: 'easeOut' }}>{children}</motion.div>

export const Section = ({ children, alt = false, className = '', id }: { children: ReactNode; alt?: boolean; className?: string; id?: string }) =>
  <section id={id} className={`py-14 md:py-20 ${alt ? 'bg-alt' : ''} ${className}`}><Wrap><Reveal>{children}</Reveal></Wrap></section>

export function Cover({ l, className = '' }: { l: Livre; className?: string }) {
  const [ko, setKo] = useState(false)
  if (l.image && !ko)
    return <img className={`cover aspect-[3/4] w-full bg-line object-cover object-top ${className}`} src={l.image} alt={`Couverture : ${l.titre}`} loading="lazy" onError={() => setKo(true)} />
  return (
    <div className={`cover cover-type flex aspect-[3/4] w-full flex-col justify-between p-4 font-head ${className}`} data-rayon={l.rayon} role="img" aria-label={`Couverture : ${l.titre}`}>
      <span className="ct-a text-xs opacity-90">{l.auteur}</span>
      <span className="ct-t text-lg font-bold leading-tight">{l.titre}</span>
      <span className="text-[10px] uppercase tracking-widest opacity-80">Éditions NTSAME</span>
    </div>
  )
}

export function AddButton({ l, label = 'Ajouter au panier', small = false }: { l: Livre; label?: string; small?: boolean }) {
  const { ajouter } = usePanier()
  const [ok, setOk] = useState(false)
  if (!l.prix) return <Link className={`btn btn-ghost ${small ? 'btn-sm' : ''}`} to="/contact">Demander le prix</Link>
  return (
    <button type="button" className={`btn ${small ? 'btn-sm' : ''} ${ok ? 'btn-done' : ''}`}
      onClick={() => { ajouter(l); setOk(true); setTimeout(() => setOk(false), 1400) }}>
      {ok ? <Check size={16} aria-hidden /> : <ShoppingBag size={16} aria-hidden />}{ok ? 'Ajouté' : label}
    </button>
  )
}

export function BookCard({ l }: { l: Livre }) {
  return (
    <article className="book-card group flex flex-col gap-1">
      <Link to={`/livre/${l.slug}`} className="flex flex-col gap-3 text-ink no-underline">
        <span className="block overflow-hidden"><Cover l={l} className="transition duration-300 group-hover:-translate-y-1" /></span>
        <span className="font-semibold leading-snug">{l.titre}</span>
      </Link>
      <span className="text-sm text-muted">{l.auteur}</span>
      <span className="mt-2 flex items-center justify-between gap-2">
        <span className="text-[15px] font-bold">{l.prixAffiche}</span>
        {l.prix > 0 && <AddButton l={l} label="Ajouter" small />}
      </span>
    </article>
  )
}

export const BookGrid = ({ list }: { list: Livre[] }) =>
  <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 md:gap-x-6 lg:grid-cols-5">{list.map(l => <BookCard key={l.slug} l={l} />)}</div>

export function PageHead({ titre, intro, fil = [] }: { titre: string; intro?: ReactNode; fil?: [string, string?][] }) {
  return (
    <header className="page-head border-b border-line py-10 md:py-12">
      <Wrap>
        <nav className="text-sm text-muted" aria-label="Fil d'Ariane">
          {[['Accueil', '/'] as [string, string?], ...fil].map(([t, u], i) => (
            <span key={i}>{i > 0 && <span aria-hidden className="mx-2">/</span>}{u ? <Link className="text-muted" to={u}>{t}</Link> : <span>{t}</span>}</span>
          ))}
        </nav>
        <h1 className="mb-3 mt-3 font-head text-4xl md:text-6xl">{titre}</h1>
        {intro && <p className="max-w-[62ch] text-lg text-muted">{intro}</p>}
      </Wrap>
    </header>
  )
}
