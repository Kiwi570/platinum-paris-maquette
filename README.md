# Platinum Paris · maquette v1

Maquette de démonstration du nouveau site de Platinum Paris (chauffeur privé, conciergerie et coordination de sécurité, Boulogne-Billancourt), en français et en anglais.
Adresse prévue : https://platinum-paris-maquette.vercel.app

## Pages

- Accueil : l'Une, les six métiers, « L'horloge de bord » (on fait tourner l'aiguille : chaque heure est un mois, et les grands rendez-vous du mois s'allument), la flotte, les engagements, les zones, les distinctions, le grand appel.
- Chauffeur et aéroports : formules, Fast Track et accueil, roadshows et longue distance (carte), chauffeurs rodés aux délégations.
- Flotte : les 14 modèles et le sélecteur « Combien êtes-vous ? ».
- Événements et références : coordination, vingt grands rendez-vous, 35 références, questions fréquentes.
- Devis et contact : formulaire en trois étapes (simulé), récapitulatif, coordonnées.
- 404.

Pages du site actuel non reprises dans cette version (possibles en v2) : City tours, Conciergerie, Sécurité privée, Distinctions et presse, Blog, pages par ville (Paris, Côte d'Azur, Alpes, Londres, Milan, Dubaï, New York…) et par véhicule. Leurs liens mènent au devis avec le service déjà choisi.

## À fournir par le client (à compléter)

- Mentions légales : raison sociale, forme, capital, SIRET, RCS, TVA intracommunautaire, directeur de la publication.
- Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse vérifiée le 11 décembre 2026 dans la politique de confidentialité de Vercel).
- Politique de confidentialité (formulaire de devis, WhatsApp, e-mail).
- Conditions générales de vente (lien du pied de page).
- Assurances et références d'agrément des partenaires de sécurité (CNAPS), si le client veut les afficher.
- Crédits des illustrations générées (liste ci-dessous) : la mention « Illustration générée » reste sur le site final.

## Retiré ou à préciser faute d'information

- Flotte : les chiffres « 3x, 6x, 59x » du site actuel sont présentés comme des places passagers (confirmé par l'utilisateur) ; aucune capacité de bagages ni aucun prix n'est affiché.
- Tarifs : aucun prix sur le site actuel ; la maquette annonce un devis en moins de 2 heures.
- Ancienneté : « plus de dix ans » (accueil) et « depuis 2020 à Paris » (texte d'une image) se contredisent sur le site actuel : la maquette garde « plus de dix ans », à confirmer.
- Horloge de l'accueil : mois habituels des événements ; les dates changent à chaque édition. Aucun partenariat officiel avec ces événements n'est revendiqué.
- Références : reprises du site actuel (35). « Coupe du monde féminine 2019 » : la discipline est à confirmer (le site actuel parle de rugby).
- Photos d'équipe : aucune sur le site actuel.
- Le badge Corporate LiveWire Innovation 2026 n'est pas repris (nom illisible sur le site actuel).

## Images

- Vraies photos du site actuel : chauffeur au parapluie, chauffeur et Classe S, agent à la tablette, Maybach et cortège, berlines place Vendôme, berline et jet, photos de la flotte (studio), Versailles, sécurité, événements.
- Illustrations générées (Grok), marquées « Illustration générée » : ouverture de l'accueil (portière), grand appel (banquette de nuit), conciergerie (plateau), flotte (carrosserie), groupes (convoi), événements (tapis), devis (gants), 404 (gant oublié). Aucune image générée ne montre un lieu réel nommé.
- Logo : vectorisé à partir du logo du site actuel (assets/images/logo.svg et logo-clair.svg). Le fichier source du logo serait préférable.

## Mise en ligne définitive : à retirer

- `noindex` (balise robots dans `source/gabarits/commun.mjs`, en-tête X-Robots-Tag dans `vercel.json`).
- Formulaire de devis simulé (à brancher sur un vrai service d'envoi).
- Mentions « à compléter » du pied de page.

À garder : la mention « Illustration générée » sur les images créées par IA.

## Travailler sur la maquette

- Textes : `donnees/textes/fr.json` et `en.json` ; données : `donnees/*.json` ; pages : `source/pages/*.mjs`.
- Régénérer les pages : `node outils/generer.mjs` (ne jamais modifier les .html à la main).
- Audit : `node _audit/audit.mjs` (rapport dans `_audit/rapport/rapport.md`).
