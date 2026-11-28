// Modèle du catalogue : données relevées sur le site actuel (src/data), normalisées pour l'affichage.
import brut from '../data/livres.json'
import siteJson from '../data/site.json'

export const site = siteJson
export type Rayon = { slug: string; nom: string; groupe: string }
export type Livre = {
  rayon: string; titre: string; auteur: string; isbn: string; prixTexte: string; prix: number
  prixAffiche: string; euro?: string; image: string; resume: string; slug: string
}
export type Actualite = (typeof siteJson.actualites)[number]

export const img = (p: string) => (!p ? '' : /^https?:/.test(p) ? p : site.uploads + p)
export const slugify = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70)
export const fmt = (n: number) => n.toLocaleString('fr-FR').replace(/ | /g, ' ') + ' FCFA'
export const dateFr = (d: string) => new Date(d + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
const prixFCFA = (p: string) => {
  const m = p.match(/([\d.\s]+)\s*F\s*CFA/i)
  return m ? parseInt(m[1].replace(/[.\s]/g, ''), 10) || 0 : 0
}

export const rayons: Rayon[] = site.rayons
export const rayon = (s: string): Rayon => rayons.find(r => r.slug === s) ?? { slug: s, nom: s, groupe: 'essais' }

const vus = new Set<string>()
export const livres: Livre[] = (brut as string[][]).map(([r, titre, auteur, isbn, prix, image, resume]) => {
  let slug = slugify(titre)
  while (vus.has(slug)) slug += '-2'
  vus.add(slug)
  const n = prixFCFA(prix)
  return {
    rayon: r, titre, auteur: auteur.replace(/\s+/g, ' ').trim(), isbn, prixTexte: prix, prix: n,
    prixAffiche: n ? fmt(n) : 'Prix sur demande', euro: (prix.match(/\/\s*([\d.,]+)\s*€/) || [])[1],
    image: img(image), resume, slug,
  }
})

export const livre = (slug: string) => livres.find(l => l.slug === slug)
export const parTitre = (t: string) => livres.find(l => l.titre === t)!
export const parRayon = (s: string) => livres.filter(l => l.rayon === s)
export const nouveautes = site.nouveautes.map(t => livres.find(l => l.titre === t)).filter(Boolean) as Livre[]
export const auteurs: [string, Livre[]][] = [
  ...livres.reduce((m, l) => {
    if (/^collectif$|^les éditions/i.test(l.auteur)) return m
    m.set(l.auteur, [...(m.get(l.auteur) || []), l])
    return m
  }, new Map<string, Livre[]>()),
].sort((a, b) => a[0].localeCompare(b[0], 'fr'))
