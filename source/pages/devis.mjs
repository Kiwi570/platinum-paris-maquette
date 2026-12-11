/* Devis et contact · ouverture « numéro en très grand », formulaire en trois étapes avec récapitulatif, adresse. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'devis', fichier: 'devis', imagePartage: 'grok/devis-gants-1280.webp' };

const SERVICES = [['chauffeur', 'sChauffeur'], ['aeroport', 'sAeroport'], ['evenement', 'sEvenement'], ['city-tour', 'sCitytour'], ['conciergerie', 'sConciergerie'], ['securite', 'sSecurite']];

export default (c) => {
  const f = (k) => c.t('devis.formulaire.' + k);
  return html`
<section class="tete-numero" id="debut">
  <div class="conteneur tete-numero-grille">
    <div>
      <p class="surtitre masque-ecran-tres-bas" data-anime>${c.t('pages.devis.accroche')}</p>
      <h1 data-anime="lignes">${c.t('devis.tete.titre')}</h1>
      <p class="masque-ecran-bas" data-anime>${c.t('devis.tete.texte')}</p>
      <p class="numero-geant" data-anime><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
      <p class="tete-actions" data-anime><a class="bouton" href="#formulaire" data-action-principale data-sans-transition>${c.t('devis.tete.formulaire')}</a> <a class="bouton bouton--contour" href="${c.site.contact.whatsappLien}" target="_blank" rel="noopener">${c.t('commun.whatsapp')} ${c.site.contact.whatsapp}</a></p>
      <p class="une-info" data-info-cle data-anime><span class="pastille"></span>${c.t('devis.tete.info')}</p>
    </div>
    ${c.media({ nom: 'grok/devis-gants', alt: c.s('devis.tete.alt'), priorite: true, classe: 'tete-numero-media', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-fx="zoom" data-fx-force="8" data-iris-centre' })}
  </div>
</section>

<section class="formulaire-devis conteneur" id="formulaire">
  <header class="tete-section">
    <h2 data-anime="lignes">${f('titre')}</h2>
    <p data-anime>${f('etapes')} ${f('simule')}</p>
  </header>
  <div class="devis-grille">
    <form data-formulaire data-etapes class="formulaire" action="#" novalidate>
      <ol class="etapes-nav" aria-hidden="true"><li data-etape-nav="1" class="actif">${f('e1')}</li><li data-etape-nav="2">${f('e2')}</li><li data-etape-nav="3">${f('e3')}</li></ol>
      <fieldset data-etape="1">
        <legend>${f('e1')}</legend>
        <div class="champ"><label for="d-service">${f('service')}</label>
          <select id="d-service" name="service">${SERVICES.map(([v, k]) => html`<option value="${v}">${f(k)}</option>`)}</select></div>
        <div class="champs-2">
          <div class="champ"><label for="d-date">${f('date')}</label><input id="d-date" name="date" type="date" required></div>
          <div class="champ"><label for="d-heure">${f('heure')}</label><input id="d-heure" name="heure" type="time"></div>
        </div>
        <div class="champs-2">
          <div class="champ"><label for="d-passagers">${f('passagers')}</label><input id="d-passagers" name="passagers" type="number" min="1" max="200" value="2" inputmode="numeric"></div>
          <div class="champ"><label for="d-vehicule">${f('vehicule')}</label>
            <select id="d-vehicule" name="vehicule"><option value="">${f('vehiculeIndifferent')}</option>${c.donnees.flotte.map((v) => html`<option value="${v.id}">${v.nom}</option>`)}</select></div>
        </div>
        <div class="champ"><label for="d-evenement">${f('evenement')}</label><input id="d-evenement" name="evenement" autocomplete="off"></div>
        <p class="etape-actions"><button type="button" class="bouton" data-suivant>${f('suivant')}</button></p>
      </fieldset>
      <fieldset data-etape="2" hidden>
        <legend>${f('e2')}</legend>
        <div class="champ"><label for="d-depart">${f('depart')}</label><input id="d-depart" name="depart" required></div>
        <div class="champ"><label for="d-arrivee">${f('arrivee')}</label><input id="d-arrivee" name="arrivee" required></div>
        <div class="champ"><label for="d-vol">${f('vol')}</label><input id="d-vol" name="vol"></div>
        <div class="champ"><label for="d-message">${f('message')}</label><textarea id="d-message" name="message" rows="4"></textarea></div>
        <p class="etape-actions"><button type="button" class="bouton bouton--contour" data-precedent>${f('precedent')}</button> <button type="button" class="bouton" data-suivant>${f('suivant')}</button></p>
      </fieldset>
      <fieldset data-etape="3" hidden>
        <legend>${f('e3')}</legend>
        <div class="champs-2">
          <div class="champ"><label for="d-prenom">${f('prenom')}</label><input id="d-prenom" name="prenom" autocomplete="given-name" required></div>
          <div class="champ"><label for="d-nom">${f('nom')}</label><input id="d-nom" name="nom" autocomplete="family-name" required></div>
        </div>
        <div class="champs-2">
          <div class="champ"><label for="d-tel">${f('tel')}</label><input id="d-tel" name="tel" type="tel" autocomplete="tel" required></div>
          <div class="champ"><label for="d-email">${f('email')}</label><input id="d-email" name="email" type="email" autocomplete="email" required></div>
        </div>
        <p class="mention-donnees">${f('donnees')}</p>
        <p class="etape-actions"><button type="button" class="bouton bouton--contour" data-precedent>${f('precedent')}</button> <button type="submit" class="bouton">${f('envoyer')}</button></p>
      </fieldset>
      <p class="message-envoi" data-message-envoi data-texte="${c.s('devis.formulaire.envoye')}" role="status" tabindex="-1" hidden></p>
    </form>
    <aside class="recap" data-recap data-effet="envoi-devis" aria-label="${c.s('devis.formulaire.recap')}">
      <p class="recap-titre">${f('recap')}</p>
      <dl class="recap-liste" data-recap-liste><dt hidden></dt></dl>
      <p class="recap-vide" data-recap-vide>${f('recapVide')}</p>
      <img class="recap-logo" src="/assets/images/logo.svg" alt="" width="110" height="40">
    </aside>
  </div>
</section>

<section class="adresse conteneur" id="adresse">
  <div class="plaque" data-visuel aria-hidden="true"><span class="plaque-logo"><img src="/assets/images/logo.svg" alt="" width="200" height="72"></span><span class="plaque-ligne">83 · ${c.t('devis.adresse.plaque')}</span></div>
  <div>
    <h2 data-anime="lignes">${c.t('devis.adresse.titre')}</h2>
    <p data-anime>${c.t('devis.adresse.texte')}</p>
    <dl class="coordonnees" data-anime="cascade">
      <div><dt>${c.t('devis.adresse.telephone')}</dt><dd><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></dd></div>
      <div><dt>${c.t('devis.adresse.whatsapp')}</dt><dd><a href="${c.site.contact.whatsappLien}" target="_blank" rel="noopener">${c.site.contact.whatsapp}</a></dd></div>
      <div><dt>${c.t('devis.adresse.email')}</dt><dd><a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></dd></div>
      <div><dt>${c.t('devis.adresse.adresse')}</dt><dd>${c.site.contact.adresse}</dd></div>
    </dl>
  </div>
</section>
`;
};
