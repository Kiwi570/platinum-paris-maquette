/* Accueil · plan « magazine » : Une, sommaire des six métiers, le moment (l'horloge de bord), la flotte,
   les engagements, les zones, les distinctions, le grand appel. */
import { html } from '../../outils/gabarit.mjs';
import { places, carteZones } from '../gabarits/dessins.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'grok/une-portiere-1280.webp' };

const METIERS = [
  { k: 'fasttrack', img: 'accueil-tablette', lien: ['chauffeur', 'fast-track'] },
  { k: 'evenements', img: 'evenement-photographes', lien: ['evenements'] },
  { k: 'citytours', img: 'excursion-versailles', lien: ['devis', '', { service: 'city-tour' }] },
  { k: 'conciergerie', img: 'grok/conciergerie-plateau', lien: ['devis', '', { service: 'conciergerie' }] },
  { k: 'securite', img: 'securite-agent', lien: ['devis', '', { service: 'securite' }] },
];
const FLOTTE_UNE = ['classe-s', 'maybach', 'cullinan', 'classe-v', 'sprinter'];

export default (c) => {
  const rdv = c.donnees.rendezvous;
  const flotte = FLOTTE_UNE.map((id) => c.donnees.flotte.find((v) => v.id === id));
  const lienMetier = (m, contenu, classe) => c.lien(m.lien[0], { ancre: m.lien[1] || '', params: m.lien[2], classe, texte: contenu });
  return html`
<section class="une ecran" id="debut">
  <div class="une-texte">
    <p class="surtitre masque-ecran-tres-bas" data-anime="gsap">${c.t('accueil.une.surtitre')}</p>
    <h1 class="une-titre" data-anime="gsap"><span class="une-ligne">${c.t('accueil.une.titre1')}</span> <span class="une-ligne">${c.t('accueil.une.titre2')}</span> <span class="une-ligne">${c.t('accueil.une.titre3')}</span></h1>
    <p class="une-intro masque-ecran-bas" data-anime="gsap">${c.t('accueil.une.texte')}</p>
    <div class="une-actions" data-anime="gsap">
      ${c.lien('devis', { classe: 'bouton', texte: c.t('commun.actionEntete'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <a class="bouton bouton--contour" href="${c.site.contact.whatsappLien}" target="_blank" rel="noopener">${c.t('commun.whatsapp')}</a>
    </div>
    <p class="une-info" data-info-cle data-anime="gsap"><span class="pastille pastille--vivante" data-boucle-css></span>${c.t('accueil.une.info')}</p>
    <p class="une-prix masque-ecran-bas masque-telephone" data-anime="gsap">${c.t('accueil.une.prix')}</p>
  </div>
  <div class="une-photo" data-iris-centre>
    ${c.media({ nom: 'grok/une-portiere', alt: c.s('accueil.une.alt'), cadrage: '55% 50%', priorite: true, classe: 'une-media', sizes: '(max-width: 760px) 100vw, 46vw', attrs: 'data-fx="zoom" data-fx-force="8"' })}
    <span class="reflet" data-effet="reflet-chrome" aria-hidden="true"></span>
  </div>
</section>

<section class="metiers conteneur" id="metiers">
  <header class="tete-section">
    <h2 data-anime="lignes">${c.t('accueil.metiers.titre')}</h2>
    <p data-anime>${c.t('accueil.metiers.texte')}</p>
  </header>
  <div class="metiers-grille">
    <article class="metier-vedette">
      ${c.media({ nom: 'chauffeur-berline', alt: c.s('accueil.metiers.chauffeur.alt'), classe: 'metier-vedette-media', sizes: '(max-width: 760px) 100vw, 44vw', attrs: 'data-anime="rideau"' })}
      <h3>${c.lien('chauffeur', { texte: c.t('accueil.metiers.chauffeur.titre') })}</h3>
      <p>${c.t('accueil.metiers.chauffeur.texte')}</p>
    </article>
    <ul class="metiers-liste" data-anime="cascade">
      ${METIERS.map((m) => html`<li class="metier">
        <div class="metier-texte"><h3>${lienMetier(m, c.t(`accueil.metiers.${m.k}.titre`), 'metier-lien')}</h3><p>${c.t(`accueil.metiers.${m.k}.texte`)}</p></div>
        ${m.img ? c.media({ nom: m.img, alt: c.s(`accueil.metiers.${m.k}.alt`), classe: 'metier-media', sizes: '200px' }) : html`<div class="metier-media metier-dessin" data-visuel aria-hidden="true"><svg viewBox="0 0 120 80"><path d="M10 64 Q40 10 64 40 T112 20"/><circle cx="10" cy="64" r="4"/><circle cx="112" cy="20" r="4"/></svg></div>`}
      </li>`)}
    </ul>
  </div>
</section>

<section class="horloge fond-graphite" id="rendez-vous" data-moment data-effet="horloge-de-bord" aria-labelledby="horloge-titre">
  <div class="horloge-grille conteneur">
    <div class="horloge-cadran" data-cadran>
      <svg class="cadran" viewBox="0 0 400 400" aria-hidden="true">
        <circle class="cadran-fond" cx="200" cy="200" r="196"/>
        <circle class="cadran-anneau" cx="200" cy="200" r="182"/>
        <g class="cadran-graduations">${Array.from({ length: 60 }, (_, i) => html`<line x1="200" y1="${i % 5 ? 26 : 22}" x2="200" y2="${i % 5 ? 32 : 40}" transform="rotate(${i * 6} 200 200)"/>`)}</g>
        <g class="cadran-points">${rdv.map((r) => html`<g transform="rotate(${r.m * 30} 200 200)">${r.evenements.map((e, i) => html`<circle cx="200" cy="${70 + i * 11}" r="3.2" data-mois="${r.m}"/>`)}</g>`)}</g>
        <line class="aiguille-sec" x1="200" y1="228" x2="200" y2="40" data-seconde/>
        <g class="aiguille" data-aiguille><path d="M196 214 L200 52 L204 214 Z"/><circle cx="200" cy="60" r="7"/></g>
        <circle class="cadran-axe" cx="200" cy="200" r="9"/>
      </svg>
      <div class="cadran-mois" role="group" aria-label="${c.s('accueil.horloge.groupe')}">
        ${rdv.map((r) => html`<button type="button" class="cadran-mois-bouton" style="--a:${r.m * 30}deg" data-choisir-mois="${r.m}" aria-pressed="false" aria-label="${r.nom}">${r.court}</button>`)}
      </div>
      <button type="button" class="cadran-poignee" data-poignee role="slider" aria-label="${c.s('accueil.horloge.poignee')}" aria-valuemin="1" aria-valuemax="12" aria-valuenow="12" aria-valuetext="${rdv[11].nom}"><span></span></button>
      <p class="cadran-heure" data-heure-paris aria-hidden="true" data-audit-ignorer>${c.t('accueil.horloge.paris')}</p>
    </div>
    <div class="horloge-panneau">
      <h2 id="horloge-titre" data-anime="lignes">${c.t('accueil.horloge.titre')}</h2>
      <p class="horloge-consigne masque-ecran-bas" data-anime>${c.t('accueil.horloge.consigne')}</p>
      <div class="horloge-mois" data-panneau-mois aria-live="polite">
        ${rdv.map((r) => html`<article class="mois" data-mois-panneau="${r.m}"${r.m === 12 ? '' : ' hidden'}>
          <p class="mois-nom">${r.nom}</p>
          ${r.evenements.length ? html`<ul class="mois-liste">${r.evenements.map((e) => html`<li><span>${e.nom}</span><small>${e.genre}</small></li>`)}</ul>` : html`<p class="mois-vide">${c.t('accueil.horloge.vide')}</p>`}
          ${r.souvenir ? html`<p class="mois-souvenir"><small>${c.t('accueil.horloge.souvenir')}</small> ${r.souvenir}</p>` : ''}
          ${r.evenements.length ? c.lien('devis', { classe: 'bouton bouton--clair', params: { service: 'evenement', evenement: r.evenements[0].nom }, texte: `${c.s('accueil.horloge.action')} : ${r.evenements[0].nom}` }) : c.lien('devis', { classe: 'bouton bouton--clair', texte: c.t('accueil.horloge.actionVide') })}
        </article>`)}
      </div>
      <div class="horloge-nav">
        <button type="button" class="bouton-rond" data-mois-pas="-1" aria-label="${c.s('accueil.horloge.precedent')}">‹</button>
        <button type="button" class="bouton-rond" data-mois-pas="1" aria-label="${c.s('accueil.horloge.suivant')}">›</button>
        <p class="horloge-note">${c.t('accueil.horloge.note')}</p>
      </div>
    </div>
  </div>
</section>

<section class="flotte-une" id="flotte">
  <div class="conteneur flotte-une-tete">
    <h2 data-anime="lignes">${c.t('accueil.flotte.titre')}</h2>
    <p data-anime>${c.t('accueil.flotte.texte')}</p>
    <p data-anime>${c.lien('flotte', { classe: 'lien-fleche', texte: c.t('accueil.flotte.lien') })}</p>
  </div>
  <div class="flotte-piste" data-galerie role="region" tabindex="0" aria-label="${c.s('accueil.flotte.titre')}"><ul class="flotte-rangee" data-effet="flotte-glisse">
    ${flotte.map((v) => html`<li class="vehicule">
      ${c.media({ nom: 'vehicule-' + v.id, alt: v.nom, classe: 'vehicule-media', sizes: '(max-width: 760px) 72vw, 340px' })}
      <h3>${v.nom}</h3>
      <p>${v.categorie} · ${c.s('commun.jusqua')} ${v.places} ${v.places > 1 ? c.s('commun.passagers') : c.s('commun.passager')}</p>
      ${places(v.places, `${v.places} ${c.s('commun.passagers')}`)}
    </li>`)}
  </ul></div>
</section>

<section class="engagements fond-clair" id="engagements">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('accueil.engagements.titre')}</h2>
    <dl class="chiffres-grands" data-anime="cascade">
      <div><dt>${c.t('accueil.engagements.c1')}</dt><dd>24/7</dd></div>
      <div><dt>${c.t('accueil.engagements.c2')}</dt><dd><span data-compteur="2">2</span> <small>h</small></dd></div>
      <div><dt>${c.t('accueil.engagements.c3')}</dt><dd><span data-compteur="10">10</span> <small>${c.t('accueil.engagements.ans')}</small></dd></div>
      <div><dt>${c.t('accueil.engagements.c4')}</dt><dd><span data-compteur="14">14</span></dd></div>
    </dl>
    <div class="delai" data-visuel>
      <p class="delai-titre">${c.t('accueil.engagements.delai.titre')}</p>
      <div class="delai-ligne">
        <p class="delai-bout"><small>${c.t('accueil.engagements.delai.maintenant')}</small><strong data-delai-debut>—</strong></p>
        <div class="delai-piste" aria-hidden="true"><span class="delai-plein" data-effet="delai-devis"></span><span class="delai-voiture"></span></div>
        <p class="delai-bout delai-bout--fin"><small>${c.t('accueil.engagements.delai.avant')}</small><strong data-delai-fin>—</strong></p>
      </div>
      <p class="delai-note">${c.t('accueil.engagements.delai.note')}</p>
    </div>
    <ul class="engagements-liste" data-anime="cascade">
      <li><h3>${c.t('accueil.engagements.e1.titre')}</h3><p>${c.t('accueil.engagements.e1.texte')}</p></li>
      <li><h3>${c.t('accueil.engagements.e2.titre')}</h3><p>${c.t('accueil.engagements.e2.texte')}</p></li>
      <li><h3>${c.t('accueil.engagements.e3.titre')}</h3><p>${c.t('accueil.engagements.e3.texte')}</p></li>
    </ul>
  </div>
</section>

<section class="zones conteneur" id="zones">
  <div class="zones-carte" data-visuel>${carteZones(c)}</div>
  <div class="zones-texte">
    <h2 data-anime="lignes">${c.t('accueil.zones.titre')}</h2>
    <dl class="zones-liste" data-anime="cascade">
      <div><dt>${c.t('accueil.zones.paris.titre')}</dt><dd>${c.t('accueil.zones.paris.texte')}</dd></div>
      <div><dt>${c.t('accueil.zones.riviera.titre')}</dt><dd>${c.t('accueil.zones.riviera.texte')}</dd></div>
      <div><dt>${c.t('accueil.zones.alpes.titre')}</dt><dd>${c.t('accueil.zones.alpes.texte')}</dd></div>
      <div><dt>${c.t('accueil.zones.monde.titre')}</dt><dd>${c.t('accueil.zones.monde.texte')}</dd></div>
    </dl>
  </div>
</section>

<section class="distinctions conteneur" id="distinctions">
  <div class="distinctions-texte">
  <h2 data-anime="lignes">${c.t('accueil.distinctions.titre')}</h2>
  <ol class="distinctions-liste" data-anime="cascade">
    ${['d1', 'd2', 'd3', 'd4'].map((d) => html`<li><span class="d-annee">${c.t(`accueil.distinctions.${d}.annee`)}</span><span class="d-nom">${c.t(`accueil.distinctions.${d}.nom`)}</span><span class="d-par">${c.t(`accueil.distinctions.${d}.par`)}</span><span class="d-filet" data-effet="filet" aria-hidden="true"></span></li>`)}
  </ol>
  </div>
  ${c.media({ nom: 'trophee-2026', alt: c.s('accueil.distinctions.trophee'), classe: 'trophee-media', sizes: '(max-width: 760px) 80vw, 30vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
</section>

<section class="appel fond-graphite" id="appel">
  ${c.media({ nom: 'grok/appel-nuit', alt: c.s('accueil.appel.alt'), classe: 'appel-media', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="12"' })}
  <div class="appel-texte conteneur">
    <h2 data-anime="lignes">${c.t('accueil.appel.titre')}</h2>
    <p data-anime>${c.t('accueil.appel.texte')}</p>
    <div class="appel-actions" data-anime>
      ${c.lien('devis', { classe: 'bouton', texte: c.t('commun.actionEntete') })}
      <a class="bouton bouton--contour" href="${c.site.contact.whatsappLien}" target="_blank" rel="noopener">${c.t('commun.whatsapp')}</a>
      <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a>
    </div>
  </div>
</section>
`;
};
