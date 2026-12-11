# Rapport d’audit

Projet : `platinum-paris-maquette` · 11/12/2026 18:12:49 · 3 min · 2 page(s) · audit complet ciblé sur /evenements,/en/evenements (étapes : fichiers, mesures, films)

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261211-180955-complet-cible-partiel` · version ?v=1
- Échecs : **0**
- À regarder : **8**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (78), balayage (2), films d’ouverture (4), films de transition (4)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261211-164833-rapide-cible | rapide | /,/chauffeur,/flotte,/evenements,/devis,/404,/en,/en/chauffeur,/en/flotte,/en/evenements,/en/devis | toutes | 94 | 34 | 1 | échecs |
| 20261211-171921-standard | standard | toutes | toutes | 20 | 36 | 1 | échecs |
| 20261211-174952-complet-partiel | complet | toutes | fichiers, mesures, ecran | 2 | 28 | 0 | échecs |
| **20261211-180955-complet-cible-partiel** (celle-ci) | complet | /evenements,/en/evenements | fichiers, mesures, films | 0 | 8 | 0 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `devis.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `en/devis.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### texte de contenu sous 13 px (ordinateur) (2)

- **texte de contenu sous 13 px (ordinateur)** — `/en/evenements` — section#debut > figure.media.tete-plein-media > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/evenements` — section#debut > figure.media.tete-plein-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_

### retour arrière : changement brusque (2)

- **retour arrière : changement brusque** — `/en/evenements` — à 83 ms (différence 50 %) (films/retour-arrière-1366.png) _(1366×768 retour arrière)_
- **retour arrière : changement brusque** — `/en/evenements` — à 77 ms (différence 48 %) (films/retour-arrière-390.png) _(390×844 retour arrière)_

### retour avant : changement brusque (2)

- **retour avant : changement brusque** — `/en/chauffeur` — à 78 ms (différence 50 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_
- **retour avant : changement brusque** — `/en/chauffeur` — à 75 ms (différence 48 %) (films/retour-avant-390.png) _(390×844 retour avant)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 6 étape(s) notée(s), 42 min de travail pour 80 min de budget, 0 min d’attente de l’utilisateur.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture /en/evenements (1366×768) : 2400 ms depuis le premier octet
- Ouverture /evenements (1366×768) : 2421 ms depuis le premier octet
- Ouverture /en/evenements (390×844) : 2443 ms depuis le premier octet
- Ouverture /evenements (390×844) : 2489 ms depuis le premier octet

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
