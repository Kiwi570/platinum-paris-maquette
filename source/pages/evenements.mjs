/* Événements et références · ouverture plein cadre (tapis bordeaux de nuit), titre en bas. */
import { html } from '../../outils/gabarit.mjs';
import { contactRapide } from '../gabarits/dessins.mjs';

export const page = { cle: 'evenements', fichier: 'evenements', imagePartage: 'grok/evenements-tapis-1280.webp' };

const RDV = {
  mode: ['Paris Fashion Week', 'Paris Photo', 'Art Basel Paris', 'Maison&Objet', 'Festival de Cannes', 'Cannes Lions'],
  sport: ['Roland-Garros', 'Rolex Paris Masters', 'Grand Prix de Monaco', '24 Heures du Mans', "Prix de l'Arc de Triomphe"],
  salons: ['Salon du Bourget', 'VivaTech', 'SIAL Paris', 'Batimat', 'Wine Paris', 'Euronaval', 'Milipol Paris'],
  riviera: ['MIPIM', 'Monaco Yacht Show'],
};
const REFS = {
  sport: ['Jeux olympiques de Paris 2024', 'Roland-Garros', 'NBA Paris Game 2024', 'NBA Paris Game 2025', 'Rolex Paris Masters', 'Grand Prix de Monaco', '24 Heures du Mans 2025', 'Coupe du monde de rugby 2023', 'Finale de la Ligue des champions 2022', 'UEFA Euro 2016', 'Ryder Cup 2018', 'Coupe du monde féminine 2019', 'Fédération ivoirienne de football'],
  institutions: ['G7 Biarritz 2019', 'OCDE', 'UNESCO', 'Délégations du PNUD', 'XIXe Sommet de la Francophonie', 'One Planet Summit', "Sommet pour l'action sur l'IA", 'UNOC France 2025', 'BDEAC', 'Expo Riyad 2030'],
  salons: ['Salon du Bourget', 'Salon du Bourget 2025 · The Dionne Company', 'Eurosatory', 'Euronaval', "Mondial de l'Auto", 'MIPIM'],
  culture: ['Paris Fashion Week', 'Festival de Cannes', 'Cannes Lions', 'KAYALI', 'OTR II · Jay-Z et Beyoncé, Stade de France', 'Commémorations du Débarquement'],
};
const RUBAN = [
  ['Jeux olympiques de Paris 2024', 'G7 Biarritz 2019', 'Roland-Garros', 'NBA Paris Game 2025', 'Festival de Cannes'],
  ['Paris Fashion Week', 'UNESCO', 'Grand Prix de Monaco', 'OCDE', 'Salon du Bourget'],
];
const REFS_EN = { 'Jeux olympiques de Paris 2024': 'Paris 2024 Olympic Games', 'Coupe du monde de rugby 2023': 'Rugby World Cup 2023', 'Finale de la Ligue des champions 2022': 'Champions League final 2022', 'Fédération ivoirienne de football': 'Ivorian Football Federation', 'Coupe du monde féminine 2019': "Women's World Cup 2019", 'OCDE': 'OECD', 'Délégations du PNUD': 'UNDP delegations', 'XIXe Sommet de la Francophonie': '19th Francophonie Summit', "Sommet pour l'action sur l'IA": 'AI Action Summit', 'Salon du Bourget': 'Paris Air Show', 'Salon du Bourget 2025 · The Dionne Company': 'Paris Air Show 2025 · The Dionne Company', "Mondial de l'Auto": 'Paris Motor Show', 'Festival de Cannes': 'Cannes Film Festival', 'OTR II · Jay-Z et Beyoncé, Stade de France': 'OTR II · Jay-Z and Beyoncé, Stade de France', 'Commémorations du Débarquement': 'D-Day commemorations', 'Grand Prix de Monaco': 'Monaco Grand Prix', '24 Heures du Mans': '24 Hours of Le Mans', '24 Heures du Mans 2025': '24 Hours of Le Mans 2025' };

export default (c) => {
  const tr = (s) => (c.l === 'en' ? REFS_EN[s] || s : s);
  const total = Object.values(REFS).reduce((n, l) => n + l.length, 0);
  return html`
<section class="tete-plein fond-graphite" id="debut">
  ${c.media({ nom: 'grok/evenements-tapis', alt: c.s('evenements.tete.alt'), cadrage: '60% 55%', priorite: true, classe: 'tete-plein-media', sizes: '100vw', attrs: 'data-fx="zoom" data-fx-force="10" data-iris-centre' })}
  <div class="conteneur tete-plein-texte">
    <h1 data-anime="lignes">${c.t('evenements.tete.titre')}</h1>
    <p class="masque-ecran-bas" data-anime>${c.t('evenements.tete.texte')}</p>
    <p class="tete-actions" data-anime>${c.lien('devis', { classe: 'bouton', params: { service: 'evenement' }, texte: c.t('commun.actionEntete'), attrs: 'data-action-principale' })} <a class="bouton bouton--contour" href="${c.site.contact.whatsappLien}" target="_blank" rel="noopener">${c.t('commun.whatsapp')}</a></p>
    <p class="une-info" data-info-cle data-anime><span class="pastille"></span>${c.t('evenements.tete.info')}</p>
  </div>
</section>

<section class="coordination conteneur" id="coordination">
  ${c.media({ nom: 'evenements-berlines', alt: c.s('evenements.coordination.altBerlines'), classe: 'coordination-media', sizes: '(max-width: 760px) 100vw, 38vw', attrs: 'data-anime="rideau"' })}
  <div>
    <h2 data-anime="lignes">${c.t('evenements.coordination.titre')}</h2>
    <p data-anime>${c.t('evenements.coordination.texte')}</p>
    <ul class="coordination-liste" data-anime="cascade">
      ${['l1', 'l2', 'l3', 'l4', 'l5', 'l6'].map((l) => html`<li><h3>${c.t(`evenements.coordination.${l}.titre`)}</h3><p>${c.t(`evenements.coordination.${l}.texte`)}</p></li>`)}
    </ul>
  </div>
</section>

<section class="tableau fond-graphite" id="rendez-vous">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('evenements.rendezvous.titre')}</h2>
    <div class="tableau-grille" data-visuel>
      ${Object.entries(RDV).map(([k, l]) => html`<div class="tableau-col"><p class="tableau-titre">${c.t('evenements.rendezvous.' + k)}</p><ul>${l.map((n) => html`<li class="tableau-nom" data-effet="rendez-vous-qui-s-allument">${tr(n)}</li>`)}</ul></div>`)}
    </div>
  </div>
</section>

<section class="ruban-refs" data-fx="mots-geants" data-fx-force="22" aria-hidden="true" data-ruban data-visuel data-audit-ignorer>
  <p data-fx-rangee>${RUBAN[0].map(tr).join(' · ')} · ${RUBAN[0].map(tr).join(' · ')} ·</p>
  <p data-fx-rangee data-sens="-1" class="ruban-refs-2">${RUBAN[1].map(tr).join(' · ')} · ${RUBAN[1].map(tr).join(' · ')} ·</p>
</section>

<section class="references conteneur" id="references">
  <div class="references-tete">
    <p class="references-nombre" data-visuel><span data-compteur="${total}">${total}</span> <small>${c.t('evenements.references.nombre')}</small></p>
    <div>
      <h2 data-anime="lignes">${c.t('evenements.references.titre')}</h2>
      <p data-anime>${c.t('evenements.references.texte')}</p>
    </div>
  </div>
  <div class="references-grille" data-anime="cascade">
    ${Object.entries(REFS).map(([k, l]) => html`<div><h3>${c.t('evenements.references.' + k)}</h3><ul>${l.map((n) => html`<li>${tr(n)}</li>`)}</ul></div>`)}
  </div>
</section>

<section class="faq-fin conteneur" id="questions">
  <div class="faq-liste">
    <h2 data-anime="lignes">${c.t('evenements.faq.titre')}</h2>
    ${['1', '2', '3', '4'].map((n) => html`<details class="faq-item"><summary>${c.t('evenements.faq.q' + n)}</summary><p>${c.t('evenements.faq.r' + n)}</p></details>`)}
  </div>
  <aside class="fin-carte-boite fond-graphite">
    <svg class="fin-carte-dessin" viewBox="0 0 120 60" aria-hidden="true" data-visuel><path d="M4 50 Q30 6 60 30 T116 12"/><circle cx="4" cy="50" r="3.5"/><circle cx="116" cy="12" r="3.5"/></svg>
    <h2 data-anime="lignes">${c.t('evenements.faq.fin')}</h2>
    <p data-anime>${c.t('evenements.faq.finTexte')}</p>
    <p data-anime>${c.lien('devis', { classe: 'bouton', params: { service: 'evenement' }, texte: c.t('evenements.faq.action') })}</p>
    <p class="fin-contact">${contactRapide(c)}</p>
  </aside>
</section>
`;
};
