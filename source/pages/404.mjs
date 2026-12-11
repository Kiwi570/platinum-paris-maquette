/* Page 404 aux couleurs de Platinum Paris, avec son image. Une seule version (langue par défaut). */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="introuvable" id="debut">
  <div class="introuvable-texte conteneur">
    <p class="surtitre">404</p>
    <h1 data-anime="lignes">${c.t('introuvable.titre')}</h1>
    <p data-anime>${c.t('introuvable.texte')}</p>
    <p class="introuvable-actions" data-anime>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })} ${c.lien('devis', { classe: 'bouton bouton--contour', texte: c.t('commun.actionEntete') })}</p>
    <p class="une-info" data-info-cle><span class="pastille"></span>${c.t('commun.disponible')}</p>
  </div>
  ${c.media({ nom: 'grok/404-gant', alt: c.s('introuvable.alt'), priorite: true, classe: 'introuvable-media', sizes: '100vw', attrs: 'data-fx="zoom" data-iris-centre' })}
</section>
`;
