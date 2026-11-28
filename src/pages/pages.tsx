// Pages communes aux trois pistes (le contenu du site actuel). L'accueil, l'en-tête et le pied sont propres à chaque piste.
import { useMemo, useState, type FormEvent } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, Check, Download, MapPin, Phone, Mail, Clock, ShieldCheck, ShieldX, Trash2, Minus, Plus } from 'lucide-react'
import { site, livres, livre as getLivre, rayons, rayon, parRayon, nouveautes, auteurs, img, slugify, dateFr, fmt } from '../lib/catalogue'
import { usePanier } from '../lib/cart'
import { AddButton, BookGrid, Cover, PageHead, Section, Wrap } from '../components/ui'

const Tel = ({ t }: { t: string }) => <a href={`tel:${t.replace(/\s/g, '')}`}>{t}</a>

export function Catalogue() {
  const [params] = useSearchParams()
  const [q, setQ] = useState(params.get('q') || '')
  const [f, setF] = useState(params.get('rayon') || '')
  const list = useMemo(() => livres.filter(l => (!f || l.rayon === f) && (!q || (l.titre + ' ' + l.auteur).toLowerCase().includes(q.toLowerCase()))), [q, f])
  const tile = (slug: string) => {
    const r = rayon(slug), ls = parRayon(slug), c = ls.find(x => x.image) || ls[0]
    return <Link key={slug} to={`/catalogue/${slug}`} className="rayon-tile flex flex-col gap-1.5 text-ink no-underline">{c && <Cover l={c} />}<strong className="font-head text-lg">{r.nom}</strong><span className="text-sm text-muted">{ls.length} titre{ls.length > 1 ? 's' : ''}</span></Link>
  }
  return <>
    <PageHead titre="Catalogue" intro={<>{livres.length} titres en ligne, de la littérature aux essais. Les manuels scolaires sont dans l'espace <Link to="/education">Éducation</Link>.</>} fil={[['Catalogue']]} />
    <Section>
      <div className="mb-6 flex flex-col gap-4">
        <label><span className="sr-only">Rechercher un titre ou un auteur</span><input className="field max-w-lg" type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Rechercher un titre, un auteur…" /></label>
        <div className="flex flex-wrap gap-2">{[['', 'Tout'], ...rayons.map(r => [r.slug, r.nom])].map(([s, n]) => <button key={s} className={`chip ${f === s ? 'chip-on' : ''}`} onClick={() => setF(s)}>{n}</button>)}</div>
        <p className="text-sm text-muted">{list.length} titre{list.length > 1 ? 's' : ''}</p>
      </div>
      <BookGrid list={list} />
    </Section>
    <Section alt id="rayons">
      <h2>Littérature</h2><div className="mb-12 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">{rayons.filter(r => r.groupe === 'litterature').map(r => tile(r.slug))}</div>
      <h2>Essais et documents</h2><div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">{rayons.filter(r => r.groupe === 'essais').map(r => tile(r.slug))}</div>
    </Section>
  </>
}

export function RayonPage() {
  const { slug = '' } = useParams(); const r = rayon(slug); const ls = parRayon(slug)
  return <>
    <PageHead titre={r.nom} intro={`${ls.length} titre${ls.length > 1 ? 's' : ''} · ${r.groupe === 'essais' ? 'Essais et documents' : 'Littérature'}`} fil={[['Catalogue', '/catalogue'], [r.nom]]} />
    <Section className="rayon-section"><div data-rayon={slug}><BookGrid list={ls} /></div></Section>
  </>
}

export function LivrePage() {
  const { slug = '' } = useParams(); const l = getLivre(slug)
  if (!l) return <Introuvable />
  const r = rayon(l.rayon)
  const memes = livres.filter(x => x.auteur === l.auteur && x !== l).slice(0, 5)
  const autres = memes.length ? memes : parRayon(l.rayon).filter(x => x !== l).slice(0, 5)
  return <>
    <PageHead titre={l.titre} fil={[['Catalogue', '/catalogue'], [r.nom, `/catalogue/${r.slug}`], [l.titre]]} />
    <Section>
      <div className="grid items-start gap-10 md:grid-cols-[minmax(220px,380px)_1fr] md:gap-14">
        <Cover l={l} className="book-big shadow-[12px_16px_34px_rgba(20,33,61,.22)]" />
        <div>
          <p className="mb-4 font-head text-xl font-bold"><Link to={`/auteurs#${slugify(l.auteur)}`}>{l.auteur}</Link></p>
          {l.resume && <p className="max-w-[68ch]">{l.resume}</p>}
          <dl className="my-6 grid grid-cols-2 gap-4 border-y border-line py-4 sm:grid-cols-3">
            <div><dt className="text-sm text-muted">Rayon</dt><dd className="font-semibold"><Link to={`/catalogue/${r.slug}`}>{r.nom}</Link></dd></div>
            {l.isbn && <div><dt className="text-sm text-muted">{/ISSN/.test(l.isbn) ? 'ISSN' : 'ISBN'}</dt><dd className="font-semibold">{l.isbn.replace('ISSN ', '')}</dd></div>}
            <div><dt className="text-sm text-muted">Prix</dt><dd className="font-semibold">{l.prixAffiche}{l.euro && l.euro !== '00' ? ` · ${l.euro} €` : ''}</dd></div>
          </dl>
          <div className="flex flex-wrap items-center gap-4">
            <p className="m-0 font-head text-3xl font-extrabold">{l.prixAffiche}</p><AddButton l={l} />
          </div>
          <ul className="mt-4 list-none space-y-1 p-0 text-[15px] text-muted">
            <li className="flex gap-2"><Check size={18} className="text-accent" aria-hidden />Paiement Airtel Money, Moov Money ou à la livraison</li>
            <li className="flex gap-2"><Check size={18} className="text-accent" aria-hidden />Livraison à Libreville ou retrait à Nzeng-Ayong</li>
          </ul>
        </div>
      </div>
    </Section>
    {autres.length > 0 && <Section alt><h2>{memes.length ? 'Du même auteur' : 'Dans le même rayon'}</h2><BookGrid list={autres} /></Section>}
  </>
}

export const Nouveautes = () => <><PageHead titre="Nouveautés" intro="Les derniers titres sortis des presses de la maison." fil={[['Nouveautés']]} /><Section><BookGrid list={nouveautes} /></Section></>

const EduItem = ({ t, im, p }: { t: string; im: string; p?: string }) => (
  <figure className="m-0">
    {im ? <img className="aspect-[3/4] w-full bg-line object-cover" src={img(im)} alt={t} loading="lazy" /> : <div className="cover-type flex aspect-[3/4] items-end p-3 font-head font-bold" data-rayon="education">{t}</div>}
    <figcaption className="mt-2 flex flex-col text-sm">{t}{p && <strong>{p}</strong>}</figcaption>
  </figure>
)
export function Education() {
  const ed = site.education
  const grid = 'my-4 mb-10 grid grid-cols-2 gap-5 sm:grid-cols-4 lg:grid-cols-6'
  return <>
    <PageHead titre="Éducation" intro={ed.intro} fil={[['Éducation']]} />
    <nav className="border-b border-line py-4"><Wrap className="flex flex-wrap gap-x-6 gap-y-2 font-head font-semibold">{[['concorde', 'Collection Concorde'], ['manuels', 'Manuels du primaire'], ['parascolaire', 'Parascolaire'], ['cahiers', 'Cahiers'], ['bulletins', 'Bulletins']].map(([h, t]) => <Link key={h} to={`/education#${h}`}>{t}</Link>)}<Link to="/verifier-un-manuel">Vérifier un manuel</Link></Wrap></nav>
    <Section alt id="concorde"><div className="grid items-center gap-10 md:grid-cols-[1.3fr_1fr]"><div><h2>{ed.concorde.titre}</h2><p>{ed.concorde.texte}</p><p className="flex flex-wrap gap-3"><Link className="btn" to="/contact">Commander pour une école</Link><Link className="btn btn-ghost" to="/verifier-un-manuel">Vérifier un manuel</Link></p></div><img className="max-h-[520px] w-auto justify-self-end" src={img(ed.concorde.img)} alt="Affiche de la Collection Concorde" loading="lazy" /></div></Section>
    <Section id="manuels"><h2>Manuels du primaire</h2>{ed.collections.map(c => <div key={c.nom}><h3>{c.nom}</h3>{c.note && <p className="note">{c.note}</p>}<div className={grid}>{c.items.map(([t, i, p]) => <EduItem key={t} t={t} im={i} p={p} />)}</div></div>)}</Section>
    <Section alt id="parascolaire"><h2>Parascolaire</h2><div className={grid}>{ed.parascolaire.map(([t, i]) => <EduItem key={t} t={t} im={i} />)}</div></Section>
    <Section id="cahiers"><h2>Cahiers</h2><div className={grid}>{ed.cahiers.map((i, k) => <EduItem key={i} t={`Cahier ${k + 1}`} im={i} />)}</div></Section>
    <Section alt id="bulletins"><h2>Bulletins scolaires</h2><p>{ed.prixBulletin} le bulletin.</p><div className={grid}>{ed.bulletins.map(([t, i]) => <EduItem key={t} t={t} im={i} p={ed.prixBulletin} />)}</div></Section>
  </>
}

export function Verifier() {
  const [code, setCode] = useState(''); const [res, setRes] = useState<null | boolean>(null)
  const go = (e: FormEvent) => { e.preventDefault(); setRes(/^CNC-6E-\d{6}$/.test(code.trim().toUpperCase())) }
  return <>
    <PageHead titre="Vérifier un manuel" intro="Saisissez le code imprimé au dos de votre manuel Concorde pour savoir s'il s'agit d'un original." fil={[['Éducation', '/education'], ['Vérifier un manuel']]} />
    <Section><div className="max-w-2xl">
      <form onSubmit={go} className="flex flex-col gap-3"><label htmlFor="code" className="font-head font-bold">Code d'authenticité</label>
        <div className="flex flex-wrap gap-3"><input id="code" className="field flex-1" value={code} onChange={e => setCode(e.target.value)} placeholder="Ex. CNC-6E-000000" autoComplete="off" /><button className="btn">Vérifier</button></div></form>
      {res !== null && <p role="status" className={`mt-5 flex items-start gap-2 font-bold ${res ? 'text-green-700' : 'text-red-700'}`}>{res ? <ShieldCheck aria-hidden /> : <ShieldX aria-hidden />}{res ? 'Code reconnu : ce manuel est un original des Éditions NTSAME.' : `Code inconnu : ce manuel n'a pas été imprimé par les Éditions NTSAME. Signalez-le au ${site.contact.telephones[0]}.`}</p>}
      <p className="note mt-8">Fonction proposée dans la refonte : chaque manuel recevrait un code unique à l'impression. Ici, la vérification est simulée (essayez CNC-6E-123456).</p>
    </div></Section>
  </>
}

export const Auteurs = () => <>
  <PageHead titre="Nos auteurs" intro={`${auteurs.length} auteurs publiés, par ordre alphabétique.`} fil={[['Auteurs']]} />
  <Section><div className="columns-1 gap-10 sm:columns-2 lg:columns-3">{auteurs.map(([a, ls]) => (
    <div key={a} id={slugify(a)} className="mb-7 break-inside-avoid scroll-mt-24"><h2 className="mb-1.5 text-xl">{a}</h2><ul className="m-0 list-none p-0">{ls.map(l => <li key={l.slug} className="py-0.5 text-[15px]"><Link to={`/livre/${l.slug}`}>{l.titre}</Link> <span className="ml-1 text-xs text-muted">{rayon(l.rayon).nom}</span></li>)}</ul></div>
  ))}</div></Section>
</>

export function EtreEdite() {
  const ee = site.etreEdite
  return <>
    <PageHead titre="Être édité" intro={ee.intro} fil={[['Être édité']]} />
    <Section><div className="grid gap-7 md:grid-cols-2">{ee.formules.map(f => <article key={f.titre} className="panel"><h2 className="text-2xl md:text-3xl">{f.titre}</h2><p>{f.texte}</p>{f.maison.length > 0 && <><p className="font-bold">Les Éditions NTSAME se chargent de :</p><ul>{f.maison.map(x => <li key={x}>{x}</li>)}</ul></>}</article>)}</div></Section>
    <Section alt><h2>Les étapes</h2><ol className="max-w-[70ch] space-y-2 pl-5">{ee.etapes.map(e => <li key={e}>{e}</li>)}</ol><a className="btn mt-6" href={ee.formulaire} rel="noopener">Remplir le formulaire de soumission</a></Section>
    <Section><h2>Après la lecture</h2><div className="grid gap-6 md:grid-cols-3">{ee.reponses.map(([t, d]) => <div key={t} className="panel"><h3>{t}</h3><p className="m-0">{d}</p></div>)}</div></Section>
    <Section alt><h2>Normes de présentation d'un manuscrit</h2><dl>{ee.normes.map(([t, d]) => <div key={t} className="grid gap-1 border-b border-line py-4 md:grid-cols-[220px_1fr] md:gap-5"><dt className="font-bold">{t}</dt><dd className="m-0">{d}</dd></div>)}</dl></Section>
  </>
}

export function Maison() {
  const m = site.maison
  return <>
    <PageHead titre="Notre maison" intro={site.devise} fil={[['La maison']]} />
    <Section><div className="grid gap-12 md:grid-cols-[1.3fr_1fr]"><div className="max-w-[68ch]">{m.paragraphes.map(p => <p key={p}>{p}</p>)}</div>
      <dl className="grid grid-cols-2 gap-6 self-start">{site.chiffres.map(([n, t]) => <div key={t} className="flex flex-col-reverse"><dt className="text-[15px] text-muted">{t}</dt><dd className="m-0 font-head text-5xl font-extrabold text-accent">{n}</dd></div>)}</dl></div></Section>
    <Section alt><div className="grid gap-10 md:grid-cols-2"><div><h2>Nos événements littéraires</h2><ul className="space-y-2 pl-5">{m.evenements.map(e => <li key={e}>{e}</li>)}</ul><Link to="/salon-du-livre-jeunesse">Le Salon du Livre de Jeunesse</Link></div><div><h2>Pourquoi publier chez nous</h2><ul className="space-y-2 pl-5">{m.pourquoi.map(e => <li key={e}>{e}</li>)}</ul></div></div></Section>
    <Section><h2>Partenaires</h2><div className="flex flex-wrap items-center gap-8">{site.partenaires.map(([n, i]) => <img key={i} className="h-16 w-auto object-contain" src={img(i)} alt={n} loading="lazy" />)}</div></Section>
    <Section alt><h2>Galerie</h2><div className="grid grid-cols-2 gap-3 md:grid-cols-3">{site.galerie.map(i => <img key={i} className="aspect-[4/3] w-full object-cover" src={img(i)} alt="Photo des Éditions NTSAME" loading="lazy" />)}</div></Section>
  </>
}

export function OuAcheter() {
  const [q, setQ] = useState('')
  const rows = site.pointsDeVente.filter(r => r.join(' ').toLowerCase().includes(q.toLowerCase()))
  return <>
    <PageHead titre="Où acheter nos livres" intro={`Sur ce site, dans nos deux librairies et chez ${site.pointsDeVente.length} points de vente au Gabon et à l'étranger.`} fil={[['Où acheter']]} />
    <Section><div className="grid gap-7 md:grid-cols-2">{site.librairies.map(l => <article key={l.nom} className="panel"><h2 className="text-2xl md:text-3xl">{l.nom}</h2><p className="flex items-center gap-2"><MapPin size={18} aria-hidden />{l.ville}</p><p className="m-0 flex flex-col">{l.tel.map(t => <Tel key={t} t={t} />)}</p></article>)}</div></Section>
    <Section alt><h2>Points de vente</h2>
      <label><span className="sr-only">Filtrer par quartier ou ville</span><input className="field max-w-lg" type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Filtrer : gare routière, Port-Gentil, Oloumi…" /></label>
      <div className="mt-5 overflow-x-auto"><table className="w-full border-collapse text-[15px]"><thead><tr>{['Point de vente', 'Où', 'Téléphone'].map(h => <th key={h} className="border-b border-line px-3 py-2.5 text-left font-head">{h}</th>)}</tr></thead>
        <tbody>{rows.map(([n, o, t]) => <tr key={n + o}><td className="border-b border-line px-3 py-2.5">{n}</td><td className="border-b border-line px-3 py-2.5">{o}</td><td className="border-b border-line px-3 py-2.5 whitespace-nowrap">{t}</td></tr>)}</tbody></table></div>
    </Section>
  </>
}

export function Salon() {
  const sa = site.salon
  return <>
    <PageHead titre="Salon du Livre de Jeunesse de Libreville" intro={sa.intro} fil={[['Salon du livre jeunesse']]} />
    <Section><div className="grid gap-7 md:grid-cols-2">{sa.concours.map(c => <article key={c.titre} className="panel"><h2 className="text-2xl md:text-3xl">{c.titre}</h2><p>{c.texte}</p><ul className="m-0 list-none space-y-2 p-0">{c.docs.map(d => <li key={d}><Link className="inline-flex items-center gap-2" to="/contact"><Download size={16} aria-hidden />{d}</Link></li>)}</ul></article>)}</div></Section>
    <Section alt><h2>Lauréats</h2>{Object.entries(sa.laureats).map(([p, ns]) => <div key={p}><h3>{p}</h3><ul className="pl-5">{ns.map(n => <li key={n}>{n}</li>)}</ul></div>)}</Section>
  </>
}

export const NewsCard = ({ a }: { a: (typeof site.actualites)[number] }) => (
  <Link to={`/actualites/${a.slug}`} className="group flex flex-col gap-2.5 text-ink no-underline">
    <span className="block overflow-hidden">{a.img ? <img className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105" src={img(a.img)} alt="" loading="lazy" /> : <span className="cover-type flex aspect-[16/10] items-end p-5 font-head text-2xl font-bold">{a.cat}</span>}</span>
    <span className="text-sm text-muted">{a.cat} · {dateFr(a.date)}</span><span className="text-lg font-bold leading-snug">{a.titre}</span>
  </Link>
)
export const Actualites = () => <>
  <PageHead titre="Actualités" intro="La vie de la maison, les salons et les appels à textes." fil={[['Actualités']]} />
  <Section><div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{site.actualites.map(a => <NewsCard key={a.slug} a={a} />)}</div></Section>
  <Section alt><h2>Ils parlent de nous</h2><ul className="pl-5">{site.presse.map((u, i) => <li key={u}><a href={u} rel="noopener">Reportage vidéo {i + 1} (YouTube)</a></li>)}</ul></Section>
</>
export function Article() {
  const { slug } = useParams(); const a = site.actualites.find(x => x.slug === slug)
  if (!a) return <Introuvable />
  return <>
    <PageHead titre={a.titre} intro={`${a.cat} · ${dateFr(a.date)}`} fil={[['Actualités', '/actualites'], [a.titre]]} />
    <Section><div className="max-w-3xl">{a.img && <img className="mb-7 w-full" src={img(a.img)} alt="" />}{a.texte.map(p => <p key={p}>{p}</p>)}<Link className="inline-flex items-center gap-2" to="/actualites"><ArrowLeft size={16} aria-hidden />Toutes les actualités</Link></div></Section>
  </>
}

export function Contact() {
  const c = site.contact; const [ok, setOk] = useState(false)
  return <>
    <PageHead titre="Nous contacter" intro="Nous sommes joignables aux horaires d'ouverture." fil={[['Contact']]} />
    <Section><div className="grid gap-12 md:grid-cols-[1fr_1.1fr]">
      <ul className="m-0 list-none space-y-5 p-0">
        <li className="flex gap-3"><MapPin className="shrink-0 text-accent" aria-hidden /><span>{c.adresse}</span></li>
        <li className="flex gap-3"><Phone className="shrink-0 text-accent" aria-hidden /><span className="flex flex-col">{c.telephones.map(t => <Tel key={t} t={t} />)}</span></li>
        <li className="flex gap-3"><Mail className="shrink-0 text-accent" aria-hidden /><a href={`mailto:${c.email}`}>{c.email}</a></li>
        <li className="flex gap-3"><Clock className="shrink-0 text-accent" aria-hidden /><span className="flex flex-col">{c.horaires.map(([j, h]) => <span key={j}>{j} : {h}</span>)}</span></li>
      </ul>
      <form className="flex flex-col gap-4 rounded-theme bg-alt p-7" onSubmit={e => { e.preventDefault(); setOk(true); (e.target as HTMLFormElement).reset() }}>
        <h2 className="text-2xl">Écrire à la maison</h2>
        <label className="flex flex-col gap-1.5 font-semibold">Nom<input className="field" required /></label>
        <label className="flex flex-col gap-1.5 font-semibold">E-mail ou téléphone<input className="field" required /></label>
        <label className="flex flex-col gap-1.5 font-semibold">Objet<select className="field">{['Commander un livre', 'Commande pour une école', 'Publier un manuscrit', 'Presse et partenariats', 'Autre'].map(o => <option key={o}>{o}</option>)}</select></label>
        <label className="flex flex-col gap-1.5 font-semibold">Message<textarea className="field" rows={5} required /></label>
        <button className="btn self-start">Envoyer</button>
        {ok && <p role="status" className="m-0 font-semibold text-accent">Message prêt à être envoyé (démonstration).</p>}
      </form>
    </div></Section>
  </>
}

const LIV = [['2000', 'Livraison à domicile, Grand Libreville', '[TARIF]'], ['0', 'Retrait à la librairie (Nzeng-Ayong ou Akébé)', 'Gratuit'], ['0', 'Province ou étranger', 'Sur devis']]
const PAY = ['Airtel Money', 'Moov Money', 'Carte bancaire', 'Payer au retrait']
export function Panier() {
  const { lignes, changer, total } = usePanier()
  const [liv, setLiv] = useState(0); const [pay, setPay] = useState(PAY[0]); const [msg, setMsg] = useState('')
  const frais = lignes.length ? +LIV[liv][0] : 0
  const opt = 'flex cursor-pointer items-center gap-3 rounded-theme border border-line bg-white px-3 py-2.5 font-normal'
  return <>
    <PageHead titre="Votre panier" fil={[['Panier']]} />
    <Section><div className="grid items-start gap-12 md:grid-cols-[1.2fr_1fr]">
      <div>{lignes.length === 0 ? <p>Votre panier est vide. <Link to="/catalogue">Parcourir le catalogue</Link></p> : lignes.map(x => (
        <div key={x.slug} className="grid grid-cols-[64px_1fr_auto] items-center gap-4 border-b border-line py-3.5">
          {x.image ? <img className="aspect-[3/4] w-16 object-cover" src={x.image} alt="" /> : <span className="cover-type block aspect-[3/4] w-16" />}
          <div><Link to={`/livre/${x.slug}`}>{x.titre}</Link><span className="block text-sm text-muted">{fmt(x.prix)}</span></div>
          <div className="flex items-center gap-2">
            <button className="grid h-9 w-9 place-items-center rounded-theme border border-line bg-white" onClick={() => changer(x.slug, -1)} aria-label="Retirer un exemplaire">{x.q === 1 ? <Trash2 size={16} /> : <Minus size={16} />}</button>
            <span className="w-6 text-center">{x.q}</span>
            <button className="grid h-9 w-9 place-items-center rounded-theme border border-line bg-white" onClick={() => changer(x.slug, 1)} aria-label="Ajouter un exemplaire"><Plus size={16} /></button>
          </div>
        </div>))}</div>
      <form className="flex flex-col gap-4 rounded-theme bg-alt p-7" onSubmit={e => { e.preventDefault(); setMsg(!lignes.length ? "Ajoutez d'abord un livre au panier." : pay === 'Payer au retrait' ? 'Commande enregistrée (démonstration). Vous paierez au retrait.' : `Démonstration : une demande de paiement ${pay} serait envoyée sur votre téléphone.`) }}>
        <h2 className="text-2xl">Commander</h2>
        <fieldset className="flex flex-col gap-2"><legend className="mb-2 font-bold">Réception</legend>{LIV.map(([, t, p], i) => <label key={t} className={opt}><input type="radio" name="liv" checked={liv === i} onChange={() => setLiv(i)} />{t}<span className="ml-auto text-sm text-muted">{p}</span></label>)}</fieldset>
        <fieldset className="flex flex-col gap-2"><legend className="mb-2 font-bold">Paiement</legend>{PAY.map(p => <label key={p} className={opt}><input type="radio" name="pay" checked={pay === p} onChange={() => setPay(p)} />{p}</label>)}</fieldset>
        <label className="flex flex-col gap-1.5 font-semibold">Numéro de téléphone<input className="field" inputMode="tel" placeholder="07X XX XX XX" required /></label>
        <p className="m-0 text-xl">Total : <strong>{fmt(total + frais)}</strong>{frais > 0 && <span className="text-sm text-muted"> (livraison incluse)</span>}</p>
        <button className="btn">Valider la commande</button>
        {msg && <p role="status" className="m-0 font-semibold text-accent">{msg}</p>}
        <p className="note m-0">Maquette : le paiement mobile serait branché sur une passerelle (E-Billing ou pawaPay) dans la version finale.</p>
      </form>
    </div></Section>
  </>
}

export const Introuvable = () => <><PageHead titre="Page introuvable" /><Section><Link className="btn" to="/">Retour à l'accueil</Link></Section></>
