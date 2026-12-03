// Piste C · « La collection » — assemblage Zulma (un motif par collection), Cassava Republic (fierté d'éditeur africain)
// et grands éditeurs (librairie + guide de lecture + porte d'entrée des auteurs). Signature : le cercle du logo.
import { useState, type ReactNode } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Menu, X, Search, ShoppingBag, ArrowRight } from 'lucide-react'
import { site, parRayon, parTitre, img, dateFr } from '../lib/catalogue'
import { usePanier } from '../lib/cart'
import { Cover, Reveal, Section, Wrap } from '../components/ui'

const NAV: [string, string][] = [['Collections', '/catalogue'], ['Auteurs', '/auteurs'], ['Écoles', '/education'], ['Publier', '/etre-edite'], ['Agenda', '/actualites'], ['La maison', '/maison']]
const COLLECTIONS: [string, string, string, string | null][] = [['Romans', '/catalogue/romans', 'p-romans', 'romans'], ['Jeunesse', '/catalogue/jeunesse', 'p-jeunesse', 'jeunesse'], ['Poésie & théâtre', '/catalogue/poesies', 'p-contes', 'poesies'], ['Manuels Concorde', '/education', 'p-manuels', null], ['Essais & documents', '/catalogue/culture', 'p-essais', 'culture'], ['Nouveautés', '/nouveautes', 'p-num', null]]

export function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const { nombre } = usePanier()
  return <>
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 font-head backdrop-blur">
      <Wrap className="flex flex-wrap items-center gap-x-8 gap-y-3 py-3.5 font-medium">
        <Link to="/" className="mr-auto flex items-center gap-3 text-ink no-underline"><img src="./logo.png" alt="" className="h-12 w-auto" /><span className="text-xl font-extrabold">Éditions Ntsame</span></Link>
        <nav id="nav" aria-label="Navigation principale" className={`${open ? 'flex' : 'hidden'} order-last basis-full flex-col gap-3 lg:order-none lg:flex lg:basis-auto lg:flex-row lg:gap-7`}>
          {NAV.map(([t, u]) => <NavLink key={u} to={u} onClick={() => setOpen(false)} className={({ isActive }) => `text-ink no-underline ${isActive ? 'shadow-[inset_0_-3px_0_rgb(var(--accent-2))]' : ''}`}>{t}</NavLink>)}
        </nav>
        <Link to="/catalogue" className="hidden items-center gap-2 text-ink no-underline sm:inline-flex"><Search size={17} aria-hidden />Chercher</Link>
        <Link to="/panier" className="inline-flex items-center gap-2 bg-ink px-4 py-2.5 text-white no-underline"><ShoppingBag size={17} aria-hidden />Panier{nombre > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-accent2 px-1 text-xs font-extrabold text-ink">{nombre}</span>}</Link>
        <button className="border-[1.5px] border-ink p-2 lg:hidden" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}<span className="sr-only">Menu</span></button>
      </Wrap>
    </header>
    <main>{children}</main>
    <footer>
      <div aria-hidden className="grid h-7 grid-cols-6">{COLLECTIONS.map(c => <span key={c[2]} className={c[2]} />)}</div>
      <Wrap className="grid gap-8 py-12 font-head text-[15px] leading-8 text-muted sm:grid-cols-2 lg:grid-cols-4">
        <div><img src="./logo.png" alt="Les Éditions NTSAME" className="mb-2 h-20 w-auto" /><p className="m-0">{site.signature}<br />Nzeng-Ayong, Libreville</p></div>
        {[['Acheter', [['Panier', '/panier'], ['Librairies et points de vente', '/ou-acheter'], ['Vérifier un manuel', '/verifier-un-manuel']]], ['La maison', [['Nos auteurs', '/auteurs'], ['Publier chez nous', '/etre-edite'], ['Écoles et commandes groupées', '/education'], ['Salon du livre jeunesse', '/salon-du-livre-jeunesse']]]].map(([h, ls]) => (
          <div key={h as string}><strong className="text-ink">{h as string}</strong>{(ls as string[][]).map(([t, u]) => <Link key={u} className="block text-muted no-underline hover:text-ink" to={u}>{t}</Link>)}</div>))}
        <div><strong className="text-ink">Nous joindre</strong><span className="block">Lun.–ven. 8 h 30 – 17 h</span>{site.contact.telephones.map(t => <a key={t} className="block text-muted no-underline" href={`tel:${t.replace(/\s/g, '')}`}>{t}</a>)}<a className="block break-all text-muted no-underline" href={`mailto:${site.contact.email}`}>{site.contact.email}</a></div>
      </Wrap>
      <p className="m-0 border-t border-line px-5 py-5 text-center font-head text-xs text-muted">© {new Date().getFullYear()} Les Éditions Ntsame · Maquette de refonte — proposition C</p>
    </footer>
  </>
}

export function Home() {
  const une = parTitre('Divassa à Maghandi'), semaine = parTitre('Et si les mots avaient une âme…')
  return <>
    <section><Wrap className="flex flex-wrap items-center gap-x-16 gap-y-12 py-16 md:py-20">
      <motion.div className="flex-[1_1_460px]" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>
        <p className="mb-5 font-head text-sm font-bold uppercase tracking-[.14em] text-accent">Maison d'édition gabonaise · depuis 2010</p>
        <h1 className="mb-6 text-[clamp(46px,6vw,88px)] font-extrabold leading-[1.02] tracking-[-.03em]">Des livres d'ici,<br />faits ici, lus <mark className="bg-accent2 px-[.12em] text-inherit [box-decoration-break:clone]">partout.</mark></h1>
        <p className="mb-8 max-w-[44ch] text-lg text-muted">Romans, contes, albums jeunesse et manuels scolaires : écrits par des auteurs gabonais, imprimés à Libreville, livrés chez vous.</p>
        <p className="flex flex-wrap gap-3"><Link className="btn" to="/catalogue">Parcourir les collections</Link><Link className="btn btn-ghost border-ink text-ink" to="/verifier-un-manuel">Vérifier un manuel</Link></p>
      </motion.div>
      <figure className="m-0 flex-[1_1_420px]">
        <Link to={`/livre/${une.slug}`} className="p-jeunesse relative ml-auto flex aspect-square max-w-[520px] items-center justify-center">
          <motion.span className="block w-[58%]" initial={{ opacity: 0, y: 40, rotate: -4 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: .7, delay: .2 }}><Cover l={une} className="shadow-[14px_18px_0_rgb(var(--ink))]" /></motion.span>
          <motion.span className="absolute right-5 top-5 grid h-[70px] w-[70px] place-items-center rounded-full bg-white p-1.5" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: .6 }}><img src="./logo.png" alt="" className="h-full w-full object-contain" /></motion.span>
        </Link>
        <figcaption className="ml-auto mt-4 flex max-w-[520px] justify-between gap-4 font-head text-[15px]"><span><strong>{une.titre}</strong> · {une.auteur} · Jeunesse</span><span>{une.prixAffiche}</span></figcaption>
      </figure>
    </Wrap></section>

    <Section alt>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><h2 className="m-0">Six collections, un motif chacune</h2><p className="m-0 max-w-[40ch] text-muted">Chaque rayon a sa couleur et son motif : on le retrouve sur les étiquettes, en librairie et sur les réseaux.</p></div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">{COLLECTIONS.map(([t, u, p, r]) => (
        <Link key={t} to={u} className="group flex flex-col text-ink no-underline"><span className={`${p} mb-3 aspect-[4/5] transition duration-300 group-hover:-translate-y-1.5`} /><strong className="font-head text-xl">{t}</strong><span className="font-head text-sm text-muted">{r ? `${parRayon(r).length} titres` : u === '/education' ? 'Collection Concorde' : `${site.nouveautes.length} titres`}</span></Link>))}</div>
    </Section>

    <Section><div className="flex flex-wrap gap-x-16 gap-y-10">
      <Link to={`/livre/${semaine.slug}`} className="p-romans flex flex-[0_1_380px] items-center justify-center py-12"><span className="block w-[64%]"><Cover l={semaine} className="shadow-[12px_14px_0_rgb(var(--accent-2))]" /></span></Link>
      <div className="flex-[1_1_460px]">
        <p className="mb-3 font-head text-sm font-bold uppercase tracking-[.14em] text-accent">Le livre de la semaine</p>
        <h2 className="text-[clamp(32px,4vw,46px)]">{semaine.titre}</h2>
        <p className="font-head text-lg">{semaine.auteur} · Roman</p>
        <blockquote className="mx-0 mb-7 border-l-4 border-accent2 pl-5 text-xl italic text-muted">{semaine.resume}</blockquote>
        <div className="grid border-[1.5px] border-ink font-head sm:grid-cols-3">
          {[['Papier, livré', semaine.prixAffiche, '/panier'], ['Retrait en librairie', semaine.prixAffiche, '/ou-acheter'], ['Numérique (ePub)', 'Bientôt', '/contact']].map(([t, p, u], i) => (
            <Link key={t} to={u} className={`px-5 py-4 no-underline ${i ? 'border-t-[1.5px] border-ink sm:border-l-[1.5px] sm:border-t-0' : ''} ${i === 2 ? 'bg-accent text-white' : 'text-ink'}`}><span className={`block text-[13px] ${i === 2 ? 'text-[#cfdcf2]' : 'text-muted'}`}>{t}</span><strong className="text-lg">{p}</strong></Link>))}
        </div>
        <p className="note mt-3">Paiement Airtel Money, Moov Money ou au retrait.</p>
      </div>
    </div></Section>

    <section className="bg-ink py-20 text-white"><Wrap>
      <Reveal><h2 className="mb-11 max-w-[22ch] text-[clamp(32px,4vw,52px)] font-extrabold">Acheter un livre Ntsame, c'est payer un auteur, pas un photocopieur.</h2></Reveal>
      <div className="grid gap-9 md:grid-cols-3">{[['rgb(var(--accent-2))', "Des droits d'auteur reversés", 'Plus de 150 millions de droits distribués à plus de 70 auteurs depuis 2010.'], ['#E0603F', 'Fabriqués à Libreville', 'Édition, impression et diffusion sous un même toit, à Nzeng-Ayong.'], ['#2F8F5B', 'Des originaux vérifiables', 'Chaque manuel Concorde porte un code : vérifiez-le avant d\'acheter.']].map(([c, t, d], i) => (
        <Reveal key={t} delay={i * .1}><div className="border-t-4 pt-5" style={{ borderColor: c }}><h3 className="text-[22px]">{t}</h3><p className="m-0 text-[#c9d3e6]">{d}</p></div></Reveal>))}</div>
    </Wrap></section>

    <Section>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-5"><h2 className="m-0">Vous écrivez&nbsp;?</h2><Link className="btn border-accent2 bg-accent2 text-ink" to="/etre-edite">Envoyer un manuscrit</Link></div>
      <ol className="m-0 grid list-none border-t-[1.5px] border-ink p-0 font-head sm:grid-cols-2 lg:grid-cols-4">{[['Envoi', 'Votre texte et une lettre de présentation, par le formulaire.'], ['Lecture', 'Le comité de lecture répond en deux à six mois.'], ['Fabrication', 'Mise en page, ISBN, impression : vous validez chaque épreuve.'], ['Diffusion', 'En librairie, sur ce site, dans les salons et les écoles.']].map(([t, d], i) => (
        <li key={t} className="pr-6 pt-5"><span className="text-5xl font-extrabold text-accent">{i + 1}</span><strong className="my-1.5 block text-xl">{t}</strong><p className="font-body text-[15px] text-muted">{d}</p></li>))}</ol>
    </Section>

    <Section alt><div className="flex flex-wrap gap-10">
      <div className="flex-[1_1_300px]"><h2>Agenda</h2><p className="text-muted">Salons, dédicaces, appels à textes.</p></div>
      <div className="flex-[2_1_600px] font-head">{site.actualites.slice(0, 4).map((a, i) => (
        <Link key={a.slug} to={`/actualites/${a.slug}`} className="group flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[#d6dce6] py-4 text-ink no-underline">
          <span className="w-36 text-sm font-extrabold">{dateFr(a.date)}</span>
          {a.img ? <img src={img(a.img)} alt="" loading="lazy" className="h-16 w-24 object-cover" /> : <span className={`h-16 w-24 ${['p-contes', 'p-jeunesse', 'p-romans', 'p-manuels'][i]}`} />}
          <span className="flex-1 text-lg font-bold">{a.titre}</span><ArrowRight className="transition group-hover:translate-x-1" aria-hidden />
        </Link>))}</div>
    </div></Section>
  </>
}
