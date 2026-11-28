// Piste A · « Le coin de page » — inspirée de Gallimard : bandeau bleu au coin corné, livres en relief,
// typographie condensée (Barlow Condensed) et texte en Source Serif.
import { useState, type ReactNode } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Menu, X, Search, ShoppingBag, Smartphone, Truck, Store, BookOpen, ArrowRight } from 'lucide-react'
import { site, livres, parRayon, parTitre, nouveautes } from '../lib/catalogue'
import { usePanier } from '../lib/cart'
import { BookGrid, Cover, Reveal, Section, Wrap } from '../components/ui'
import { NewsCard } from '../pages/pages'

const NAV: [string, string][] = [['Catalogue', '/catalogue'], ['Jeunesse', '/catalogue/jeunesse'], ['Éducation', '/education'], ['Nouveautés', '/nouveautes'], ['Auteurs', '/auteurs'], ['Être édité', '/etre-edite'], ['La maison', '/maison'], ['Actualités', '/actualites'], ['Où acheter', '/ou-acheter']]

export function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const { nombre } = usePanier()
  const nav = useNavigate()
  return <>
    <header className="sticky top-0 z-40 bg-white shadow-[0_1px_0_rgba(0,0,0,.06)]">
      <Wrap className="flex flex-wrap items-center gap-x-8 gap-y-3 py-3">
        <Link to="/" className="flex items-center gap-3 text-ink no-underline">
          <img src="./logo.png" alt="" className="h-14 w-auto" />
          <span className="flex flex-col leading-none"><em className="text-[15px]">Les Éditions</em><strong className="font-head text-[32px] font-extrabold tracking-wider text-accent">NTSAME</strong><small className="mt-1 text-xs text-muted">{site.signature}</small></span>
        </Link>
        <form className="order-3 basis-full md:order-none md:flex-1 md:basis-auto" role="search" onSubmit={e => { e.preventDefault(); nav(`/catalogue?q=${encodeURIComponent(new FormData(e.currentTarget).get('q') as string)}`) }}>
          <label className="flex items-center gap-2 rounded-full border-[1.5px] border-ink px-4 py-2"><Search size={18} aria-hidden /><span className="sr-only">Rechercher</span><input name="q" type="search" className="w-full bg-transparent outline-none" placeholder="Titre, auteur, ISBN…" /></label>
        </form>
        <div className="ml-auto flex items-center gap-5 font-head text-lg font-semibold">
          <Link className="hidden text-ink no-underline lg:inline" to="/etre-edite">Publier chez nous</Link>
          <Link to="/panier" className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-white no-underline"><ShoppingBag size={18} aria-hidden />Panier{nombre > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-accent2 px-1 text-xs font-extrabold text-ink">{nombre}</span>}</Link>
          <button className="rounded-md border-[1.5px] border-ink p-2 lg:hidden" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}<span className="sr-only">Menu</span></button>
        </div>
      </Wrap>
      <nav id="nav" className={`bg-dark ${open ? 'block' : 'hidden'} lg:block`} aria-label="Navigation principale">
        <Wrap className="flex flex-col gap-x-7 font-head text-lg font-semibold lg:flex-row lg:flex-wrap">
          {NAV.map(([t, u]) => <NavLink key={u} to={u} onClick={() => setOpen(false)} className={({ isActive }) => `border-b-[3px] py-3 text-white no-underline ${isActive ? 'border-accent2' : 'border-transparent hover:border-accent2'}`}>{t}</NavLink>)}
        </Wrap>
      </nav>
    </header>
    <main>{children}</main>
    <footer className="bg-dark text-[15px] text-[#E9E4DA]">
      <Wrap className="grid gap-8 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div><img src="./logo.png" alt="Les Éditions NTSAME" className="mb-3 h-20 w-auto rounded-full bg-white p-1.5" /><p>{site.signature}<br />{site.contact.adresse}</p></div>
        {[['Catalogue', [['Romans', '/catalogue/romans'], ['Jeunesse', '/catalogue/jeunesse'], ['Éducation', '/education'], ['Nouveautés', '/nouveautes']]], ['Commander', [['Panier', '/panier'], ['Librairies et points de vente', '/ou-acheter'], ['Vérifier un manuel', '/verifier-un-manuel'], ['Contact', '/contact']]]].map(([h, ls]) => (
          <div key={h as string}><p className="mb-2 font-head text-xl font-bold text-white">{h as string}</p>{(ls as string[][]).map(([t, u]) => <Link key={u} to={u} className="block leading-8 text-[#E9E4DA] no-underline hover:text-white">{t}</Link>)}</div>))}
        <div><p className="mb-2 font-head text-xl font-bold text-white">Nous joindre</p><span className="block leading-8">Lun.–ven. 8 h 30 – 17 h</span>{site.contact.telephones.map(t => <a key={t} href={`tel:${t.replace(/\s/g, '')}`} className="block leading-8 text-[#E9E4DA] no-underline">{t}</a>)}<a href={`mailto:${site.contact.email}`} className="block break-all leading-8 text-[#E9E4DA] no-underline">{site.contact.email}</a></div>
      </Wrap>
      <Wrap className="border-t border-[#4a4541] py-5 text-[13px] text-[#bdb6ab]">© {new Date().getFullYear()} {site.nom} · Maquette de refonte — proposition A</Wrap>
    </footer>
  </>
}

const ESSAIS = ['romans', 'jeunesse', 'poesies', 'theatre', 'recueils-de-nouvelles', 'revues-scientifiques']
export function Home() {
  const vedette = parTitre('Tifar veut être un léopard'), second = parTitre('Divassa à Maghandi')
  const onglets: [string, typeof livres][] = [['Nouveautés', nouveautes], ['Jeunesse', parRayon('jeunesse').slice(2, 7)], ['Romans', parRayon('romans').filter(l => l.image).slice(0, 5)], ['Essais', livres.filter(l => !ESSAIS.includes(l.rayon) && l.image).slice(0, 5)]]
  const [tab, setTab] = useState(0)
  const book = 'shadow-[inset_10px_0_14px_-8px_rgba(0,0,0,.45),3px_0_0_#f4efe6,6px_0_0_#e4ddd0,10px_14px_30px_rgba(0,0,0,.35)] rounded-[2px_4px_4px_2px]'
  return <>
    <section className="corner relative overflow-hidden bg-accent text-white">
      <Wrap className="flex flex-wrap items-center gap-x-16 gap-y-12 py-16 md:py-20">
        <div className="flex min-h-[360px] flex-[1_1_380px] items-center justify-center bg-alt px-6 py-11 md:min-h-[440px]">
          <motion.div initial={{ opacity: 0, rotate: -12, y: 40 }} animate={{ opacity: 1, rotate: -3, y: 0 }} transition={{ duration: .7, ease: 'easeOut' }} className="relative z-10 w-[190px] md:w-[270px]"><Link to={`/livre/${vedette.slug}`}><Cover l={vedette} className={book} /></Link></motion.div>
          <motion.div initial={{ opacity: 0, rotate: 15, x: 40 }} animate={{ opacity: 1, rotate: 5, x: 0 }} transition={{ duration: .7, delay: .15, ease: 'easeOut' }} className="-ml-14 mt-24 w-[140px] md:w-[200px]"><Link to={`/livre/${second.slug}`}><Cover l={second} className={book} /></Link></motion.div>
        </div>
        <motion.div className="max-w-xl flex-[1_1_420px]" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .25 }}>
          <p className="mb-3 font-head font-bold uppercase tracking-[.12em] text-accent2">Nouveauté jeunesse · dès 8 ans</p>
          <p className="m-0 font-head text-2xl font-bold uppercase">{vedette.auteur}</p>
          <h1 className="mb-5 mt-1 text-5xl font-extrabold md:text-7xl">{vedette.titre}&nbsp;!</h1>
          <p className="max-w-[46ch] text-lg">Un album des Éditions NTSAME, à commander en ligne et à recevoir chez vous à Libreville.</p>
          <div className="my-6 flex flex-wrap gap-3"><Link className="btn border-white bg-white text-accent" to={`/livre/${vedette.slug}`}>Découvrir · {vedette.prixAffiche}</Link><Link className="btn border-white bg-transparent" to="/nouveautes">Toutes les nouveautés</Link></div>
          <p className="m-0 text-[15px] opacity-90">Papier · Airtel Money, Moov Money ou paiement au retrait · Livraison à Libreville</p>
        </motion.div>
      </Wrap>
    </section>

    <Section>
      <div className="mb-6 flex items-center gap-6"><h2 className="m-0 whitespace-nowrap text-accent">En librairie</h2><span className="h-[1.5px] flex-1 bg-ink" /></div>
      <div role="tablist" className="mb-9 flex flex-wrap justify-center gap-x-9 gap-y-2">{onglets.map(([t], i) => <button key={t} role="tab" aria-selected={tab === i} onClick={() => setTab(i)} className={`border-b-[3px] py-1.5 font-head text-lg font-bold uppercase ${tab === i ? 'border-ink text-ink' : 'border-transparent text-muted'}`}>{t}</button>)}</div>
      <motion.div key={tab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .35 }}><BookGrid list={onglets[tab][1]} /></motion.div>
      <p className="mt-10 text-center"><Link className="inline-flex items-center gap-2 font-head text-xl font-bold text-ink" to="/catalogue">Tout le catalogue · {livres.length} titres en ligne <ArrowRight size={20} aria-hidden /></Link></p>
    </Section>

    <Wrap><Reveal className="grid border-y-[1.5px] border-ink sm:grid-cols-2 lg:grid-cols-4">
      {[[Smartphone, 'Payez avec votre téléphone', 'Airtel Money, Moov Money ou carte bancaire, sans vous déplacer.'], [Truck, 'Livré chez vous', "À Libreville, Owendo et Akanda. Province et étranger sur devis."], [Store, 'Retrait en librairie', 'Réservez en ligne, retirez à Nzeng-Ayong ou à Akébé.'], [BookOpen, 'Bientôt en numérique', 'Nos titres à lire sur téléphone, dès le paiement.']].map(([I, t, d], i) => {
        const Icon = I as typeof Smartphone
        return <div key={t as string} className={`px-6 py-7 ${i ? 'border-t border-line sm:border-t-0 sm:border-l' : ''}`}><Icon className="mb-3 text-accent" size={30} aria-hidden /><h3 className="text-2xl font-extrabold">{t as string}</h3><p className="m-0 text-base text-muted">{d as string}</p></div>
      })}
    </Reveal></Wrap>

    <section className="mt-16 bg-accent2"><Wrap className="flex flex-wrap items-center gap-x-16 gap-y-8 py-14">
      <div className="flex-[1_1_420px]"><p className="mb-3 font-head font-bold uppercase tracking-[.12em]">Manuels Collection Concorde · 6e</p><h2 className="text-accent">Votre manuel est-il un original&nbsp;?</h2><p className="m-0">Les copies pirates circulent dans les classes. Saisissez le code imprimé au dos du manuel pour le vérifier.</p></div>
      <Link to="/verifier-un-manuel" className="btn flex-[1_1_300px] border-ink bg-ink">Vérifier un manuel <ArrowRight size={18} aria-hidden /></Link>
    </Wrap></section>

    <Section><div className="grid gap-12 md:grid-cols-[1.3fr_1fr]">
      <div><h2 className="text-accent">Publier chez nous</h2><p>Édition, impression et diffusion sous un même toit. Grâce à notre imprimerie numérique, vous voyez et corrigez votre œuvre pendant son traitement.</p><p>Il n'est pas nécessaire d'avoir de gros moyens financiers pour se faire éditer chez nous.</p><Link className="btn" to="/etre-edite">Soumettre un manuscrit</Link></div>
      <dl className="grid grid-cols-2 gap-6 self-center">{site.chiffres.map(([n, t]) => <div key={t} className="flex flex-col-reverse"><dt className="text-muted">{t}</dt><dd className="m-0 font-head text-6xl font-extrabold leading-none">{n}</dd></div>)}</dl>
    </div></Section>

    <Section alt>
      <div className="mb-8 flex items-center gap-6"><h2 className="m-0 whitespace-nowrap text-accent">La vie de la maison</h2><span className="h-[1.5px] flex-1 bg-ink" /></div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{site.actualites.slice(0, 3).map(a => <NewsCard key={a.slug} a={a} />)}</div>
    </Section>
  </>
}
