# Les Éditions NTSAME — maquettes de refonte

Trois propositions de site pour les Éditions NTSAME, construites à partir du contenu du site actuel (leseditionsntsame.ga).

| Branche | Proposition | Adresse publiée |
| --- | --- | --- |
| `piste-a` | A · Le coin de page (réf. Gallimard) | `/a/` |
| `piste-b` | B · L'étagère, fond blanc (réf. BÖÖK) | `/b/` |
| `piste-c` | C · La collection (Zulma, Cassava Republic) | `/c/` |

`main` contient tout ce qui est commun : les données (`data/`), le générateur (`build.js`), le style de base (`themes/base.css`), les scripts (`assets/app.js`), le logo, la page d'accueil des propositions (`landing/`) et la publication (`.github/workflows/`).
Chaque branche `piste-*` ajoute son thème (`themes/<lettre>/theme.js` et `style.css`).

## Travailler en local (VS Code)

```bash
git switch piste-a           # ou piste-b, piste-c
node build.js a dist/a       # génère les 172 pages de la piste
npx serve dist               # puis ouvrir http://localhost:3000/a/
```

- Contenu : `data/livres.json` (une ligne par livre : rayon, titre, auteur, ISBN, prix, couverture, résumé) et `data/site.json` (pages, contacts, points de vente…).
- Mise en page d'une piste : `themes/<lettre>/theme.js` (en-tête, pied, accueil) et `themes/<lettre>/style.css`.
- Pages communes (catalogue, fiche livre, éducation…) : `build.js`.

Une modification du contenu se fait sur `main`, puis `git merge main` dans chaque branche de piste.

## Publication

Chaque envoi sur `main` ou sur une branche `piste-*` reconstruit les trois pistes et les publie sur GitHub Pages.
Réglage à faire une fois : Settings › Pages › Source : **GitHub Actions**.

Les couvertures et photos sont chargées depuis le site actuel. Le panier, le paiement mobile et la vérification des manuels sont des démonstrations.
