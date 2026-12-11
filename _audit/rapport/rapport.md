# Rapport d’audit

Projet : `platinum-paris-maquette` · 11/12/2026 19:03:44 · 38 min · 11 page(s) · audit complet

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261211-182608-complet` · version ?v=1
- Échecs : **0**
- À regarder : **36**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (10), intro vers l’objet (1), moment de l’accueil (1), mesures (429), balayage (10), films d’ouverture (20), films de transition (20), bords de l’écran (11), intro accélérable et passable (7), menu (1), clavier (11), liens et boutons (11), liens profonds (4), liens vers la page en cours (10), changements de hauteur (10), fluidité (20), défilement selon l’appareil (5), mouvement (20), effets du plan (10), souris immobile (2), vitesse (10), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261211-164833-rapide-cible | rapide | /,/chauffeur,/flotte,/evenements,/devis,/404,/en,/en/chauffeur,/en/flotte,/en/evenements,/en/devis | toutes | 94 | 34 | 1 | échecs |
| 20261211-171921-standard | standard | toutes | toutes | 20 | 36 | 1 | échecs |
| 20261211-174952-complet-partiel | complet | toutes | fichiers, mesures, ecran | 2 | 28 | 0 | échecs |
| 20261211-180955-complet-cible-partiel | complet | /evenements,/en/evenements | fichiers, mesures, films | 0 | 8 | 0 | complet |
| **20261211-182608-complet** (celle-ci) | complet | toutes | toutes | 0 | 36 | 1 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `devis.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `en/devis.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### numéro de version (1)

- **numéro de version** — ?v=1 est celui de la dernière livraison : à changer avant de livrer

### section sans visuel (6)

- **section sans visuel** — `/` — section#engagements « Ce que nous promettons. Disponibles 24/7 Pour rece » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 844×390 normal, 320×568 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/` — section#distinctions « Récompensés en 2025 et en 2026. 2026 Meilleur serv » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 844×390 normal, 320×568 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/devis` — section#formulaire « Votre demande, en trois étapes. Trois étapes : vot » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/en` — section#engagements « What we promise. Available 24/7 To receive your qu » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/en` — section#distinctions « Awarded in 2025 and 2026. 2026 Best Luxury Private » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/en/devis` — section#formulaire « Your request, in three steps. Three steps: your re » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

### texte de contenu sous 13 px (ordinateur) (17)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > div.une-photo:nth-of-type(2) > figure.media.une-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.metiers-liste.fx-fini > li.metier:nth-of-type(4) > figure.media.metier-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +8)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#appel > figure.media.appel-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.metiers-liste > li.metier:nth-of-type(4) > figure.media.metier-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 sansJs, 1280×720 sansJs, 1366×768 sansJs, 1440×900 sansJs, 1728×1000 sansJs, 1920×1080 sansJs, +1)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.introuvable-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/devis` — section#debut > div.conteneur.tete-numero-grille > figure.media.tete-numero-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1920×1080 normal, 1728×1000 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/en` — section#debut > div.une-photo:nth-of-type(2) > figure.media.une-media > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/en` — ul.metiers-liste.fx-fini > li.metier:nth-of-type(4) > figure.media.metier-media > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +8)_
- **texte de contenu sous 13 px (ordinateur)** — `/en` — section#appel > figure.media.appel-media > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/en` — ul.metiers-liste > li.metier:nth-of-type(4) > figure.media.metier-media > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 sansJs, 1280×720 sansJs, 1366×768 sansJs, 1440×900 sansJs, 1728×1000 sansJs, 1920×1080 sansJs, +1)_
- **texte de contenu sous 13 px (ordinateur)** — `/en/devis` — section#debut > div.conteneur.tete-numero-grille > figure.media.tete-numero-media > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/en/evenements` — section#debut > figure.media.tete-plein-media > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/en/flotte` — section#debut > figure.media.tete-chiffre-bandeau > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/en/flotte` — section#groupes > figure.media.groupes-media > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/evenements` — section#debut > figure.media.tete-plein-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/flotte` — section#debut > figure.media.tete-chiffre-bandeau > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/flotte` — section#groupes > figure.media.groupes-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_

### premier écran : information clé hors de l’écran (3)

- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.introuvable-texte.conteneur > p.une-info:nth-of-type(4) « Joignables 24 h/24, 7 j/7 » _(320×568 normal, 320×568 sansJs, 320×568 sansWebgl)_
- **premier écran : information clé hors de l’écran** — `/devis` — section#debut > div.conteneur.tete-numero-grille > div > p.une-info:nth-of-type(5) « 24 h/24 · réponse sous 2 heures » _(320×568 normal, 320×568 sansJs, 320×568 sansWebgl)_
- **premier écran : information clé hors de l’écran** — `/en/chauffeur` — section#debut > div.tete-scindee-texte > p.tete-bandeau:nth-of-type(4) « CDG · Orly · Le Bourget · 7 stations » _(320×568 normal, 320×568 sansJs, 320×568 sansWebgl)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/` — à 81 ms (différence 21 %) (films/retour-arrière-390.png) _(390×844 retour arrière)_

### rechargement au milieu de la page (4)

- **rechargement au milieu de la page** — `/chauffeur` — écran différent à la même position après rechargement (5.8 %), voir comparaisons/rechargement-chauffeur-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/en/chauffeur` — écran différent à la même position après rechargement (5.9 %), voir comparaisons/rechargement-en-chauffeur-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/en/evenements` — écran différent à la même position après rechargement (6.7 %), voir comparaisons/rechargement-en-evenements-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/evenements` — écran différent à la même position après rechargement (6.7 %), voir comparaisons/rechargement-evenements-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (2)

- **effet qui ne bouge pas au défilement** — `/` — ul.flotte-rangee — flotte-glisse : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(390×844 normal)_
- **effet qui ne bouge pas au défilement** — `/en` — ul.flotte-rangee — flotte-glisse : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(390×844 normal)_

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
- Journal v1 : 8 étape(s) notée(s), 135 min de travail pour 125 min de budget, 0 min d’attente de l’utilisateur.
- Journal : « audit, regard neuf et corrections » 93 min pour 40 prévues.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2847 ms depuis le premier octet
- Ouverture /chauffeur (1366×768) : 2472 ms depuis le premier octet
- Ouverture /devis (1366×768) : 2465 ms depuis le premier octet
- Ouverture /en (1366×768) : 2807 ms depuis le premier octet
- Ouverture /en/chauffeur (1366×768) : 2480 ms depuis le premier octet
- film de l'ouverture /en/chauffeur 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /en/devis (1366×768) : 2435 ms depuis le premier octet
- Ouverture /en/evenements (1366×768) : 2526 ms depuis le premier octet
- Ouverture /en/flotte (1366×768) : 2480 ms depuis le premier octet
- Ouverture /evenements (1366×768) : 2427 ms depuis le premier octet
- Ouverture /flotte (1366×768) : 2556 ms depuis le premier octet
- Ouverture / (390×844) : 2836 ms depuis le premier octet
- Ouverture /chauffeur (390×844) : 2461 ms depuis le premier octet
- Ouverture /devis (390×844) : 2453 ms depuis le premier octet
- Ouverture /en (390×844) : 2847 ms depuis le premier octet
- Ouverture /en/chauffeur (390×844) : 2459 ms depuis le premier octet
- Ouverture /en/devis (390×844) : 2479 ms depuis le premier octet
- Ouverture /en/evenements (390×844) : 2467 ms depuis le premier octet
- Ouverture /en/flotte (390×844) : 2453 ms depuis le premier octet
- film de l'ouverture /en/flotte 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /evenements (390×844) : 2449 ms depuis le premier octet
- film de l'ouverture /evenements 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /flotte (390×844) : 2465 ms depuis le premier octet
- Bords de l’écran : 852 images d’intro, 16 de voile et 248 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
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
- Fluidité / 1366×768 (molette) : 1 % d'images lentes sur 321, tâche la plus longue 68 ms
- Fluidité /chauffeur 1366×768 (molette) : 0 % d'images lentes sur 281, tâche la plus longue 0 ms
- Fluidité /devis 1366×768 (molette) : 0 % d'images lentes sur 141, tâche la plus longue 0 ms
- Fluidité /en 1366×768 (molette) : 1 % d'images lentes sur 327, tâche la plus longue 67 ms
- Fluidité /en/chauffeur 1366×768 (molette) : 0 % d'images lentes sur 275, tâche la plus longue 0 ms
- Fluidité /en/devis 1366×768 (molette) : 0 % d'images lentes sur 178, tâche la plus longue 0 ms
- Fluidité /en/evenements 1366×768 (molette) : 0 % d'images lentes sur 237, tâche la plus longue 0 ms
- Fluidité /en/flotte 1366×768 (molette) : 0 % d'images lentes sur 278, tâche la plus longue 0 ms
- Fluidité /evenements 1366×768 (molette) : 0 % d'images lentes sur 232, tâche la plus longue 70 ms
- Fluidité /flotte 1366×768 (molette) : 0 % d'images lentes sur 276, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1363, tâche la plus longue 0 ms
- Fluidité /chauffeur 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /devis 390×844 (doigt) : 0 % d'images lentes sur 1351, tâche la plus longue 0 ms
- Fluidité /en 390×844 (doigt) : 0 % d'images lentes sur 1361, tâche la plus longue 0 ms
- Fluidité /en/chauffeur 390×844 (doigt) : 0 % d'images lentes sur 1352, tâche la plus longue 0 ms
- Fluidité /en/devis 390×844 (doigt) : 0 % d'images lentes sur 1352, tâche la plus longue 0 ms
- Fluidité /en/evenements 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- Fluidité /en/flotte 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- Fluidité /evenements 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /flotte 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- mouvement / 1366×768 : 8 section(s) sur 8 bougent au défilement
- mouvement /chauffeur 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement /devis 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /en 1366×768 : 8 section(s) sur 8 bougent au défilement
- mouvement /en/chauffeur 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement /en/devis 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /en/evenements 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /en/flotte 1366×768 : 4 section(s) sur 4 bougent au défilement
- mouvement /evenements 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /flotte 1366×768 : 4 section(s) sur 4 bougent au défilement
- mouvement / 390×844 : 8 section(s) sur 8 bougent au défilement
- mouvement /chauffeur 390×844 : 6 section(s) sur 6 bougent au défilement
- mouvement /devis 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /en 390×844 : 8 section(s) sur 8 bougent au défilement
- mouvement /en/chauffeur 390×844 : 6 section(s) sur 6 bougent au défilement
- mouvement /en/devis 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /en/evenements 390×844 : 5 section(s) sur 5 bougent au défilement
- mouvement /en/flotte 390×844 : 4 section(s) sur 4 bougent au défilement
- mouvement /evenements 390×844 : 5 section(s) sur 5 bougent au défilement
- mouvement /flotte 390×844 : 4 section(s) sur 4 bougent au défilement
- Vitesse / : 0.50 s de calcul au chargement (téléphone ralenti).
- Vitesse /chauffeur : 0.41 s de calcul au chargement (téléphone ralenti).
- Vitesse /devis : 0.32 s de calcul au chargement (téléphone ralenti).
- Vitesse /en : 0.56 s de calcul au chargement (téléphone ralenti).
- Vitesse /en/chauffeur : 0.38 s de calcul au chargement (téléphone ralenti).
- Vitesse /en/devis : 0.48 s de calcul au chargement (téléphone ralenti).
- Vitesse /en/evenements : 0.44 s de calcul au chargement (téléphone ralenti).
- Vitesse /en/flotte : 0.40 s de calcul au chargement (téléphone ralenti).
- Vitesse /evenements : 0.29 s de calcul au chargement (téléphone ralenti).
- Vitesse /flotte : 0.39 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
