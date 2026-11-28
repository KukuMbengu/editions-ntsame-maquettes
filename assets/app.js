// Comportements communs aux trois maquettes : menu mobile, panier, filtres, formulaires de démonstration.
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const fmt = n => n.toLocaleString('fr-FR').replace(/ | /g, ' ') + ' FCFA';
  const KEY = 'ntsame-panier';
  const lire = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
  const ecrire = c => { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} majBadge(); };
  const majBadge = () => { const n = lire().reduce((a, x) => a + x.q, 0); $$('.cart-count').forEach(b => { b.textContent = n; b.hidden = !n; }); };

  // Menu mobile
  $$('.menu-toggle').forEach(b => b.addEventListener('click', () => {
    const nav = document.getElementById(b.getAttribute('aria-controls'));
    const open = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', open); nav && nav.classList.toggle('open', open);
  }));

  // Ajouter au panier
  $$('[data-add]').forEach(b => b.addEventListener('click', () => {
    const l = JSON.parse(b.dataset.add); const c = lire(); const x = c.find(i => i.s === l.s);
    x ? x.q++ : c.push({ ...l, q: 1 }); ecrire(c);
    const t = b.textContent; b.textContent = 'Ajouté ✓'; b.classList.add('done');
    setTimeout(() => { b.textContent = t; b.classList.remove('done'); }, 1400);
  }));
  majBadge();

  // Page panier
  const lignes = $('#cart-lines');
  if (lignes) {
    const R = (document.querySelector('meta[name="root"]') || {}).content || '';
    const rendre = () => {
      const c = lire(); $('#cart-empty').hidden = !!c.length;
      lignes.innerHTML = c.map((x, i) => `<div class="cart-line"><img src="${x.i || ''}" alt=""><div><a href="${R}livre/${x.s}/">${x.t}</a><span>${fmt(x.p)}</span></div>
        <div class="qty"><button type="button" data-d="${i}" aria-label="Retirer un exemplaire">−</button><span>${x.q}</span><button type="button" data-u="${i}" aria-label="Ajouter un exemplaire">+</button></div></div>`).join('');
      const liv = $('input[name="liv"]:checked'); const frais = c.length && liv ? +liv.value : 0;
      $('#cart-total').textContent = fmt(c.reduce((a, x) => a + x.p * x.q, 0) + frais) + (frais ? ' (livraison incluse)' : '');
    };
    lignes.addEventListener('click', e => {
      const c = lire(); const u = e.target.dataset.u, d = e.target.dataset.d;
      if (u !== undefined) c[u].q++; if (d !== undefined) { c[d].q--; if (!c[d].q) c.splice(d, 1); }
      ecrire(c); rendre();
    });
    $$('input[name="liv"]').forEach(r => r.addEventListener('change', rendre));
    $('#checkout').addEventListener('submit', e => {
      e.preventDefault(); const out = $('#checkout .form-out');
      if (!lire().length) { out.textContent = 'Ajoutez d\'abord un livre au panier.'; return; }
      const pay = $('input[name="pay"]:checked').value;
      out.textContent = pay === 'Paiement au retrait'
        ? 'Commande enregistrée (démonstration). Vous paierez au retrait.'
        : `Démonstration : une demande de paiement ${pay} serait envoyée sur votre téléphone.`;
    });
    rendre();
  }

  // Filtres du catalogue
  const q = $('#q');
  if (q) {
    let f = '';
    const appliquer = () => {
      const t = q.value.trim().toLowerCase(); let n = 0;
      $$('.grid-books .book-card').forEach(c => { const ok = (!f || c.dataset.rayon === f) && (!t || c.dataset.q.includes(t)); c.hidden = !ok; n += ok; });
      $('#count').textContent = n + ' titre' + (n > 1 ? 's' : '');
    };
    const depuisUrl = new URLSearchParams(location.search).get('q'); if (depuisUrl) q.value = depuisUrl;
    q.addEventListener('input', appliquer);
    $$('.chip').forEach(b => b.addEventListener('click', () => { $$('.chip').forEach(x => x.classList.remove('on')); b.classList.add('on'); f = b.dataset.f; appliquer(); }));
    appliquer();
  }

  // Onglets (accueil)
  $$('[data-tabs]').forEach(box => {
    const tabs = $$('[role="tab"]', box), panels = $$('[role="tabpanel"]', box);
    tabs.forEach((t, i) => t.addEventListener('click', () => {
      tabs.forEach((x, j) => { x.setAttribute('aria-selected', i === j); panels[j].hidden = i !== j; });
    }));
  });

  // Filtre des points de vente
  const pq = $('#pdv-q');
  if (pq) pq.addEventListener('input', () => { const t = pq.value.toLowerCase(); $$('#pdv tbody tr').forEach(r => { r.hidden = !r.textContent.toLowerCase().includes(t); }); });

  // Vérification d'un manuel (simulée)
  const v = $('#verify');
  if (v) v.addEventListener('submit', e => {
    e.preventDefault(); const code = $('#code').value.trim().toUpperCase(); const out = $('#verify-out');
    if (!code) { out.textContent = 'Saisissez le code imprimé au dos du manuel.'; out.className = 'verify-out'; return; }
    const ok = /^CNC-6E-\d{6}$/.test(code);
    out.textContent = ok ? 'Code reconnu : ce manuel est un original des Éditions NTSAME.' : 'Code inconnu : ce manuel n\'a pas été imprimé par les Éditions NTSAME. Signalez-le au +241 077 752 146.';
    out.className = 'verify-out ' + (ok ? 'ok' : 'ko');
  });

  // Formulaire de contact (démonstration)
  const cf = $('#contact-form');
  if (cf) cf.addEventListener('submit', e => { e.preventDefault(); $('.form-out', cf).textContent = 'Message prêt à être envoyé (démonstration : l\'envoi sera branché sur la messagerie de la maison).'; cf.reset(); });
})();
