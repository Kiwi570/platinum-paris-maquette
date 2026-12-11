/* Flotte · ouverture « chiffre en très grand » (1 → 59) puis bandeau de matière laquée ; sélecteur de passagers. */
import { html } from '../../outils/gabarit.mjs';
import { places, contactRapide } from '../gabarits/dessins.mjs';

export const page = { cle: 'flotte', fichier: 'flotte', imagePartage: 'grok/flotte-laque-1280.webp' };

const FAMILLES = ['tous', 'berline', 'suv', 'van', 'electrique', 'groupe', 'moto'];

export default (c) => {
  const v = c.donnees.flotte;
  const carte = (x) => html`<li class="carte-vehicule" data-places="${x.places}" data-famille="${x.famille}${['eqv'].includes(x.id) ? ' van' : ''}">
    ${c.media({ nom: 'vehicule-' + x.id, alt: x.nom, classe: 'vehicule-media', sizes: '(max-width: 760px) 92vw, (max-width: 1100px) 45vw, 30vw' })}
    <div class="carte-vehicule-texte">
      <p class="carte-vehicule-cat">${x.categorie}</p>
      <h3>${x.nom}</h3>
      <p class="carte-vehicule-places"><strong>${x.places}</strong> ${x.places > 1 ? c.s('commun.passagers') : c.s('commun.passager')}</p>
      ${places(x.places, `${x.places} ${c.s('commun.passagers')}`)}
      ${c.lien('devis', { classe: 'lien-fleche', params: { service: 'chauffeur', vehicule: x.id }, texte: c.t('flotte.choix.demander'), attrs: `aria-label="${c.s('flotte.choix.demander')} : ${x.nom}"` })}
    </div>
  </li>`;
  return html`
<section class="tete-chiffre" id="debut">
  <div class="conteneur tete-chiffre-grille">
    <p class="chiffre-geant" aria-hidden="true" data-anime><span>1</span><span class="fleche">→</span><span>59</span></p>
    <div class="tete-chiffre-texte">
      <h1 data-anime="lignes">${c.t('flotte.tete.titre')}</h1>
      <p class="masque-ecran-bas" data-anime>${c.t('flotte.tete.texte')}</p>
      <p class="tete-actions" data-anime><a class="bouton" href="#choisir" data-action-principale data-sans-transition>${c.t('flotte.tete.choisir')}</a> ${c.lien('devis', { classe: 'bouton bouton--contour', params: { service: 'chauffeur' }, texte: c.t('commun.actionEntete') })}</p>
      <p class="une-info" data-info-cle data-anime><span class="pastille"></span>${c.t('flotte.tete.info')}</p>
    </div>
  </div>
  ${c.media({ nom: 'grok/flotte-laque', alt: c.s('flotte.tete.alt'), priorite: true, classe: 'tete-chiffre-bandeau', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="14" data-iris-centre' })}
</section>

<section class="choix conteneur" id="choisir">
  <header class="choix-tete">
    <div>
      <h2 data-anime="lignes">${c.t('flotte.choix.titre')}</h2>
      <p data-anime>${c.t('flotte.choix.texte')}</p>
    </div>
    <div class="compteur-passagers">
      <label for="passagers" class="visuellement-cache">${c.t('flotte.choix.curseur')}</label>
      <output class="compteur-valeur" for="passagers" data-valeur data-effet="selecteur-passagers">4</output>
      <input type="range" id="passagers" min="1" max="59" value="4" data-passagers aria-describedby="choix-resultat">
      <p class="choix-resultat" id="choix-resultat" aria-live="polite"><span data-nb-ok>10</span> <span data-nb-libelle data-un="${c.s('flotte.choix.convient')}" data-plusieurs="${c.s('flotte.choix.conviennent')}">${c.t('flotte.choix.conviennent')}</span></p>
    </div>
  </header>
  <div class="filtres" role="group" aria-label="${c.s('flotte.choix.filtres')}">
    ${FAMILLES.map((f, i) => html`<button type="button" class="filtre" data-filtre="${f}" aria-pressed="${i === 0 ? 'true' : 'false'}">${c.t('flotte.choix.' + f)}</button>`)}
  </div>
  <ul class="grille-vehicules">${v.map(carte)}</ul>
  <p class="choix-note">${c.t('flotte.choix.note')}</p>
</section>

<section class="groupes fond-graphite" id="groupes">
  ${c.media({ nom: 'grok/evenements-convoi', alt: c.s('flotte.groupes.alt'), classe: 'groupes-media', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="10"' })}
  <div class="conteneur groupes-texte">
    <h2 data-anime="lignes">${c.t('flotte.groupes.titre')}</h2>
    <p data-anime>${c.t('flotte.groupes.texte')}</p>
    <p data-anime>${c.lien('evenements', { classe: 'lien-fleche', texte: c.t('flotte.groupes.lien') })}</p>
  </div>
</section>

<section class="fin-carte conteneur" id="fin">
  <div class="fin-carte-boite">
    <svg class="fin-carte-dessin" viewBox="0 0 120 60" aria-hidden="true" data-visuel><path d="M4 50 Q30 6 60 30 T116 12"/><circle cx="4" cy="50" r="3.5"/><circle cx="116" cy="12" r="3.5"/></svg>
    <h2 data-anime="lignes">${c.t('flotte.fin.titre')}</h2>
    <p data-anime>${c.t('flotte.fin.texte')}</p>
    <p data-anime>${c.lien('devis', { classe: 'bouton', params: { service: 'chauffeur' }, texte: c.t('flotte.fin.action') })} <span class="fin-contact">${contactRapide(c)}</span></p>
  </div>
</section>
`;
};
