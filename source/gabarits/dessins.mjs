/* Dessins en code : silhouettes des véhicules de la flotte, carte de France (zones), carte des routes.
   Les tracés de cartes viennent de donnees/cartes.json (Natural Earth 1:50m, projetés en conique conforme). */
import { html, brut } from '../../outils/gabarit.mjs';

const ROUES = { berline: [56, 188], suv: [58, 190], van: [52, 194], groupe: [46, 200], moto: [52, 186] };
const CORPS = {
  berline: 'M10 62 L16 51 Q22 46 42 44 L72 42 Q90 26 112 24 L150 24 Q168 26 184 40 L212 43 Q228 46 232 55 L232 63 Q232 68 226 68 L206 68 A18 18 0 0 0 170 68 L74 68 A18 18 0 0 0 38 68 L16 68 Q10 68 10 62 Z',
  suv: 'M10 62 L12 46 Q16 38 36 36 L64 34 Q76 14 98 13 L176 13 Q194 14 206 32 L222 36 Q232 39 232 50 L232 63 Q232 68 226 68 L208 68 A18 18 0 0 0 172 68 L76 68 A18 18 0 0 0 40 68 L16 68 Q10 68 10 62 Z',
  van: 'M8 63 L8 30 Q10 15 30 13 L196 11 Q210 11 218 26 L232 44 L232 63 Q232 68 226 68 L212 68 A18 18 0 0 0 176 68 L70 68 A18 18 0 0 0 34 68 L14 68 Q8 68 8 63 Z',
  groupe: 'M6 63 L6 12 Q6 5 14 5 L212 5 Q222 5 226 16 L236 40 L236 63 Q236 68 230 68 L218 68 A18 18 0 0 0 182 68 L64 68 A18 18 0 0 0 28 68 L12 68 Q6 68 6 63 Z',
  moto: 'M30 52 Q44 40 70 40 L98 44 L120 30 L150 30 L168 44 L186 48 M98 44 L120 58 L150 56 L168 44',
};
const VITRES = {
  berline: 'M80 41 Q95 30 112 29 L146 29 Q160 30 174 40 Z',
  suv: 'M74 33 Q84 19 100 18 L174 18 Q188 19 198 32 Z',
  van: 'M30 33 L30 21 Q32 18 40 18 L198 17 Q206 17 212 28 L218 34 Z',
  groupe: 'M14 30 L14 12 L214 12 Q219 12 222 20 L228 34 L14 34 Z',
  moto: '',
};

export function silhouette(famille, { titre = '' } = {}) {
  const f = famille === 'electrique' ? 'berline' : famille;
  const corps = CORPS[f] || CORPS.berline, vitre = VITRES[f] || '', roues = ROUES[f] || ROUES.berline;
  const moto = f === 'moto';
  return html`<svg class="silhouette silhouette--${f}" viewBox="0 0 242 90" role="img" aria-label="${titre}">
  ${moto ? '' : html`<path class="s-corps" d="${corps}"/>`}${vitre ? html`<path class="s-vitre" d="${vitre}"/>` : ''}${moto ? html`<path class="s-trait" d="${corps}"/><path class="s-pilote" d="M112 30 Q110 14 122 10 Q132 8 134 18 L128 30 Z"/>` : ''}
  ${roues.map((x) => html`<circle class="s-roue" cx="${x}" cy="${moto ? 66 : 70}" r="${moto ? 20 : 14}"/><circle class="s-jante" cx="${x}" cy="${moto ? 66 : 70}" r="${moto ? 8 : 6}"/>`)}
  <path class="s-sol" d="M2 86 H240"/>
</svg>`;
}

/* Rangée de places : un point par place (15 au plus dessinés, le reste en chiffre). */
export function places(n, libelle) {
  const montres = Math.min(n, 15);
  return html`<span class="places" data-effet="places" role="img" aria-label="${libelle}">${Array.from({ length: montres }, (_, i) => html`<i style="--i:${i}"></i>`)}${n > montres ? html`<b>+${n - montres}</b>` : ''}</span>`;
}

/* Carte de France des zones : Paris, Côte d'Azur, Alpes, et quatre départs vers l'international (flèches vers le bord). */
export function carteZones(c) {
  const { W, H, d, pts } = c.donnees.cartes.france;
  const p = pts, b = pts.boulogne;
  const dest = [
    { k: 'londres', x: 150, y: 18, nom: c.s('zones.londres') },
    { k: 'newyork', x: 22, y: 250, nom: c.s('zones.newyork') },
    { k: 'milan', x: 586, y: 300, nom: c.s('zones.milan') },
    { k: 'dubai', x: 586, y: 560, nom: c.s('zones.dubai') },
  ];
  const courbe = (a, z, k = .18) => { const mx = (a[0] + z[0]) / 2, my = (a[1] + z[1]) / 2; const dx = z[0] - a[0], dy = z[1] - a[1]; return `M${a[0]} ${a[1]} Q${(mx - dy * k).toFixed(1)} ${(my + dx * k).toFixed(1)} ${z[0]} ${z[1]}`; };
  const villes = [
    ['nice', c.s('zones.nice'), 'd'], ['cannes', c.s('zones.cannes'), 'g'], ['sttropez', c.s('zones.sttropez'), 'g'],
    ['courchevel', c.s('zones.courchevel'), 'g'], ['megeve', c.s('zones.megeve'), 'g'], ['valdisere', c.s('zones.valdisere'), 'd'],
  ];
  return html`<svg class="carte carte-zones" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="carte-zones-titre">
  <title id="carte-zones-titre">${c.s('zones.carteAlt')}</title>
  <path class="carte-pays" d="${d}"/>
  <g class="carte-routes" data-fx="trace">
    <path data-fx-trait d="${courbe(b, p.nice)}"/>
    <path data-fx-trait d="${courbe(b, p.megeve, -.12)}"/>
    ${dest.map((x) => html`<path data-fx-trait class="route-loin" d="${courbe(b, [x.x, x.y], .12)}"/>`)}
  </g>
  <g class="carte-onde" data-effet="onde-boulogne"><circle cx="${b[0]}" cy="${b[1]}" r="10"/><circle cx="${b[0]}" cy="${b[1]}" r="10"/></g>
  <g class="carte-points">
    <circle class="point-base" cx="${b[0]}" cy="${b[1]}" r="6" data-repere/>
    ${villes.map(([k, nom, cote]) => html`<g><circle data-repere cx="${p[k][0]}" cy="${p[k][1]}" r="3.5"/><text class="etiquette-detail" x="${p[k][0] + (cote === 'd' ? 9 : -9)}" y="${p[k][1] + 4}" text-anchor="${cote === 'd' ? 'start' : 'end'}">${nom}</text></g>`)}
    <text class="etiquette-groupe" x="${p.megeve[0] - 16}" y="${p.megeve[1] + 2}" text-anchor="end">${c.s('zones.alpes')}</text>
    <text class="etiquette-groupe" x="${p.sttropez[0] - 18}" y="${p.sttropez[1] + 34}" text-anchor="end">${c.s('zones.riviera')}</text>
    <text class="carte-paris" x="${b[0] + 12}" y="${b[1] - 10}">${c.s('zones.paris')}</text>
    ${dest.map((x) => html`<g class="carte-loin"><circle data-repere cx="${x.x}" cy="${x.y}" r="3.5"/><text x="${x.x + (x.x > 300 ? -9 : 9)}" y="${x.y + (x.y < 40 ? 16 : -10)}" text-anchor="${x.x > 300 ? 'end' : 'start'}">${x.nom}</text></g>`)}
  </g>
</svg>`;
}

/* Carte des routes depuis Paris (page Chauffeur) : roadshows en France et longue distance vers les voisins. */
export function carteRoutes(c) {
  const { W, H, france, autres, pts } = c.donnees.cartes.europe;
  const fr = ['lyon', 'marseille', 'nice', 'lille', 'bordeaux', 'strasbourg', 'nantes', 'toulouse'];
  const loin = ['bruxelles', 'geneve', 'luxembourg', 'milan', 'francfort'];
  const pa = pts.paris;
  const courbe = (z, k) => { const mx = (pa[0] + z[0]) / 2, my = (pa[1] + z[1]) / 2; const dx = z[0] - pa[0], dy = z[1] - pa[1]; return `M${pa[0]} ${pa[1]} Q${(mx - dy * k).toFixed(1)} ${(my + dx * k).toFixed(1)} ${z[0]} ${z[1]}`; };
  const cote = (k) => (['nantes', 'bordeaux', 'toulouse', 'lille', 'milan'].includes(k) ? 'g' : 'd');
  return html`<svg class="carte carte-routes-fr" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="carte-routes-titre">
  <title id="carte-routes-titre">${c.s('chauffeur.routes.carteAlt')}</title>
  <path class="carte-voisins" d="${autres}"/>
  <path class="carte-pays" d="${france}"/>
  <g class="routes" data-fx="trace" data-effet="routes-roadshow">
    ${fr.map((k, i) => html`<path data-fx-trait class="route route-fr" style="--i:${i}" d="${courbe(pts[k], .1)}"/>`)}
    ${loin.map((k, i) => html`<path data-fx-trait class="route route-loin" style="--i:${i + fr.length}" d="${courbe(pts[k], -.1)}"/>`)}
  </g>
  <g class="carte-points">
    <circle class="point-base" cx="${pa[0]}" cy="${pa[1]}" r="6"/>
    ${[...fr, ...loin].map((k) => html`<g class="${loin.includes(k) ? 'carte-loin' : ''}"><circle data-repere cx="${pts[k][0]}" cy="${pts[k][1]}" r="3.5"/><text x="${pts[k][0] + (cote(k) === 'd' ? 9 : -9)}" y="${pts[k][1] + 4}" text-anchor="${cote(k) === 'd' ? 'start' : 'end'}">${c.s('villes.' + k)}</text></g>`)}
    <text class="carte-paris" x="${pa[0] + 10}" y="${pa[1] - 12}">${c.s('zones.paris')}</text>
  </g>
</svg>`;
}

/* Petit bloc d'appel de fin de page (pages intérieures) : jamais le grand appel de l'accueil. */
export function contactRapide(c) {
  return html`<span class="contact-rapide"><a href="${c.site.contact.whatsappLien}" target="_blank" rel="noopener">${c.t('commun.whatsapp')}</a> · <a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></span>`;
}

export { brut };
