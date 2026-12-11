/* Chauffeur et aéroports · ouverture scindée : texte à gauche, Maybach à droite, bandeau des aéroports dessous. */
import { html, brut } from '../../outils/gabarit.mjs';
import { carteRoutes, contactRapide } from '../gabarits/dessins.mjs';

export const page = { cle: 'chauffeur', fichier: 'chauffeur', imagePartage: 'chauffeur-maybach-1280.webp' };

const ICONES = {
  f1: '<circle cx="24" cy="24" r="17"/><path d="M24 13v11l7 5"/>',
  f2: '<path d="M6 30l36-12-3-4-14 4-9-9-4 1 6 11-8 3-4-3-3 1 3 6z"/>',
  f3: '<rect x="12" y="6" width="24" height="28" rx="5"/><path d="M12 22h24M18 34l-5 8M30 34l5 8"/><circle cx="18" cy="28" r="1.5"/><circle cx="30" cy="28" r="1.5"/>',
  f4: '<circle cx="8" cy="36" r="3"/><circle cx="24" cy="14" r="3"/><circle cx="40" cy="30" r="3"/><path d="M10 34l12-18M26 16l12 12"/>',
  f5: '<path d="M4 38h40M10 38l8-24h12l8 24M24 16v6M24 26v6"/>',
  f6: '<circle cx="24" cy="24" r="17"/><path d="M7 24h34M24 7c-6 6-6 28 0 34M24 7c6 6 6 28 0 34"/>',
};

export default (c) => html`
<section class="tete-scindee" id="debut">
  <div class="tete-scindee-texte">
    <p class="surtitre masque-ecran-tres-bas" data-anime>${c.t('pages.chauffeur.accroche')}</p>
    <h1 data-anime="lignes">${c.t('chauffeur.tete.titre')}</h1>
    <p class="masque-ecran-bas" data-anime>${c.t('chauffeur.tete.texte')}</p>
    <p class="tete-actions" data-anime>${c.lien('devis', { classe: 'bouton', params: { service: 'chauffeur' }, texte: c.t('commun.actionEntete'), attrs: 'data-action-principale' })} <a class="bouton bouton--contour" href="${c.site.contact.whatsappLien}" target="_blank" rel="noopener">${c.t('commun.whatsapp')}</a></p>
    <p class="tete-bandeau" data-info-cle data-anime><span class="pastille"></span>${c.t('chauffeur.tete.info')}</p>
  </div>
  ${c.media({ nom: 'chauffeur-maybach', alt: c.s('chauffeur.tete.alt'), cadrage: '45% 60%', priorite: true, classe: 'tete-scindee-media', sizes: '(max-width: 760px) 100vw, 55vw', attrs: 'data-fx="zoom" data-fx-force="10" data-iris-centre' })}
</section>

<section class="formules conteneur" id="formules">
  <header class="tete-section">
    <h2 data-anime="lignes">${c.t('chauffeur.formules.titre')}</h2>
    ${c.media({ nom: 'chauffeur-parapluie-reel', alt: c.s('chauffeur.tete.altReel'), classe: 'formules-media', sizes: '(max-width: 760px) 60vw, 22vw', attrs: 'data-anime="rideau"' })}
  </header>
  <ul class="formules-grille" data-anime="cascade">
    ${['f1', 'f2', 'f3', 'f4', 'f5', 'f6'].map((f) => html`<li class="formule"><svg class="formule-icone" viewBox="0 0 48 48" aria-hidden="true" data-visuel>${brut(ICONES[f])}</svg><h3>${c.t(`chauffeur.formules.${f}.titre`)}</h3><p>${c.t(`chauffeur.formules.${f}.texte`)}</p></li>`)}
  </ul>
</section>

<section class="fast-track fond-graphite" id="fast-track">
  <div class="conteneur fast-track-grille">
    <div class="fast-track-tete">
      <h2 data-anime="lignes">${c.t('chauffeur.fasttrack.titre')}</h2>
      <p data-anime>${c.t('chauffeur.fasttrack.texte')}</p>
      ${c.media({ nom: 'accueil-tablette', alt: c.s('chauffeur.fasttrack.altTablette'), classe: 'fast-track-media', sizes: '(max-width: 760px) 100vw, 36vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
    </div>
    <div class="fast-track-etapes">
      <div class="voie" aria-hidden="true"><span class="voie-ligne"></span><span class="voie-point" data-effet="trajet-fast-track"></span></div>
      <ol class="etapes">
        ${['e1', 'e2', 'e3'].map((e, i) => html`<li class="etape" style="--i:${i}"><span class="etape-num">${String(i + 1).padStart(2, '0')}</span><h3>${c.t(`chauffeur.fasttrack.${e}.titre`)}</h3><p>${c.t(`chauffeur.fasttrack.${e}.texte`)}</p></li>`)}
      </ol>
      <div class="bon-a-savoir">
        <h3>${c.t('chauffeur.fasttrack.bon')}</h3>
        <ul>${['n1', 'n2', 'n3', 'n4'].map((n) => html`<li>${c.t(`chauffeur.fasttrack.${n}`)}</li>`)}</ul>
      </div>
    </div>
  </div>
</section>

<section class="routes conteneur" id="routes">
  <div class="routes-texte">
    <h2 data-anime="lignes">${c.t('chauffeur.routes.titre')}</h2>
    <p data-anime>${c.t('chauffeur.routes.texte')}</p>
    <dl class="routes-liste" data-anime="cascade">
      <div><dt>${c.t('chauffeur.routes.france')}</dt><dd>${['lyon', 'marseille', 'nice', 'lille', 'bordeaux', 'strasbourg', 'nantes', 'toulouse'].map((k) => c.s('villes.' + k)).join(' · ')}</dd></div>
      <div><dt>${c.t('chauffeur.routes.voisins')}</dt><dd>${['bruxelles', 'geneve', 'luxembourg', 'milan', 'francfort'].map((k) => c.s('villes.' + k)).join(' · ')}</dd></div>
    </dl>
  </div>
  <div class="routes-carte" data-visuel>${carteRoutes(c)}</div>
</section>

<section class="securite-chauffeur conteneur" id="securite">
  ${c.media({ nom: 'cortege-maybach', alt: c.s('chauffeur.securite.altCortege'), classe: 'securite-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-anime="rideau"' })}
  <div>
    <h2 data-anime="lignes">${c.t('chauffeur.securite.titre')}</h2>
    <p data-anime>${c.t('chauffeur.securite.texte')}</p>
    <ul class="volets" data-anime="cascade">${['v1', 'v2', 'v3', 'v4'].map((v) => html`<li>${c.t(`chauffeur.securite.${v}`)}</li>`)}</ul>
    <p class="note-cnaps" data-anime>${c.t('chauffeur.securite.cnaps')}</p>
  </div>
</section>

<section class="fin-courte conteneur" id="fin">
  ${c.media({ nom: 'chauffeur-jet', alt: c.s('chauffeur.fin.alt'), classe: 'fin-courte-media', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-fx="parallaxe" data-fx-force="10"' })}
  <div class="fin-courte-texte">
    <h2 data-anime="lignes">${c.t('chauffeur.fin.titre')}</h2>
    <p data-anime>${c.t('chauffeur.fin.texte')}</p>
    <p data-anime>${c.lien('devis', { classe: 'bouton', params: { service: 'aeroport' }, texte: c.t('chauffeur.fin.action') })}</p>
    <p class="fin-contact">${contactRapide(c)}</p>
  </div>
</section>
`;
