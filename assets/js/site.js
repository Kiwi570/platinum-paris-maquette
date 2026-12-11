/* Effets propres à Platinum Paris. Le socle gère l'ouverture, les transitions, l'en-tête, le menu, les boucles,
   les mesures et la bibliothèque d'effets (posés par attributs dans les pages). Chaque effet propre porte data-effet. */
import { demarrer, boucle, versObjet } from './socle/index.js?v=2';

const gsap = window.gsap;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ST = () => window.ScrollTrigger;
const fr = document.documentElement.lang === 'fr';

/* ——— Une : une lumière froide glisse sur la photo de l'ouverture et repasse seule ; à la souris, elle suit le pointeur,
   et la photo glisse un peu dans son cadre (sur la peinture laquée, comme un reflet qu'on déplace). ——— */
function refletChrome() {
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  $$('[data-effet="reflet-chrome"]').forEach((el) => {
    const cadre = el.parentElement, photo = cadre.querySelector('.une-media');
    const cycle = 6, passe = 4.8;
    const st = { x: -60, cible: null, px: 0, py: 0, tx: 0, ty: 0 };
    if (fine && photo) {
      el.dataset.souris = ''; photo.dataset.souris = '';
      cadre.addEventListener('pointermove', (e) => {
        const r = cadre.getBoundingClientRect();
        const u = (e.clientX - r.left) / r.width, v = (e.clientY - r.top) / r.height;
        st.cible = -60 + 120 * u; st.tx = (0.5 - u) * 16; st.ty = (0.5 - v) * 12;
      });
      cadre.addEventListener('pointerleave', () => { st.cible = null; st.tx = 0; st.ty = 0; });
    }
    boucle(el, (dt, t) => {
      const k = 1 - Math.exp(-dt * 6);
      if (st.cible === null) {
        const p = (t % cycle) / passe;
        const auto = p >= 1 ? 60 : -60 + 120 * (p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);
        st.x = Math.abs(auto - st.x) > 40 ? auto : st.x + (auto - st.x) * Math.min(1, k * 3);
      } else st.x += (st.cible - st.x) * k;
      el.style.transform = `translate3d(${st.x.toFixed(2)}%, 0, 0)`;
      if (photo) {
        st.px += (st.tx - st.px) * k; st.py += (st.ty - st.py) * k;
        if (Math.abs(st.px) > .01 || Math.abs(st.py) > .01 || st.tx) photo.style.transform = `translate3d(${st.px.toFixed(2)}px, ${st.py.toFixed(2)}px, 0)`;
      }
    });
  });
}

/* ——— Engagements : demandé maintenant, répondu au plus tard deux heures après (heure de Paris, en direct). ——— */
function delaiDevis() {
  const debut = $('[data-delai-debut]'), fin = $('[data-delai-fin]'), plein = $('[data-effet="delai-devis"]');
  if (!debut) return;
  const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit', hour12: false });
  const ecrire = (d) => { const [h, m] = fmt.format(d).split(':'); return fr ? `${+h} h ${m}` : `${h}:${m}`; };
  const maj = () => { const n = new Date(); debut.textContent = ecrire(n); fin.textContent = ecrire(new Date(n.getTime() + 2 * 3600e3)); };
  maj(); setInterval(maj, 30e3);
  if (gsap && ST() && plein) {
    const voiture = plein.parentElement.querySelector('.delai-voiture');
    gsap.timeline({ scrollTrigger: { trigger: plein.closest('.delai'), start: 'top 85%', end: 'bottom 45%', scrub: .6 } })
      .fromTo(plein, { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0)
      .fromTo(voiture, { left: '0%' }, { left: '100%', ease: 'none' }, 0);
  }
}

/* ——— Le moment : l'horloge de bord. Chaque heure est un mois ; l'aiguille se tourne à la souris, au doigt
   (par sa poignée), au clavier, ou par les mois. Elle fait un tour seule à l'arrivée, puis s'arrête sur le mois
   en cours ; elle se balance un peu pour inviter, jusqu'au premier geste du visiteur. ——— */
function horloge() {
  const section = $('[data-moment]');
  if (!section || !gsap) return;
  const cadran = $('[data-cadran]', section), aiguille = $('[data-aiguille]', section), seconde = $('[data-seconde]', section);
  const poignee = $('[data-poignee]', section), panneau = $('[data-panneau-mois]', section), heure = $('[data-heure-paris]', section);
  const boutons = $$('[data-choisir-mois]', section), articles = $$('[data-mois-panneau]', section), points = $$('.cadran-points circle', section);
  const parisMois = +new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', month: 'numeric' }).format(new Date());
  const st = { angle: 360, mois: 12, touche: false, demo: null, balance: null };
  const moisDe = (a) => { const m = Math.round((((a % 360) + 360) % 360) / 30); return m === 0 ? 12 : m; };

  function poser(a) {
    st.angle = a;
    aiguille.style.transform = `rotate(${a}deg)`;
    cadran.style.setProperty('--angle', `${a}deg`);
    const m = moisDe(a);
    if (m !== st.mois) montrer(m);
  }
  function montrer(m) {
    st.mois = m;
    articles.forEach((ar) => { ar.hidden = +ar.dataset.moisPanneau !== m; });
    const ar = articles.find((x) => +x.dataset.moisPanneau === m);
    if (ar) {
      gsap.fromTo(ar.querySelector('.mois-nom'), { yPercent: 55, clipPath: 'inset(0% -5% 100% -5%)' }, { yPercent: 0, clipPath: 'inset(-20% -5% -20% -5%)', duration: .5, ease: 'power3.out', overwrite: true });
      gsap.fromTo(ar.querySelectorAll('li, .mois-vide, .mois-souvenir, .bouton'), { y: 14 }, { y: 0, duration: .45, stagger: .04, ease: 'power3.out', overwrite: true, delay: .05 });
    }
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.choisirMois === m)));
    points.forEach((p) => p.classList.toggle('courant', +p.dataset.mois === m));
    const b = boutons.find((x) => +x.dataset.choisirMois === m);
    poignee.setAttribute('aria-valuenow', String(m));
    if (b) poignee.setAttribute('aria-valuetext', b.getAttribute('aria-label'));
  }
  /* Vers un mois, par le chemin le plus court. */
  function versMois(m, duree = .6) {
    const cible = m * 30;
    let d = ((cible - st.angle) % 360 + 540) % 360 - 180;
    const o = { a: st.angle };
    gsap.to(o, { a: st.angle + d, duration: duree, ease: 'power3.out', overwrite: true, onUpdate: () => poser(o.a) });
  }
  function premierGeste() {
    if (st.touche) return;
    st.touche = true;
    if (st.demo) st.demo.kill();
    if (st.balance) st.balance.kill();
  }

  /* Démonstration : un tour complet depuis le mois en cours, puis le balancement d'invitation. */
  poser(parisMois * 30 + (parisMois === 12 ? 0 : 0));
  montrer(parisMois);
  const demo = () => {
    if (st.touche) return;
    const o = { a: st.angle };
    st.demo = gsap.timeline()
      .to(o, { a: st.angle + 360, duration: 2.8, ease: 'power2.inOut', onUpdate: () => poser(o.a) })
      .add(() => {
        if (st.touche) return;
        const b = { a: st.angle };
        st.balance = gsap.to(b, { a: st.angle + 5, duration: .5, ease: 'sine.inOut', yoyo: true, repeat: -1, repeatDelay: 2.2, onUpdate: () => { aiguille.style.transform = `rotate(${b.a}deg)`; } });
      });
  };
  if (ST()) ST().create({ trigger: section, start: 'top 55%', once: true, onEnter: demo });

  /* Glisser : partout sur le cadran à la souris, par la poignée au doigt. */
  let actif = false, centre = null;
  const angleDe = (e) => {
    const dx = e.clientX - centre.x, dy = e.clientY - centre.y;
    return Math.atan2(dx, -dy) * 180 / Math.PI;
  };
  const debut = (e) => {
    if (e.pointerType === 'touch' && e.currentTarget !== poignee) return;
    if (e.target.closest('[data-choisir-mois]')) return;
    premierGeste();
    const r = cadran.getBoundingClientRect();
    centre = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    actif = true;
    cadran.classList.add('glisse');
    panneau.setAttribute('aria-live', 'off');
    e.currentTarget.setPointerCapture?.(e.pointerId);
    gsap.killTweensOf(aiguille);
    bouger(e);
  };
  const bouger = (e) => {
    if (!actif) return;
    let a = angleDe(e);
    const base = ((st.angle % 360) + 360) % 360;
    let d = ((a - base) % 360 + 540) % 360 - 180;
    poser(st.angle + d);
  };
  const fin = () => {
    if (!actif) return;
    actif = false;
    cadran.classList.remove('glisse');
    panneau.setAttribute('aria-live', 'polite');
    versMois(st.mois, .35);
  };
  [cadran, poignee].forEach((el) => {
    el.addEventListener('pointerdown', debut);
    el.addEventListener('pointermove', bouger);
    el.addEventListener('pointerup', fin);
    el.addEventListener('pointercancel', fin);
  });
  poignee.addEventListener('keydown', (e) => {
    const pas = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (pas || e.key === 'Home' || e.key === 'End') {
      e.preventDefault(); premierGeste();
      const m = e.key === 'Home' ? 1 : e.key === 'End' ? 12 : ((st.mois - 1 + pas + 12) % 12) + 1;
      versMois(m);
    }
  });
  boutons.forEach((b) => b.addEventListener('click', () => { premierGeste(); versMois(+b.dataset.choisirMois); }));
  $$('[data-mois-pas]', section).forEach((b) => b.addEventListener('click', () => { premierGeste(); versMois(((st.mois - 1 + +b.dataset.moisPas + 12) % 12) + 1); }));

  /* L'aiguille des secondes et l'heure de Paris, en direct (seulement quand le cadran est à l'écran). */
  const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit', hour12: false });
  let dernier = '';
  boucle(cadran, () => {
    const n = new Date();
    seconde.style.transform = `rotate(${(n.getSeconds() + n.getMilliseconds() / 1000) * 6}deg)`;
    const [h, mi] = fmt.format(n).split(':');
    const txt = fr ? `${+h} h ${mi} à Paris` : `${h}:${mi} in Paris`;
    if (txt !== dernier) { heure.textContent = txt; dernier = txt; }
  });
}

/* ——— Flotte de l'accueil : la rangée glisse au défilement (ordinateur), les places s'allument une à une. ——— */
function flotte() {
  const rangee = $('[data-effet="flotte-glisse"]');
  if (rangee && gsap && ST()) {
    gsap.matchMedia().add('(min-width: 761px)', () => {
      const t = gsap.fromTo(rangee, { x: () => window.innerWidth * .08 }, {
        x: () => -Math.max(0, rangee.scrollWidth - window.innerWidth + window.innerWidth * .06), ease: 'none',
        scrollTrigger: { trigger: rangee.closest('section'), start: 'top bottom', end: 'bottom top', scrub: .6, invalidateOnRefresh: true },
      });
      return () => t.scrollTrigger && t.scrollTrigger.kill();
    });
  }
  $$('[data-effet="places"]').forEach((el) => {
    if (!ST()) return;
    const points = el.querySelectorAll('i');
    ST().create({ trigger: el, start: 'top 88%', once: true, onEnter: () => {
      gsap.fromTo(el, { x: -10 }, { x: 0, duration: .8, ease: 'power3.out' });
      gsap.fromTo(points, { backgroundColor: '#C9CDD2' }, { backgroundColor: '#8E1B2E', duration: .01, stagger: .07, delay: .2 });
    } });
  });
}

/* ——— Zones : une onde part de Boulogne-Billancourt, en boucle tant que la carte est à l'écran. ——— */
function ondeBoulogne() {
  $$('[data-effet="onde-boulogne"]').forEach((g) => {
    const cercles = g.querySelectorAll('circle');
    boucle(g, (dt, t) => {
      cercles.forEach((c, i) => {
        const p = ((t / 2.6) + i * .5) % 1;
        c.setAttribute('r', (8 + p * 46).toFixed(1));
        c.style.opacity = (1 - p).toFixed(3);
      });
    });
  });
}

/* ——— Distinctions : les filets se tracent l'un après l'autre (déclencheur sur la liste, pas sur ses enfants). ——— */
function filets() {
  const liste = $('.distinctions-liste');
  if (!liste || !gsap || !ST()) return;
  const f = liste.querySelectorAll('[data-effet="filet"]');
  gsap.set(f, { scaleX: 0 });
  ST().create({ trigger: liste, start: 'top 82%', once: true, onEnter: () => gsap.to(f, { scaleX: 1, duration: 1.1, ease: 'power3.inOut', stagger: .15 }) });
}


/* ——— Chauffeur : un point parcourt la voie arrivée → départ → correspondance au défilement. ——— */
function trajetFastTrack() {
  const point = $('[data-effet="trajet-fast-track"]');
  if (!point || !gsap || !ST()) return;
  const voie = point.parentElement, zone = point.closest('.fast-track-etapes');
  gsap.fromTo(point, { y: 0 }, { y: () => voie.offsetHeight - 14, ease: 'none',
    scrollTrigger: { trigger: zone, start: 'top 70%', end: 'bottom 55%', scrub: .5, invalidateOnRefresh: true } });
  gsap.fromTo(voie.querySelector('.voie-ligne'), { scaleY: .15, transformOrigin: '50% 0' }, { scaleY: 1, ease: 'none',
    scrollTrigger: { trigger: zone, start: 'top 70%', end: 'bottom 55%', scrub: .5 } });
}

/* ——— Flotte : « Combien êtes-vous ? » Les véhicules qui conviennent s'allument (rien ne disparaît : aucun saut). ——— */
function selecteurPassagers() {
  const curseur = $('[data-passagers]');
  if (!curseur) return;
  const sortie = $('[data-valeur]'), nb = $('[data-nb-ok]'), lib = $('[data-nb-libelle]');
  const cartes = $$('.carte-vehicule'), filtres = $$('button[data-filtre]');
  let filtre = 'tous';
  const maj = (anime = true) => {
    const n = +curseur.value;
    sortie.textContent = n;
    let ok = 0;
    cartes.forEach((c) => {
      const bon = +c.dataset.places >= n && (filtre === 'tous' || c.dataset.famille.split(' ').includes(filtre));
      c.classList.toggle('convient', bon); if (bon) ok++;
    });
    nb.textContent = ok;
    lib.textContent = ok > 1 ? lib.dataset.plusieurs : lib.dataset.un;
    if (anime && gsap) gsap.fromTo(sortie, { scale: 1.12 }, { scale: 1, duration: .4, ease: 'power3.out', overwrite: true });
  };
  curseur.addEventListener('input', () => maj());
  filtres.forEach((b) => b.addEventListener('click', () => {
    filtre = b.dataset.filtre;
    filtres.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    maj();
  }));
  maj(false);
  /* À l'arrivée, le compteur monte de 1 à 4 : on voit tout de suite le principe. */
  if (gsap && ST()) ST().create({ trigger: curseur.closest('section'), start: 'top 60%', once: true, onEnter: () => {
    const o = { n: 1 };
    gsap.to(o, { n: 4, duration: 1.2, ease: 'power2.out', onUpdate: () => { const v = Math.round(o.n); if (+curseur.value !== v) { curseur.value = v; maj(); } } });
  } });
}

/* ——— Événements : les noms du tableau s'allument un à un, comme un tableau d'affichage. ——— */
function rendezVousAllumes() {
  const noms = $$('[data-effet="rendez-vous-qui-s-allument"]');
  if (!noms.length || !gsap || !ST()) return;
  ST().create({ trigger: noms[0].closest('.tableau-grille'), start: 'top 75%', once: true, onEnter: () => {
    gsap.fromTo(noms, { x: -10 }, { x: 0, duration: .5, ease: 'power3.out', stagger: { each: .06, onStart() { this.targets()[0].classList.add('allume'); } } });
  } });
}

/* ——— Devis : trois étapes, récapitulatif en direct, et à l'envoi le récapitulatif se replie vers le logo. ——— */
function devis() {
  const f = $('form[data-etapes]');
  if (!f) return;
  const etapes = $$('fieldset[data-etape]', f), nav = $$('[data-etape-nav]', f);
  const recap = $('[data-recap]'), liste = $('[data-recap-liste]'), vide = $('[data-recap-vide]');
  const requis = fr ? 'Ce champ est à remplir.' : 'Please fill in this field.';
  let i = 0;
  const montrer = (k) => {
    const avant = f.offsetHeight;
    etapes.forEach((e, j) => { e.hidden = j !== k; });
    nav.forEach((n, j) => { n.classList.toggle('actif', j === k); n.classList.toggle('fait', j < k); });
    i = k;
    if (gsap) gsap.fromTo(f, { height: avant }, { height: f.scrollHeight, duration: .35, ease: 'power2.out', clearProps: 'height', onComplete: () => window.ScrollTrigger && ScrollTrigger.refresh() });
    const premier = etapes[k].querySelector('input, select, textarea');
    if (premier) premier.focus({ preventScroll: true });
  };
  const valide = (k) => {
    let premier = null;
    etapes[k].querySelectorAll('[required]').forEach((c) => {
      const id = 'erreur-' + (c.id || c.name);
      let p = document.getElementById(id);
      if (!c.value.trim()) {
        if (!p) { p = document.createElement('p'); p.id = id; p.className = 'champ-erreur'; p.setAttribute('aria-live', 'polite'); c.closest('.champ').appendChild(p); c.setAttribute('aria-describedby', id); }
        p.textContent = requis; c.setAttribute('aria-invalid', 'true'); premier ||= c;
      } else if (p) { p.textContent = ''; c.removeAttribute('aria-invalid'); }
    });
    if (premier) premier.focus();
    return !premier;
  };
  $$('[data-suivant]', f).forEach((b) => b.addEventListener('click', () => { if (valide(i)) montrer(i + 1); }));
  $$('[data-precedent]', f).forEach((b) => b.addEventListener('click', () => montrer(i - 1)));
  const libelle = (c) => (f.querySelector(`label[for="${c.id}"]`) || {}).textContent || c.name;
  const majRecap = () => {
    const lignes = $$('input, select, textarea', f).filter((c) => c.name && c.value.trim() && c.type !== 'hidden')
      .map((c) => [libelle(c), c.tagName === 'SELECT' ? c.options[c.selectedIndex].textContent : c.value.trim()]);
    liste.replaceChildren(...lignes.flatMap(([k, v]) => { const dt = document.createElement('dt'), dd = document.createElement('dd'); dt.textContent = k; dd.textContent = v; return [dt, dd]; }));
    vide.hidden = lignes.length > 0;
  };
  f.addEventListener('input', majRecap); f.addEventListener('change', majRecap);
  /* Le choix arrive par l'adresse (?service=, ?vehicule=, ?evenement=) : le récapitulatif le montre déjà. */
  setTimeout(majRecap, 0);
  f.addEventListener('submit', () => {
    setTimeout(() => {
      const msg = f.querySelector('[data-message-envoi]');
      if (!msg || msg.hidden || !gsap) return;
      gsap.timeline().to(recap, { scale: .97, duration: .25, ease: 'power2.in' })
        .to(recap.querySelector('.recap-logo'), { y: -8, duration: .3, yoyo: true, repeat: 1 }, '<')
        .to(recap, { scale: 1, duration: .5, ease: 'back.out(2)' });
      recap.style.borderTopColor = '#2E8B57';
    }, 0);
  });
  if (gsap && ST()) gsap.fromTo(recap, { y: 30 }, { y: 0, ease: 'none', scrollTrigger: { trigger: recap.closest('section'), start: 'top 85%', end: 'top 35%', scrub: .5 } });
}

/* ——— Ouverture de l'accueil ——— */
const UNE = '.une-titre, .une .surtitre, .une-intro, .une-actions, .une-info, .une-prix';
function arriveeUne(tl, t0) {
  if (!$('.une-titre')) return;
  tl.set('.une-titre', { opacity: 1 }, t0)
    .fromTo('.une-ligne', { yPercent: 70, clipPath: 'inset(0% -5% 100% -5%)' }, { yPercent: 0, clipPath: 'inset(-25% -5% -25% -5%)', duration: .95, stagger: .1, ease: 'power3.out' }, t0)
    .fromTo('.une .surtitre, .une-intro, .une-actions, .une-info, .une-prix', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: .6, stagger: .08, ease: 'power3.out' }, t0 + .2);
}

demarrer({
  preparer() {
    refletChrome();
    delaiDevis();
    horloge();
    flotte();
    ondeBoulogne();
    filets();
    trajetFastTrack();
    selecteurPassagers();
    rendezVousAllumes();
    devis();
  },
  /* Intro (moins de 3 s) : un filet platine se trace sous le logo, la ligne apparaît, le logo glisse jusqu'à
     l'objet d'ouverture de la page (versObjet) et le panneau s'ouvre en cercle depuis lui. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-trait', { scaleX: 0 }, { scaleX: 1, duration: .6 }, .05)
      .fromTo('.ouverture-reflet', { xPercent: -100 }, { xPercent: 100, duration: .9, ease: 'power2.inOut' }, .1)
      .to('.ouverture-ligne, .ouverture-trait', { opacity: 0, duration: .3 }, .85);
    versObjet(tl, { a: 1.0 });
    arriveeUne(tl, 1.5);
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    gsap.set(UNE, { opacity: 1, clearProps: 'transform' });
    gsap.set('.une-ligne', { clearProps: 'transform,clipPath' });
  },
  arrivee() {
    if (!gsap) return;
    const tl = gsap.timeline();
    arriveeUne(tl, .15);
  },
});

