// Piste B · « L'étagère » — inspirée de BÖÖK, en version blanche aux couleurs du logo :
// le nom de la maison coupé par des tranches de vrais livres (Archivo).
import { useState, type ReactNode } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Menu, X, ShoppingBag, ArrowRight } from 'lucide-react'
import { site, livres, parTitre, img } from '../lib/catalogue'
import { usePanier } from '../lib/cart'
import { Cover, Reveal, Section, Wrap } from '../components/ui'

const NAV_G: [string, string][] = [['Catalogue', '/catalogue'], ['Jeunesse', '/catalogue/jeunesse'], ['Éducation', '/education'], ['Auteurs', '/auteurs'], ['Actualités', '/actualites']]
const NAV_D: [string, string][] = [['Être édité', '/etre-edite'], ['La maison', '/maison'], ['Où acheter', '/ou-acheter']]

export function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const { nombre } = usePanier()
  const lien = ({ isActive }: { isActive: boolean }) => `text-ink no-underline ${isActive ? 'shadow-[inset_0_-2px_0_rgb(var(--accent))] text-accent' : 'hover:text-accent'}`
  return <>
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <Wrap className="flex items-center gap-5 py-4 text-[15px] font-medium">
        <nav className="hidden flex-1 gap-7 lg:flex" aria-label="Navigation principale">{NAV_G.map(([t, u]) => <NavLink key={u} to={u} className={lien}>{t}</NavLink>)}</nav>
        <Link to="/" aria-label="Les Éditions NTSAME, accueil" className="lg:mx-auto"><img src="./logo.png" alt="" className="h-14 w-auto" /></Link>
        <div className="ml-auto flex flex-1 items-center justify-end gap-7">
          {NAV_D.map(([t, u]) => <NavLink key={u} to={u} className={p => `hidden lg:inline ${lien(p)}`}>{t}</NavLink>)}
          <Link to="/panier" className="inline-flex items-center gap-2 text-ink no-underline"><ShoppingBag size={18} aria-hidden />Panier{nombre > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-xs font-extrabold text-white">{nombre}</span>}</Link>
          <button className="border-[1.5px] border-ink p-2 lg:hidden" aria-expanded={open} aria-controls="nav-m" onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}<span className="sr-only">Menu</span></button>
        </div>
      </Wrap>
      {open && <nav id="nav-m" className="border-t border-line lg:hidden"><Wrap className="flex flex-col py-3 text-lg">{[...NAV_G, ...NAV_D].map(([t, u]) => <NavLink key={u} to={u} onClick={() => setOpen(false)} className={p => `py-2 ${lien(p)}`}>{t}</NavLink>)}</Wrap></nav>}
    </header>
    <main>{children}</main>
    <footer className="border-t border-line">
      <Wrap className="grid gap-9 py-14 text-[13px] leading-8 text-muted sm:grid-cols-2 lg:grid-cols-5">
        {[['Catalogue', [['Romans', '/catalogue/romans'], ['Jeunesse', '/catalogue/jeunesse'], ['Manuels', '/education'], ['Nouveautés', '/nouveautes']]], ['Commander', [['Panier', '/panier'], ['Où acheter', '/ou-acheter'], ['Vérifier un manuel', '/verifier-un-manuel']]]].map(([h, ls]) => (
          <div key={h as string}><p className="mb-1 text-sm font-extrabold uppercase text-ink">{h as string}</p>{(ls as string[][]).map(([t, u]) => <Link key={u} className="block text-muted no-underline hover:text-accent" to={u}>{t}</Link>)}</div>))}
        <div className="grid place-items-center"><img src="./logo.png" alt="Les Éditions NTSAME" className="w-28" /></div>
        <div><p className="mb-1 text-sm font-extrabold uppercase text-ink">La maison</p>{[['À propos', '/maison'], ['Publier chez nous', '/etre-edite'], ['Nos auteurs', '/auteurs'], ['Salon du livre jeunesse', '/salon-du-livre-jeunesse']].map(([t, u]) => <Link key={u} className="block text-muted no-underline hover:text-accent" to={u}>{t}</Link>)}</div>
        <div><p className="mb-1 text-sm font-extrabold uppercase text-ink">Nous joindre</p><span className="block">Nzeng-Ayong, Libreville</span><span className="block">Lun.–ven. 8 h 30 – 17 h</span>{site.contact.telephones.map(t => <a key={t} className="block text-muted no-underline" href={`tel:${t.replace(/\s/g, '')}`}>{t}</a>)}</div>
      </Wrap>
      <p className="m-0 border-t border-line px-5 py-6 text-center text-[11px] tracking-wide text-muted">© LES ÉDITIONS NTSAME | {new Date().getFullYear()} | MAQUETTE DE REFONTE — PROPOSITION B</p>
    </footer>
  </>
}

// Tranches de l'étagère : vrais titres, couleurs du logo et de la référence
const TRANCHES: [string, string, string, string, string, number][] = [
  ['Le soir autour du feu', 'Contes', '#D2559A', '#fff', 'h-[112px] w-6 sm:h-[260px] sm:w-10 md:h-[370px] md:w-16', -4],
  ['Tifar veut être un léopard', '8+', '#F2C230', '#14213D', 'h-[104px] w-5 sm:h-[245px] sm:w-9 md:h-[350px] md:w-12', 0],
  ['Divassa à Maghandi', 'Jeunesse', '#E8452C', '#fff', 'h-[92px] w-7 sm:h-[210px] sm:w-12 md:h-[300px] md:w-20 md:text-base md:font-extrabold', -6],
  ['Malédiction', 'Roman', '#1B4F9C', '#fff', 'h-[70px] w-4 sm:h-[150px] sm:w-7 md:h-[215px] md:w-9', 0],
  ['Et si les mots avaient une âme…', 'Roman', '#7FB3EA', '#14213D', 'h-[110px] w-6 sm:h-[245px] sm:w-10 md:h-[350px] md:w-14', 7],
]

export function Home() {
  const vedette = parTitre('Divassa à Maghandi')
  const rangs: [string, string][] = [['Romans', '/catalogue/romans'], ['Jeunesse', '/catalogue/jeunesse'], ['Poésie', '/catalogue/poesies'], ['Nouveautés', '/nouveautes'], ['Théâtre', '/catalogue/theatre'], ['Essais et documents', '/catalogue#rayons'], ["Sylvie Ntsame, l'œuvre", '/auteurs#sylvie-ntsame']]
  const [survol, setSurvol] = useState(3)
  return <>
    <section className="overflow-hidden pb-14 pt-8">
      <Wrap>
        <h1 aria-label="Les Éditions NTSAME" className="m-0 flex items-end justify-between font-head text-[clamp(38px,14vw,224px)] font-black leading-[.78] tracking-[-.03em] text-accent">
          <motion.span aria-hidden initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .6 }}>NTS</motion.span>
          <span aria-hidden className="mx-1 flex items-end gap-0.5 text-[7px] sm:gap-1.5 sm:text-[10px] font-medium leading-tight tracking-normal sm:mx-2 sm:gap-1.5 md:text-[13px]">
            {TRANCHES.map(([t, s, bg, fg, cls, r], i) => {
              const l = parTitre(t)
              return <motion.span key={t} initial={{ opacity: 0, y: -120, rotate: 0 }} animate={{ opacity: 1, y: 0, rotate: r }} transition={{ type: 'spring', stiffness: 120, damping: 14, delay: .2 + i * .08 }} whileHover={{ y: -14 }}>
                <Link to={`/livre/${l.slug}`} tabIndex={-1} className={`spine flex items-center justify-between py-3 no-underline [writing-mode:vertical-rl] ${cls}`} style={{ background: bg, color: fg }}><span>{t}</span><span className="hidden sm:inline">{s}</span></Link>
              </motion.span>
            })}
          </span>
          <motion.span aria-hidden initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .6 }}>AME</motion.span>
        </h1>
        <div className="flex flex-wrap justify-between gap-3 pb-6 pt-9 text-muted"><span>Les Éditions NTSAME · Édition, impression, diffusion · Libreville, depuis 2010</span><span>{livres.length} titres en ligne, à commander et à faire livrer</span></div>
        <div className="relative h-px bg-line"><motion.span className="absolute -top-px left-0 h-[3px] bg-accent" initial={{ width: 0 }} animate={{ width: '28%' }} transition={{ duration: 1.2, delay: .6 }} /></div>
      </Wrap>
    </section>

    <section className="bg-alt py-14"><Wrap className="grid gap-3.5 md:grid-cols-3">
      {([['Jeunesse', '/catalogue/jeunesse', '#D2559A', parTitre('Tifar veut être un léopard')], ['Romans', '/catalogue/romans', '#F2C230', parTitre('Et si les mots avaient une âme…')], ['Manuels scolaires', '/education', '#1B4F9C', null]] as const).map(([t, u, c, l], i) => (
        <Reveal key={t} delay={i * .08}><Link to={u} className="group flex h-full flex-col gap-7 bg-white px-9 pb-7 pt-9 text-ink no-underline">
          <span className="block w-[68%] -rotate-2 self-center transition duration-300 group-hover:-translate-y-2 group-hover:rotate-0">{l ? <Cover l={l} className="shadow-[8px_12px_26px_rgba(20,33,61,.22)]" /> : <img className="aspect-[3/4] w-full object-cover shadow-[8px_12px_26px_rgba(20,33,61,.22)]" src={img(site.education.concorde.img)} alt="Affiche de la Collection Concorde" loading="lazy" />}</span>
          <span className="flex items-center gap-3 text-xl font-extrabold"><i className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />{t}<ArrowRight className="ml-auto opacity-0 transition group-hover:opacity-100" size={20} aria-hidden /></span>
        </Link></Reveal>))}
    </Wrap></section>

    <section><Wrap className="relative max-w-[1100px] py-10">
      {rangs.map(([t, u], i) => <Link key={t} to={u} onMouseEnter={() => setSurvol(i)} onFocus={() => setSurvol(i)} className={`flex items-center justify-center gap-6 border-b border-line py-5 text-[clamp(24px,3vw,40px)] font-medium no-underline transition-colors last:border-0 ${survol === i ? 'text-accent' : 'text-[#9aa6b8]'}`}>
        {survol === i && <motion.span layoutId="fleche" aria-hidden><ArrowRight size={40} strokeWidth={1.25} /></motion.span>}{t}</Link>)}
      <Link to={`/livre/${vedette.slug}`} className="absolute right-10 top-40 hidden w-56 rotate-[4deg] flex-col gap-1.5 bg-white p-4 text-center text-sm text-ink no-underline shadow-[0_24px_50px_rgba(20,33,61,.22)] transition hover:rotate-0 lg:flex">
        <Cover l={vedette} /><span>{vedette.titre}</span><strong>{vedette.prixAffiche}</strong>
      </Link>
    </Wrap></section>

    <section className="bg-accent text-white"><Wrap className="flex flex-wrap gap-x-24 gap-y-10 py-20">
      <Reveal className="flex-[1_1_520px]"><h2 className="text-[clamp(40px,5vw,66px)] font-black uppercase leading-none">Des livres écrits ici, pour ceux qui lisent <span className="text-accent2">ici.</span></h2></Reveal>
      <Reveal className="flex-[1_1_360px] text-[#dbe5f6]" delay={.1}><p>Romans, contes, albums jeunesse et manuels scolaires : nous éditons, imprimons et diffusons des auteurs gabonais depuis 2010, et nous reversons leurs droits d'auteur.</p>
        <dl className="mt-6 grid grid-cols-3 gap-4 text-white">{site.chiffres.slice(0, 3).map(([n, t]) => <div key={t} className="flex flex-col-reverse"><dt className="text-[13px] text-[#b8c9e8]">{t}</dt><dd className="m-0 text-4xl font-black">{n}</dd></div>)}</dl></Reveal>
    </Wrap></section>

    <Section><div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
      {([['#F2C230', 'Airtel Money, Moov Money', 'Payez depuis votre téléphone, la commande part aussitôt.', null], ['#D2559A', 'Livré à votre porte', 'Grand Libreville, ou retrait à Nzeng-Ayong et Akébé.', null], ['#1B4F9C', 'Publier chez nous', 'Comité de lecture, imprimerie numérique, diffusion.', ['Être édité', '/etre-edite']], ['#E8452C', 'Manuel original ?', 'Vérifiez le code au dos de votre manuel Concorde.', ['Vérifier un manuel', '/verifier-un-manuel']]] as const).map(([c, t, d, l]) => (
        <div key={t}><i className="mb-5 block h-2 w-11" style={{ background: c }} /><h3 className="text-[22px] font-extrabold">{t}</h3><p className="mb-2 text-muted">{d}</p>{l && <Link className="font-extrabold" to={l[1]}>{l[0]}</Link>}</div>))}
    </div></Section>

    <section className="bg-alt py-20"><Wrap className="flex flex-wrap gap-3.5">
      <div className="flex-[1_1_300px] pr-8"><h2 className="font-black uppercase text-accent">La maison bouge.</h2><p className="text-muted">Salons, dédicaces, appels à manuscrits, visites : ce qui se passe à Nzeng-Ayong et autour du livre gabonais.</p><Link className="font-bold" to="/actualites">Toutes les actualités</Link></div>
      {site.actualites.filter(a => a.img).slice(0, 2).map(a => (
        <Link key={a.slug} to={`/actualites/${a.slug}`} className="group relative block min-h-[360px] flex-[1_1_280px] overflow-hidden bg-line text-ink no-underline">
          <img src={img(a.img)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
          <span className="absolute inset-x-3.5 bottom-3.5 bg-white px-3 py-2.5 font-extrabold">{a.titre}</span>
        </Link>))}
    </Wrap></section>
  </>
}
