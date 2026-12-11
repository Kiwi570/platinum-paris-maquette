# Rapport d’audit

Projet : `platinum-paris-maquette` · 11/12/2026 17:39:58 · 21 min · 11 page(s) · audit standard

## Résumé

- Statut : **20 échec(s)**
- Passe : `20261211-171921-standard` · version ?v=1
- Échecs : **20**
- À regarder : **36**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (10), intro vers l’objet (1), moment de l’accueil (1), mesures (121), balayage (10), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (11), liens et boutons (11), liens profonds (4), liens vers la page en cours (10), changements de hauteur (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (10), souris immobile (1), vitesse (10), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261211-164833-rapide-cible | rapide | /,/chauffeur,/flotte,/evenements,/devis,/404,/en,/en/chauffeur,/en/flotte,/en/evenements,/en/devis | toutes | 94 | 34 | 1 | échecs |
| **20261211-171921-standard** (celle-ci) | standard | toutes | toutes | 20 | 36 | 1 | échecs |

## Échecs

### zone tactile sous 44 px (17)

- **zone tactile sous 44 px** — `/` — nav > ul > li:nth-of-type(2) > a « Flotte » — 41 × 44 px _(768×1024 normal, 844×390 normal)_
- **zone tactile sous 44 px** — `/` — nav > ul > li:nth-of-type(4) > a « Devis » — 40 × 44 px _(768×1024 normal, 844×390 normal)_
- **zone tactile sous 44 px** — `/404` — nav > ul > li:nth-of-type(2) > a « Flotte » — 41 × 44 px _(844×390 normal, 768×1024 normal)_
- **zone tactile sous 44 px** — `/404` — nav > ul > li:nth-of-type(4) > a « Devis » — 40 × 44 px _(844×390 normal, 768×1024 normal)_
- **zone tactile sous 44 px** — `/chauffeur` — nav > ul > li:nth-of-type(2) > a « Flotte » — 41 × 44 px _(768×1024 normal, 844×390 normal)_
- **zone tactile sous 44 px** — `/chauffeur` — nav > ul > li:nth-of-type(4) > a « Devis » — 40 × 44 px _(768×1024 normal, 844×390 normal)_
- **zone tactile sous 44 px** — `/devis` — nav > ul > li:nth-of-type(2) > a « Flotte » — 41 × 44 px _(768×1024 normal, 844×390 normal)_
- **zone tactile sous 44 px** — `/devis` — nav > ul > li:nth-of-type(4) > a « Devis » — 40 × 44 px _(768×1024 normal, 844×390 normal)_
- **zone tactile sous 44 px** — `/en` — nav > ul > li:nth-of-type(2) > a « Fleet » — 36 × 44 px _(768×1024 normal, 844×390 normal)_
- **zone tactile sous 44 px** — `/en/chauffeur` — nav > ul > li:nth-of-type(2) > a « Fleet » — 36 × 44 px _(844×390 normal, 768×1024 normal)_
- **zone tactile sous 44 px** — `/en/devis` — nav > ul > li:nth-of-type(2) > a « Fleet » — 36 × 44 px _(844×390 normal, 768×1024 normal)_
- **zone tactile sous 44 px** — `/en/evenements` — nav > ul > li:nth-of-type(2) > a « Fleet » — 36 × 44 px _(768×1024 normal, 844×390 normal)_
- **zone tactile sous 44 px** — `/en/flotte` — nav > ul > li:nth-of-type(2) > a « Fleet » — 36 × 44 px _(768×1024 normal, 844×390 normal)_
- **zone tactile sous 44 px** — `/evenements` — nav > ul > li:nth-of-type(2) > a « Flotte » — 41 × 44 px _(768×1024 normal, 844×390 normal)_
- **zone tactile sous 44 px** — `/evenements` — nav > ul > li:nth-of-type(4) > a « Devis » — 40 × 44 px _(768×1024 normal, 844×390 normal)_
- **zone tactile sous 44 px** — `/flotte` — nav > ul > li:nth-of-type(2) > a « Flotte » — 41 × 44 px _(844×390 normal, 768×1024 normal)_
- **zone tactile sous 44 px** — `/flotte` — nav > ul > li:nth-of-type(4) > a « Devis » — 40 × 44 px _(844×390 normal, 768×1024 normal)_

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/chauffeur` — section#debut > p.tete-bandeau « CDG · Orly · Le Bourget · 7 gares » _(1366×768 sansJs)_
- **premier écran : information clé hors de l’écran** — `/en/chauffeur` — section#debut > p.tete-bandeau « CDG · Orly · Le Bourget · 7 stations » _(1366×768 sansJs)_

### stabilité au chargement (CLS) (1)

- **stabilité au chargement (CLS)** — `/evenements` — div.conteneur.tete-plein-texte ; div.conteneur.tete-plein-texte — 0.055 (0 visé, 0,05 au plus) _(390×844 premier chargement)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `devis.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `en/devis.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (6)

- **section sans visuel** — `/` — section#engagements « Ce que nous promettons. Disponibles 24/7 Pour rece » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 1920×1080 normal, 1366×768 normal, +5)_
- **section sans visuel** — `/` — section#distinctions « Récompensés en 2025 et en 2026. 2026 Meilleur serv » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 1920×1080 normal, 1366×768 normal, +5)_
- **section sans visuel** — `/devis` — section#formulaire « Votre demande, en trois étapes. Trois étapes : vot » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/en` — section#engagements « What we promise. Available 24/7 To receive your qu » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +5)_
- **section sans visuel** — `/en` — section#distinctions « Awarded in 2025 and 2026. 2026 Best Luxury Private » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +5)_
- **section sans visuel** — `/en/devis` — section#formulaire « Your request, in three steps. Three steps: your re » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_

### texte de contenu sous 13 px (ordinateur) (17)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > div.une-photo:nth-of-type(2) > figure.media.une-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.metiers-liste.fx-fini > li.metier:nth-of-type(4) > figure.media.metier-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#appel > figure.media.appel-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.metiers-liste > li.metier:nth-of-type(4) > figure.media.metier-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.introuvable-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/devis` — section#debut > div.conteneur.tete-numero-grille > figure.media.tete-numero-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/en` — section#debut > div.une-photo:nth-of-type(2) > figure.media.une-media > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/en` — ul.metiers-liste.fx-fini > li.metier:nth-of-type(4) > figure.media.metier-media > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/en` — section#appel > figure.media.appel-media > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/en` — ul.metiers-liste > li.metier:nth-of-type(4) > figure.media.metier-media > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/en/devis` — section#debut > div.conteneur.tete-numero-grille > figure.media.tete-numero-media > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/en/evenements` — section#debut > figure.media.tete-plein-media > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/en/flotte` — section#debut > figure.media.tete-chiffre-bandeau > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/en/flotte` — section#groupes > figure.media.groupes-media > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/evenements` — section#debut > figure.media.tete-plein-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/flotte` — section#debut > figure.media.tete-chiffre-bandeau > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/flotte` — section#groupes > figure.media.groupes-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### premier écran : information clé hors de l’écran (6)

- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.introuvable-texte.conteneur > p.une-info:nth-of-type(4) « Joignables 24 h/24, 7 j/7 » _(320×568 normal, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/chauffeur` — section#debut > p.tete-bandeau « CDG · Orly · Le Bourget · 7 gares » _(844×390 normal, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/devis` — section#debut > div.conteneur.tete-numero-grille > div > p.une-info:nth-of-type(5) « 24 h/24 · réponse sous 2 heures » _(320×568 normal, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/en/chauffeur` — section#debut > p.tete-bandeau « CDG · Orly · Le Bourget · 7 stations » _(320×568 normal, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/en/evenements` — section#debut > div.conteneur.tete-plein-texte > p.une-info:nth-of-type(3) « One contact for every vehicle » _(320×568 normal)_
- **premier écran : information clé hors de l’écran** — `/evenements` — section#debut > div.conteneur.tete-plein-texte > p.une-info:nth-of-type(3) « Un seul interlocuteur pour tous les véhicules » _(320×568 normal)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/` — à 82 ms (différence 21 %) (films/retour-arrière-390.png) _(390×844 retour arrière)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/chauffeur` — à 75 ms (différence 21 %) (films/retour-avant-390.png) _(390×844 retour avant)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/chauffeur` — écran différent à la même position après rechargement (5.8 %), voir comparaisons/rechargement-chauffeur-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/evenements` — écran différent à la même position après rechargement (6.7 %), voir comparaisons/rechargement-evenements-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/` — ul.flotte-rangee — flotte-glisse : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(390×844 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 6 étape(s) notée(s), 42 min de travail pour 80 min de budget, 0 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /chauffeur, /devis, /evenements, /flotte.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2860 ms depuis le premier octet
- Ouverture /chauffeur (1366×768) : 2421 ms depuis le premier octet
- Ouverture /devis (1366×768) : 2429 ms depuis le premier octet
- Ouverture /evenements (1366×768) : 2446 ms depuis le premier octet
- Ouverture /flotte (1366×768) : 2457 ms depuis le premier octet
- Ouverture / (390×844) : 2857 ms depuis le premier octet
- Ouverture /chauffeur (390×844) : 2522 ms depuis le premier octet
- Ouverture /devis (390×844) : 2446 ms depuis le premier octet
- film de l'ouverture /devis 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /evenements (390×844) : 2492 ms depuis le premier octet
- Ouverture /flotte (390×844) : 2457 ms depuis le premier octet
- bords de l’écran / 1920×1080 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 457 images d’intro, 13 de voile et 130 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /chauffeur : aucune section épinglée ou plein écran.
- Tient dans l'écran /devis : aucune section épinglée ou plein écran.
- Tient dans l'écran /en : aucune section épinglée ou plein écran.
- Tient dans l'écran /en/chauffeur : aucune section épinglée ou plein écran.
- Tient dans l'écran /en/devis : aucune section épinglée ou plein écran.
- Tient dans l'écran /en/evenements : aucune section épinglée ou plein écran.
- Tient dans l'écran /en/flotte : aucune section épinglée ou plein écran.
- Tient dans l'écran /evenements : aucune section épinglée ou plein écran.
- Tient dans l'écran /flotte : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 2 % d'images lentes sur 325, tâche la plus longue 114 ms
- Fluidité /chauffeur 1366×768 (molette) : 0 % d'images lentes sur 291, tâche la plus longue 0 ms
- Fluidité /devis 1366×768 (molette) : 0 % d'images lentes sur 179, tâche la plus longue 0 ms
- Fluidité /evenements 1366×768 (molette) : 0 % d'images lentes sur 239, tâche la plus longue 0 ms
- Fluidité /flotte 1366×768 (molette) : 0 % d'images lentes sur 288, tâche la plus longue 52 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1389, tâche la plus longue 0 ms
- Fluidité /chauffeur 390×844 (doigt) : 0 % d'images lentes sur 1349, tâche la plus longue 0 ms
- Fluidité /devis 390×844 (doigt) : 0 % d'images lentes sur 1348, tâche la plus longue 0 ms
- Fluidité /evenements 390×844 (doigt) : 0 % d'images lentes sur 1349, tâche la plus longue 0 ms
- Fluidité /flotte 390×844 (doigt) : 0 % d'images lentes sur 1344, tâche la plus longue 0 ms
- mouvement / 1366×768 : 8 section(s) sur 8 bougent au défilement
- mouvement /chauffeur 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement /devis 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /evenements 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /flotte 1366×768 : 4 section(s) sur 4 bougent au défilement
- mouvement / 390×844 : 8 section(s) sur 8 bougent au défilement
- mouvement /chauffeur 390×844 : 6 section(s) sur 6 bougent au défilement
- mouvement /devis 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /evenements 390×844 : 5 section(s) sur 5 bougent au défilement
- mouvement /flotte 390×844 : 4 section(s) sur 4 bougent au défilement
- Vitesse / : 0.62 s de calcul au chargement (téléphone ralenti).
- Vitesse /chauffeur : 0.30 s de calcul au chargement (téléphone ralenti).
- Vitesse /devis : 0.30 s de calcul au chargement (téléphone ralenti).
- Vitesse /en : 0.46 s de calcul au chargement (téléphone ralenti).
- Vitesse /en/chauffeur : 0.57 s de calcul au chargement (téléphone ralenti).
- Vitesse /en/devis : 0.21 s de calcul au chargement (téléphone ralenti).
- Vitesse /en/evenements : 0.55 s de calcul au chargement (téléphone ralenti).
- Vitesse /en/flotte : 0.39 s de calcul au chargement (téléphone ralenti).
- Vitesse /evenements : 0.47 s de calcul au chargement (téléphone ralenti).
- Vitesse /flotte : 0.41 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/404,/chauffeur,/devis,/en,/en/chauffeur,/en/devis,/en/evenements,/en/flotte,/evenements,/flotte --seulement=fichiers,mesures,films
```
