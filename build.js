#!/usr/bin/env node
// Générateur statique des maquettes des Éditions NTSAME.
//   node build.js [theme] [dossier-de-sortie]
//   ex. : node build.js a dist/a
// Le thème est lu dans themes/<theme>/ (theme.js + style.css). Sans argument, on lit site.config.json.
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const cfg = fs.existsSync(path.join(ROOT, 'site.config.json')) ? JSON.parse(fs.readFileSync(path.join(ROOT, 'site.config.json'), 'utf8')) : {};
const THEME = process.argv[2] || cfg.theme || 'a';
const OUT = path.resolve(process.argv[3] || cfg.out || 'dist');
const theme = require(path.join(ROOT, 'themes', THEME, 'theme.js'));

const site = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/site.json'), 'utf8'));
const raw = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/livres.json'), 'utf8'));

// ---------- utilitaires ----------
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slugify = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70);
const img = p => !p ? '' : /^https?:/.test(p) ? p : site.uploads + p;
const prixFCFA = p => { const m = String(p).match(/([\d.\s]+)\s*F\s*CFA/i); if (!m) return 0; return parseInt(m[1].replace(/[.\s]/g, ''), 10) || 0; };
const fmt = n => n.toLocaleString('fr-FR').replace(/ | /g, ' ') + ' FCFA';
const auteurNom = a => a.replace(/\s+/g, ' ').trim();
const dateFr = d => new Date(d + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

// ---------- modèle ----------
const rayons = site.rayons;
const rayon = s => rayons.find(r => r.slug === s) || { slug: s, nom: s, groupe: 'essais' };
const vus = new Set();
const livres = raw.map(([r, titre, auteur, isbn, prix, image, resume]) => {
  let slug = slugify(titre); while (vus.has(slug)) slug += '-2'; vus.add(slug);
  const n = prixFCFA(prix);
  return { rayon: r, titre, auteur: auteurNom(auteur), isbn, prixTexte: prix, prix: n, image: img(image), resume, slug,
    prixAffiche: n ? fmt(n) : 'Prix sur demande', euro: (String(prix).match(/\/\s*([\d.,]+)\s*€/) || [])[1] };
});
const parRayon = s => livres.filter(l => l.rayon === s);
const nouveautes = site.nouveautes.map(t => livres.find(l => l.titre === t)).filter(Boolean);
const auteurs = [...livres.reduce((m, l) => { if (/^collectif$|^les éditions/i.test(l.auteur)) return m; const k = l.auteur; m.set(k, [...(m.get(k) || []), l]); return m; }, new Map())]
  .sort((a, b) => a[0].localeCompare(b[0], 'fr'));

// ---------- pages ----------
const pages = [];
const page = (route, titre, corps, opts = {}) => pages.push({ route, titre, corps, opts });

// Fonctions communes, passées au thème (il peut les surcharger)
const h = {
  esc, img, fmt, slugify, dateFr, site, livres, rayons, rayon, parRayon, nouveautes, auteurs,
  // couverture : vraie image ou couverture typographique
  cover(l, cls = '') {
    return l.image
      ? `<img class="cover ${cls}" src="${esc(l.image)}" alt="Couverture : ${esc(l.titre)}" loading="lazy">`
      : `<div class="cover cover-type ${cls}" data-rayon="${l.rayon}" role="img" aria-label="Couverture : ${esc(l.titre)}"><span class="ct-auteur">${esc(l.auteur)}</span><span class="ct-titre">${esc(l.titre)}</span><span class="ct-maison">Éditions NTSAME</span></div>`;
  },
  addBtn(l, label = 'Ajouter au panier') {
    if (!l.prix) return `<a class="btn btn-ghost" href="{{R}}contact/">Demander le prix</a>`;
    return `<button class="btn add" type="button" data-add='${esc(JSON.stringify({ s: l.slug, t: l.titre, p: l.prix, i: l.image }))}'>${label}</button>`;
  },
  card(l) {
    return `<article class="book-card" data-rayon="${l.rayon}" data-q="${esc((l.titre + ' ' + l.auteur).toLowerCase())}">
  <a class="book-link" href="{{R}}livre/${l.slug}/">${h.cover(l)}<span class="book-title">${esc(l.titre)}</span></a>
  <span class="book-author">${esc(l.auteur)}</span>
  <span class="book-foot"><span class="book-price">${l.prixAffiche}</span>${l.prix ? h.addBtn(l, 'Ajouter') : ''}</span>
</article>`;
  },
  grid(list) { return `<div class="grid-books">${list.map(h.card).join('\n')}</div>`; },
  head(titre, intro = '', fil = []) {
    const crumbs = [['Accueil', '{{R}}'], ...fil].map(([t, u]) => u ? `<a href="${u}">${esc(t)}</a>` : `<span>${esc(t)}</span>`).join(' <span aria-hidden="true">/</span> ');
    return `<header class="page-head"><div class="wrap"><nav class="crumbs" aria-label="Fil d'Ariane">${crumbs}</nav><h1>${esc(titre)}</h1>${intro ? `<p class="lead">${intro}</p>` : ''}</div></header>`;
  },
};

// Accueil (propre à chaque thème)
page('', 'Accueil', theme.home(h), { home: true });

// Catalogue
const groupeLit = rayons.filter(r => r.groupe === 'litterature'), groupeEss = rayons.filter(r => r.groupe === 'essais');
const rayonTile = r => { const l = parRayon(r.slug); const c = l.find(x => x.image) || l[0]; return `<a class="rayon-tile" data-rayon="${r.slug}" href="{{R}}catalogue/${r.slug}/">${c ? h.cover(c, 'tile-cover') : ''}<span class="rt-nom">${esc(r.nom)}</span><span class="rt-n">${l.length} titre${l.length > 1 ? 's' : ''}</span></a>`; };
page('catalogue', 'Catalogue', `${h.head('Catalogue', `${livres.length} titres en ligne, de la littérature aux essais. Les manuels scolaires sont dans l'espace <a href="{{R}}education/">Éducation</a>.`, [['Catalogue']])}
<section class="section"><div class="wrap">
  <div class="filters" role="search"><label class="search"><span class="sr">Rechercher un titre ou un auteur</span><input type="search" id="q" placeholder="Rechercher un titre, un auteur…"></label>
  <div class="chips"><button class="chip on" data-f="">Tout</button>${rayons.map(r => `<button class="chip" data-f="${r.slug}">${esc(r.nom)}</button>`).join('')}</div></div>
  <p class="count" id="count"></p>
  ${h.grid(livres)}
</div></section>
<section class="section alt"><div class="wrap"><h2>Littérature</h2><div class="rayon-tiles">${groupeLit.map(rayonTile).join('')}</div>
<h2>Essais et documents</h2><div class="rayon-tiles">${groupeEss.map(rayonTile).join('')}</div></div></section>`);

for (const r of rayons) {
  const l = parRayon(r.slug);
  page(`catalogue/${r.slug}`, r.nom, `${h.head(r.nom, `${l.length} titre${l.length > 1 ? 's' : ''} · ${r.groupe === 'essais' ? 'Essais et documents' : 'Littérature'}`, [['Catalogue', '{{R}}catalogue/'], [r.nom]])}
<section class="section" data-rayon="${r.slug}"><div class="wrap">${h.grid(l)}</div></section>`);
}

// Fiches livres
for (const l of livres) {
  const r = rayon(l.rayon);
  const memes = livres.filter(x => x.auteur === l.auteur && x !== l).slice(0, 4);
  const autres = memes.length ? memes : parRayon(l.rayon).filter(x => x !== l).slice(0, 4);
  page(`livre/${l.slug}`, l.titre, `${h.head(l.titre, '', [['Catalogue', '{{R}}catalogue/'], [r.nom, `{{R}}catalogue/${r.slug}/`], [l.titre]])}
<section class="section"><div class="wrap book-detail">
  <div class="bd-cover">${h.cover(l, 'big')}</div>
  <div class="bd-info">
    <p class="bd-author"><a href="{{R}}auteurs/#${slugify(l.auteur)}">${esc(l.auteur)}</a></p>
    ${l.resume ? `<div class="prose"><p>${esc(l.resume)}</p></div>` : ''}
    <dl class="bd-meta"><div><dt>Rayon</dt><dd><a href="{{R}}catalogue/${r.slug}/">${esc(r.nom)}</a></dd></div>${l.isbn ? `<div><dt>${/ISSN/.test(l.isbn) ? 'ISSN' : 'ISBN'}</dt><dd>${esc(l.isbn.replace('ISSN ', ''))}</dd></div>` : ''}<div><dt>Prix</dt><dd>${l.prixAffiche}${l.euro && l.euro !== '00' ? ` · ${esc(l.euro)} €` : ''}</dd></div></dl>
    <div class="buy">
      <p class="buy-price">${l.prixAffiche}</p>
      ${h.addBtn(l)}
      <ul class="buy-opts"><li>Paiement Airtel Money, Moov Money ou à la livraison</li><li>Livraison à Libreville ou retrait à Nzeng-Ayong</li></ul>
    </div>
  </div>
</div></section>
${autres.length ? `<section class="section alt"><div class="wrap"><h2>${memes.length ? 'Du même auteur' : 'Dans le même rayon'}</h2>${h.grid(autres)}</div></section>` : ''}`);
}

// Nouveautés
page('nouveautes', 'Nouveautés', `${h.head('Nouveautés', 'Les derniers titres sortis des presses de la maison.', [['Nouveautés']])}
<section class="section"><div class="wrap">${h.grid(nouveautes)}</div></section>`);

// Éducation
const ed = site.education;
const eduItem = ([t, im, p]) => `<figure class="edu-item">${im ? `<img src="${esc(img(im))}" alt="${esc(t)}" loading="lazy">` : `<div class="cover cover-type" data-rayon="education"><span class="ct-titre">${esc(t)}</span></div>`}<figcaption>${esc(t)}${p ? `<span class="book-price">${esc(p)}</span>` : ''}</figcaption></figure>`;
page('education', 'Éducation', `${h.head('Éducation', esc(ed.intro), [['Éducation']])}
<nav class="section toc"><div class="wrap"><a href="#concorde">Collection Concorde</a><a href="#manuels">Manuels du primaire</a><a href="#parascolaire">Parascolaire</a><a href="#cahiers">Cahiers</a><a href="#bulletins">Bulletins</a><a href="{{R}}verifier-un-manuel/">Vérifier un manuel</a></div></nav>
<section class="section feature" id="concorde"><div class="wrap split"><div><h2>${esc(ed.concorde.titre)}</h2><p>${esc(ed.concorde.texte)}</p><p><a class="btn" href="{{R}}contact/">Commander pour une école</a> <a class="btn btn-ghost" href="{{R}}verifier-un-manuel/">Vérifier un manuel</a></p></div><img class="poster" src="${esc(img(ed.concorde.img))}" alt="Affiche de la Collection Concorde" loading="lazy"></div></section>
<section class="section" id="manuels"><div class="wrap"><h2>Manuels du primaire</h2>${ed.collections.map(c => `<h3>${esc(c.nom)}</h3>${c.note ? `<p class="note">${esc(c.note)}</p>` : ''}<div class="edu-grid">${c.items.map(eduItem).join('')}</div>`).join('')}</div></section>
<section class="section alt" id="parascolaire"><div class="wrap"><h2>Parascolaire</h2><div class="edu-grid">${ed.parascolaire.map(([t, i]) => eduItem([t, i, ''])).join('')}</div></div></section>
<section class="section" id="cahiers"><div class="wrap"><h2>Cahiers</h2><div class="edu-grid">${ed.cahiers.map((i, k) => eduItem([`Cahier ${k + 1}`, i, ''])).join('')}</div></div></section>
<section class="section alt" id="bulletins"><div class="wrap"><h2>Bulletins scolaires</h2><p>${esc(ed.prixBulletin)} le bulletin.</p><div class="edu-grid">${ed.bulletins.map(([t, i]) => eduItem([t, i, ed.prixBulletin])).join('')}</div></div></section>`);

// Vérifier un manuel (fonction proposée)
page('verifier-un-manuel', 'Vérifier un manuel', `${h.head('Vérifier un manuel', 'Saisissez le code imprimé au dos de votre manuel Concorde pour savoir s\'il s\'agit d\'un original.', [['Éducation', '{{R}}education/'], ['Vérifier un manuel']])}
<section class="section"><div class="wrap narrow">
  <form class="verify" id="verify"><label for="code">Code d'authenticité</label><div class="row"><input id="code" placeholder="Ex. CNC-6E-000000" autocomplete="off"><button class="btn" type="submit">Vérifier</button></div><p class="verify-out" id="verify-out" role="status"></p></form>
  <p class="note">Fonction proposée dans la refonte : chaque manuel recevrait un code unique à l'impression. Dans cette maquette, la vérification est simulée.</p>
</div></section>`);

// Auteurs
page('auteurs', 'Nos auteurs', `${h.head('Nos auteurs', `${auteurs.length} auteurs publiés sur ce site, par ordre alphabétique.`, [['Auteurs']])}
<section class="section"><div class="wrap"><div class="authors">${auteurs.map(([a, ls]) => `<div class="author" id="${slugify(a)}"><h2>${esc(a)}</h2><ul>${ls.map(l => `<li><a href="{{R}}livre/${l.slug}/">${esc(l.titre)}</a> <span>${esc(rayon(l.rayon).nom)}</span></li>`).join('')}</ul></div>`).join('')}</div></div></section>`);

// Être édité
const ee = site.etreEdite;
page('etre-edite', 'Être édité', `${h.head('Être édité', esc(ee.intro), [['Être édité']])}
<section class="section"><div class="wrap two">${ee.formules.map(f => `<article class="panel"><h2>${esc(f.titre)}</h2><p>${esc(f.texte)}</p>${f.maison.length ? `<p><strong>Les Éditions NTSAME se chargent de :</strong></p><ul>${f.maison.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</article>`).join('')}</div></section>
<section class="section alt"><div class="wrap"><h2>Les étapes</h2><ol class="steps">${ee.etapes.map(e => `<li>${esc(e)}</li>`).join('')}</ol><p><a class="btn" href="${esc(ee.formulaire)}" rel="noopener">Remplir le formulaire de soumission</a></p></div></section>
<section class="section"><div class="wrap"><h2>Après la lecture</h2><div class="three">${ee.reponses.map(([t, d]) => `<div class="panel"><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div></div></section>
<section class="section alt"><div class="wrap"><h2>Normes de présentation d'un manuscrit</h2><dl class="specs">${ee.normes.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl></div></section>`);

// La maison
const m = site.maison;
page('maison', 'Notre maison', `${h.head('Notre maison', esc(site.devise), [['La maison']])}
<section class="section"><div class="wrap split"><div class="prose">${m.paragraphes.map(p => `<p>${esc(p)}</p>`).join('')}</div><dl class="figures">${site.chiffres.map(([n, t]) => `<div><dd>${esc(n)}</dd><dt>${esc(t)}</dt></div>`).join('')}</dl></div></section>
<section class="section alt"><div class="wrap two"><div><h2>Nos événements littéraires</h2><ul class="ticks">${m.evenements.map(e => `<li>${esc(e)}</li>`).join('')}</ul><p><a href="{{R}}salon-du-livre-jeunesse/">Le Salon du Livre de Jeunesse</a></p></div><div><h2>Pourquoi publier chez nous</h2><ul class="ticks">${m.pourquoi.map(e => `<li>${esc(e)}</li>`).join('')}</ul></div></div></section>
<section class="section"><div class="wrap"><h2>Partenaires</h2><div class="logos">${site.partenaires.map(([n, i]) => `<img src="${esc(img(i))}" alt="${esc(n)}" loading="lazy">`).join('')}</div></div></section>
<section class="section alt"><div class="wrap"><h2>Galerie</h2><div class="gallery">${site.galerie.map(i => `<img src="${esc(img(i))}" alt="Photo des Éditions NTSAME" loading="lazy">`).join('')}</div></div></section>`);

// Où acheter
page('ou-acheter', 'Où acheter', `${h.head('Où acheter nos livres', `Sur ce site, dans nos deux librairies et chez ${site.pointsDeVente.length} points de vente au Gabon et à l'étranger.`, [['Où acheter']])}
<section class="section"><div class="wrap two">${site.librairies.map(l => `<article class="panel"><h2>${esc(l.nom)}</h2><p>${esc(l.ville)}</p><p>${l.tel.map(t => `<a href="tel:${t.replace(/\s/g, '')}">${esc(t)}</a>`).join('<br>')}</p></article>`).join('')}</div></section>
<section class="section alt"><div class="wrap"><h2>Points de vente</h2><label class="search"><span class="sr">Filtrer par quartier ou ville</span><input type="search" id="pdv-q" placeholder="Filtrer : gare routière, Port-Gentil, Oloumi…"></label>
<table class="table" id="pdv"><thead><tr><th>Point de vente</th><th>Où</th><th>Téléphone</th></tr></thead><tbody>${site.pointsDeVente.map(([n, o, t]) => `<tr><td>${esc(n)}</td><td>${esc(o)}</td><td>${esc(t)}</td></tr>`).join('')}</tbody></table></div></section>`);

// Salon du livre jeunesse
const sa = site.salon;
page('salon-du-livre-jeunesse', 'Salon du Livre de Jeunesse de Libreville', `${h.head('Salon du Livre de Jeunesse de Libreville', esc(sa.intro), [['Salon du livre jeunesse']])}
<section class="section"><div class="wrap two">${sa.concours.map(c => `<article class="panel"><h2>${esc(c.titre)}</h2><p>${esc(c.texte)}</p><ul class="docs">${c.docs.map(d => `<li><a href="{{R}}contact/">${esc(d)}</a></li>`).join('')}</ul></article>`).join('')}</div></section>
<section class="section alt"><div class="wrap"><h2>Lauréats</h2>${Object.entries(sa.laureats).map(([p, ns]) => `<h3>${esc(p)}</h3><ul class="ticks">${ns.map(n => `<li>${esc(n)}</li>`).join('')}</ul>`).join('')}</div></section>`);

// Actualités
const acts = site.actualites;
page('actualites', 'Actualités', `${h.head('Actualités', 'La vie de la maison, les salons et les appels à textes.', [['Actualités']])}
<section class="section"><div class="wrap"><div class="news">${acts.map(a => `<article class="news-card"><a href="{{R}}actualites/${a.slug}/">${a.img ? `<img src="${esc(img(a.img))}" alt="" loading="lazy">` : `<div class="news-ph"><span>${esc(a.cat)}</span></div>`}<span class="news-meta">${esc(a.cat)} · ${dateFr(a.date)}</span><span class="news-title">${esc(a.titre)}</span></a></article>`).join('')}</div></div></section>
<section class="section alt"><div class="wrap"><h2>Ils parlent de nous</h2><ul class="press">${site.presse.map((u, i) => `<li><a href="${esc(u)}" rel="noopener">Reportage vidéo ${i + 1} (YouTube)</a></li>`).join('')}</ul></div></section>`);
for (const a of acts) {
  page(`actualites/${a.slug}`, a.titre, `${h.head(a.titre, `${esc(a.cat)} · ${dateFr(a.date)}`, [['Actualités', '{{R}}actualites/'], [a.titre]])}
<section class="section"><div class="wrap narrow prose">${a.img ? `<img class="article-img" src="${esc(img(a.img))}" alt="" loading="lazy">` : ''}${a.texte.map(p => `<p>${esc(p)}</p>`).join('')}<p><a href="{{R}}actualites/">← Toutes les actualités</a></p></div></section>`);
}

// Contact
const c = site.contact;
page('contact', 'Contact', `${h.head('Nous contacter', 'Nous sommes joignables aux horaires d\'ouverture.', [['Contact']])}
<section class="section"><div class="wrap split">
  <div><h2>Coordonnées</h2><dl class="specs"><div><dt>Adresse</dt><dd>${esc(c.adresse)}</dd></div><div><dt>Téléphone</dt><dd>${c.telephones.map(t => `<a href="tel:${t.replace(/\s/g, '')}">${esc(t)}</a>`).join('<br>')}</dd></div><div><dt>E-mail</dt><dd><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></dd></div><div><dt>Horaires</dt><dd>${c.horaires.map(([j, hh]) => `${esc(j)} : ${esc(hh)}`).join('<br>')}</dd></div></dl></div>
  <form class="form" id="contact-form"><h2>Écrire à la maison</h2>
    <label>Nom<input name="nom" required></label><label>E-mail ou téléphone<input name="contact" required></label>
    <label>Objet<select name="objet"><option>Commander un livre</option><option>Commande pour une école</option><option>Publier un manuscrit</option><option>Presse et partenariats</option><option>Autre</option></select></label>
    <label>Message<textarea name="message" rows="5" required></textarea></label>
    <button class="btn" type="submit">Envoyer</button><p class="form-out" role="status"></p>
  </form>
</div></section>`);

// Panier (démo : paiement mobile + livraison)
page('panier', 'Panier', `${h.head('Votre panier', '', [['Panier']])}
<section class="section"><div class="wrap split cart">
  <div><div id="cart-lines"></div><p class="cart-empty" id="cart-empty">Votre panier est vide. <a href="{{R}}catalogue/">Parcourir le catalogue</a></p></div>
  <form class="form checkout" id="checkout"><h2>Commander</h2>
    <fieldset><legend>Réception</legend>
      <label class="opt"><input type="radio" name="liv" value="2000" checked> Livraison à domicile, Grand Libreville <span>[TARIF]</span></label>
      <label class="opt"><input type="radio" name="liv" value="0"> Retrait à la librairie (Nzeng-Ayong ou Akébé) <span>Gratuit</span></label>
      <label class="opt"><input type="radio" name="liv" value="0" data-devis="1"> Province ou étranger <span>Sur devis</span></label></fieldset>
    <fieldset><legend>Paiement</legend>
      <label class="opt"><input type="radio" name="pay" value="Airtel Money" checked> Airtel Money</label>
      <label class="opt"><input type="radio" name="pay" value="Moov Money"> Moov Money</label>
      <label class="opt"><input type="radio" name="pay" value="Carte bancaire"> Carte bancaire</label>
      <label class="opt"><input type="radio" name="pay" value="Paiement au retrait"> Payer au retrait</label></fieldset>
    <label>Numéro de téléphone<input name="tel" inputmode="tel" placeholder="07X XX XX XX" required></label>
    <p class="cart-total">Total : <strong id="cart-total">0 FCFA</strong></p>
    <button class="btn" type="submit">Valider la commande</button>
    <p class="form-out" role="status"></p>
    <p class="note">Maquette : le paiement mobile serait branché sur une passerelle (E-Billing ou pawaPay) dans la version finale.</p>
  </form>
</div></section>`);

// ---------- rendu ----------
const copie = (src, dst) => { fs.mkdirSync(path.dirname(dst), { recursive: true }); fs.copyFileSync(src, dst); };
fs.rmSync(OUT, { recursive: true, force: true });
for (const p of pages) {
  const depth = p.route ? p.route.split('/').length : 0;
  const R = '../'.repeat(depth);
  const html = theme.layout({ ...p, R, h, site }).replace(/\{\{R\}\}/g, R);
  const f = path.join(OUT, p.route, 'index.html');
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
}
fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
fs.writeFileSync(path.join(OUT, 'assets/style.css'),
  fs.readFileSync(path.join(ROOT, 'themes/base.css'), 'utf8') + '\n' + fs.readFileSync(path.join(ROOT, 'themes', THEME, 'style.css'), 'utf8'));
const themeAssets = path.join(ROOT, 'themes', THEME, 'assets');
if (fs.existsSync(themeAssets)) for (const f of fs.readdirSync(themeAssets)) copie(path.join(themeAssets, f), path.join(OUT, 'assets', f));
copie(path.join(ROOT, 'assets/app.js'), path.join(OUT, 'assets/app.js'));
for (const f of fs.readdirSync(path.join(ROOT, 'assets'))) if (/\.(png|jpe?g|svg|webp)$/.test(f)) copie(path.join(ROOT, 'assets', f), path.join(OUT, 'assets', f));
console.log(`Thème ${THEME} : ${pages.length} pages → ${path.relative(process.cwd(), OUT) || '.'}`);
