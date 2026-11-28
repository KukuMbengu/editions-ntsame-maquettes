# Les Éditions NTSAME — maquettes de refonte

Trois propositions de site pour les Éditions NTSAME, en **React + Vite + TypeScript + Tailwind** (même stack que NGE), construites à partir du contenu du site actuel.

| Branche | Proposition | Adresse publiée |
| --- | --- | --- |
| `piste-a` | A · Le coin de page (réf. Gallimard) | `/a/` |
| `piste-b` | B · L'étagère, fond blanc (réf. BÖÖK) | `/b/` |
| `piste-c` | C · La collection (Zulma, Cassava Republic) | `/c/` |

## Organisation

- `src/data/` : contenu relevé sur le site actuel (`livres.json` : rayon, titre, auteur, ISBN, prix, couverture, résumé ; `site.json` : pages, contacts, points de vente…).
- `src/lib/` : modèle du catalogue et panier (localStorage).
- `src/components/ui.tsx` : composants communs (couverture, carte livre, bouton panier, en-tête de page…).
- `src/pages/pages.tsx` : pages communes (catalogue, rayon, fiche livre, éducation, auteurs, être édité, maison, où acheter, salon, actualités, contact, panier).
- `src/theme/` : **la seule partie propre à chaque piste** — `index.tsx` (en-tête, pied, accueil) et `theme.css` (couleurs, polices, signature visuelle).

`main` porte le code commun (et la piste A par défaut). Une modification commune se fait sur `main`, puis `git merge main` dans chaque branche `piste-*`.

## En local

```bash
git switch piste-b
npm install
npm run dev        # http://localhost:5173
```

## Publication

Un envoi sur `main` ou sur une branche `piste-*` reconstruit les trois propositions et les publie sur GitHub Pages
(Settings › Pages › Source : **GitHub Actions**).

Les couvertures et photos sont chargées depuis le site actuel ; à défaut, une couverture typographique s'affiche.
Le panier, le paiement mobile et la vérification des manuels sont des démonstrations.
