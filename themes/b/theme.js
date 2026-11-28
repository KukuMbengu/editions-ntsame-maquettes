// Piste B · « L'étagère » — inspirée de BÖÖK, en version blanche aux couleurs du logo : le nom de la maison coupé par des tranches de livres.
const nav = [['Catalogue', 'catalogue/'], ['Jeunesse', 'catalogue/jeunesse/'], ['Éducation', 'education/'], ['Auteurs', 'auteurs/'], ['Actualités', 'actualites/']];
const nav2 = [['Être édité', 'etre-edite/'], ['La maison', 'maison/'], ['Où acheter', 'ou-acheter/']];

exports.layout = ({ titre, corps, route, R, site, opts }) => `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="root" content="${R}">
<title>${opts.home ? `${site.nom} · ${site.signature}` : `${titre} · ${site.nom}`}</title>
<meta name="description" content="Maison d'édition gabonaise depuis 2010 : romans, jeunesse, essais et manuels scolaires. Commande en ligne, paiement mobile, livraison à Libreville.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;800;900&display=swap">
<link rel="stylesheet" href="${R}assets/style.css"><link rel="icon" href="${R}assets/logo.png">
</head>
<body>
<header class="site-head">
  <div class="wrap head-row">
    <nav class="nav-l" id="main-nav" aria-label="Navigation principale">${nav.map(([t, u]) => `<a href="${R}${u}"${route + '/' === u ? ' aria-current="page"' : ''}>${t}</a>`).join('')}${nav2.map(([t, u]) => `<a class="only-m" href="${R}${u}">${t}</a>`).join('')}</nav>
    <a class="brand" href="${R}" aria-label="Les Éditions NTSAME, accueil"><img src="${R}assets/logo.png" alt="" width="58" height="64"></a>
    <div class="nav-r">${nav2.map(([t, u]) => `<a class="hide-m" href="${R}${u}">${t}</a>`).join('')}<a href="${R}panier/">Panier <span class="cart-count" hidden>0</span></a>
    <button class="menu-toggle" aria-controls="main-nav" aria-expanded="false">Menu</button></div>
  </div>
</header>
<main>${corps}</main>
<footer class="site-foot">
  <div class="wrap foot-grid">
    <div><p class="foot-h">Catalogue</p><a href="${R}catalogue/romans/">Romans</a><a href="${R}catalogue/jeunesse/">Jeunesse</a><a href="${R}education/">Manuels</a><a href="${R}nouveautes/">Nouveautés</a></div>
    <div><p class="foot-h">Commander</p><a href="${R}panier/">Panier</a><a href="${R}ou-acheter/">Où acheter</a><a href="${R}verifier-un-manuel/">Vérifier un manuel</a></div>
    <div class="foot-logo"><img src="${R}assets/logo.png" alt="Les Éditions NTSAME" width="120" height="134"></div>
    <div><p class="foot-h">La maison</p><a href="${R}maison/">À propos</a><a href="${R}etre-edite/">Publier chez nous</a><a href="${R}auteurs/">Nos auteurs</a><a href="${R}salon-du-livre-jeunesse/">Salon du livre jeunesse</a></div>
    <div><p class="foot-h">Nous joindre</p><span>Nzeng-Ayong, Libreville</span><span>Lun.–ven. 8 h 30 – 17 h</span>${site.contact.telephones.map(t => `<a href="tel:${t.replace(/\s/g, '')}">${t}</a>`).join('')}</div>
  </div>
  <p class="foot-legal">© LES ÉDITIONS NTSAME | ${new Date().getFullYear()} | MAQUETTE DE REFONTE — PISTE B</p>
</footer>
<script src="${R}assets/app.js"></script>
</body>
</html>`;

exports.home = h => {
  const { esc, img, site, livres, parRayon } = h;
  const L = t => livres.find(l => l.titre === t);
  const tranches = [
    ['Le soir autour du feu', 'Contes', '#D2559A', '#fff', 'h1', -4], ['Tifar veut être un léopard', '8+', '#F2C230', '#14213D', 'h2', 0],
    ['Divassa à Maghandi', 'Jeunesse', '#E8452C', '#fff', 'h3', -6], ['Malédiction', 'Roman', '#14213D', '#fff', 'h4', 0],
    ['Et si les mots avaient une âme…', 'Roman', '#7FB3EA', '#14213D', 'h5', 7]
  ];
  const vedette = L('Divassa à Maghandi');
  const act = site.actualites.filter(a => a.img).slice(0, 2);
  return `
<section class="hero">
  <div class="wrap">
    <h1 class="wordmark" aria-label="Les Éditions NTSAME">
      <span aria-hidden="true">NTS</span>
      <span class="shelf" aria-hidden="true">${tranches.map(([t, s, bg, fg, k, r]) => { const l = L(t); return `<a class="spine ${k}" href="{{R}}livre/${l.slug}/" tabindex="-1" style="background:${bg};color:${fg};transform:rotate(${r}deg)"><span>${esc(t)}</span><span>${esc(s)}</span></a>`; }).join('')}</span>
      <span aria-hidden="true">AME</span>
    </h1>
    <div class="hero-meta"><span>Les Éditions NTSAME · Édition, impression, diffusion · Libreville, depuis 2010</span><span>${livres.length} titres en ligne, à commander et à faire livrer</span></div>
    <div class="progress"><span></span></div>
  </div>
</section>

<section class="cards-3"><div class="wrap grid3">
  ${[['Jeunesse', 'jeunesse', '#D2559A', L('Tifar veut être un léopard')], ['Romans', 'romans', '#F2C230', L('Et si les mots avaient une âme…')], ['Manuels scolaires', 'education', '#1B4F9C', null]].map(([t, s, c, l]) => `
  <a class="r-card" href="{{R}}${s === 'education' ? 'education/' : 'catalogue/' + s + '/'}">
    ${l ? h.cover(l, 'tilt') : `<img class="cover tilt" src="${esc(img(site.education.concorde.img))}" alt="Affiche de la Collection Concorde">`}
    <span class="r-name"><i style="background:${c}"></i>${t}</span>
  </a>`).join('')}
</div></section>

<section class="rows"><div class="wrap rows-wrap">
  ${[['Romans', 'catalogue/romans/'], ['Jeunesse', 'catalogue/jeunesse/'], ['Poésie', 'catalogue/poesies/'], ['Nouveautés', 'nouveautes/'], ['Théâtre', 'catalogue/theatre/'], ['Essais et documents', 'catalogue/#essais'], ['Sylvie Ntsame, l\'œuvre', 'auteurs/#sylvie-ntsame']].map(([t, u], i) => `<a class="row${i === 3 ? ' on' : ''}" href="{{R}}${u}">${i === 3 ? '<svg width="64" height="14" viewBox="0 0 64 14" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M0 7h62M56 1l6 6-6 6"/></svg>' : ''}${esc(t)}</a>`).join('')}
  <a class="float-card" href="{{R}}livre/${vedette.slug}/">${h.cover(vedette)}<span>${esc(vedette.titre)}</span><strong>${vedette.prixAffiche}</strong></a>
</div></section>

<section class="manifesto"><div class="wrap man-row">
  <h2>Des livres écrits ici, pour ceux qui lisent <span>ici.</span></h2>
  <div><p>Romans, contes, albums jeunesse et manuels scolaires : nous éditons, imprimons et diffusons des auteurs gabonais depuis 2010, et nous reversons leurs droits d'auteur.</p>
  <dl>${site.chiffres.slice(0, 3).map(([n, t]) => `<div><dt>${esc(t)}</dt><dd>${esc(n)}</dd></div>`).join('')}</dl></div>
</div></section>

<section class="section"><div class="wrap svc">
  <div><i style="background:#F2C230"></i><h3>Airtel Money, Moov Money</h3><p>Payez depuis votre téléphone, la commande part aussitôt.</p></div>
  <div><i style="background:#D2559A"></i><h3>Livré à votre porte</h3><p>Grand Libreville, ou retrait à Nzeng-Ayong et Akébé.</p></div>
  <div><i style="background:#1B4F9C"></i><h3>Publier chez nous</h3><p>Comité de lecture, imprimerie numérique, diffusion.</p><a href="{{R}}etre-edite/">Être édité</a></div>
  <div><i style="background:#E8452C"></i><h3>Manuel original ?</h3><p>Vérifiez le code au dos de votre manuel Concorde.</p><a href="{{R}}verifier-un-manuel/">Vérifier un manuel</a></div>
</div></section>

<section class="section alt"><div class="wrap news-row">
  <div class="news-intro"><h2>La maison bouge.</h2><p>Salons, dédicaces, appels à manuscrits, visites : ce qui se passe à Nzeng-Ayong et autour du livre gabonais.</p><a href="{{R}}actualites/">Toutes les actualités</a></div>
  ${act.map(a => `<a class="news-tile" href="{{R}}actualites/${a.slug}/"><img src="${esc(img(a.img))}" alt="" loading="lazy"><span>${esc(a.titre)}</span></a>`).join('')}
</div></section>`;
};
