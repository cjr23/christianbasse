/* ------------------------------------------------------------------
   À MODIFIER : les liens et les produits de Christiane.
   Pour changer son portrait, remplacez le fichier photo.jpg.
   ------------------------------------------------------------------ */
// La boutique de Christiane : les affiches 3D et les cartes de produits y mènent aussi.
const BOUTIQUE = "https://www.chogangroupspa.com/referral/CHR4A57CE/FR";

// Numéro WhatsApp Business qui reçoit les demandes (indicatif du pays, sans + ni espaces).
const WHATSAPP = "33662695606";

// Ouvre une discussion WhatsApp avec un message déjà écrit.
const ecrire = (message) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

// place : "haut" (gros boutons), "reseaux" (sous les boutons), "contact" (sous les réseaux) ou "equipe" (bloc bleu)
// icone : whatsapp, boutique, equipe, instagram, facebook, telephone ou mail
const LIENS = [
  { place: "haut", icone: "whatsapp", nom: "Commander sur WhatsApp", url: ecrire("Bonjour Christiane, je suis intéressé(e) par vos produits Chogan. Pouvons-nous en discuter ?"), plein: true },
  { place: "haut", icone: "boutique", nom: "Boutique Chogan", url: BOUTIQUE },
  { place: "haut", icone: "equipe", nom: "Devenir consultant(e)", url: "https://www.chogangroupspa.com/registration_consultant/CHR4A57CE" },
  { place: "reseaux", icone: "instagram", nom: "Instagram", url: "https://www.instagram.com/christianebasse" },
  { place: "reseaux", icone: "facebook", nom: "Facebook", url: "https://www.facebook.com/share/1AbCP5Vys5/" },
  { place: "contact", icone: "telephone", nom: "+33 6 62 69 56 06", url: "tel:+33662695606" },
  { place: "contact", icone: "mail", nom: "christianebasse26@outlook.fr", url: "mailto:christianebasse26@outlook.fr" },
  { place: "equipe", icone: "equipe", nom: "Devenir consultant(e)", url: "https://www.chogangroupspa.com/registration_consultant/CHR4A57CE", plein: true }
];

// Les gammes. Pour changer une photo, remplacez le fichier ou son nom.
const GAMMES = [
  { nom: "Parfums femme", detail: "Extraits Olfazeta, floraux ou gourmands", photo: "vitrine/gamme-femme.webp" },
  { nom: "Parfums homme", detail: "Extraits Olfazeta, boisés ou épicés", photo: "vitrine/gamme-homme.webp" },
  { nom: "Recharges 15 ml", detail: "Le format à glisser dans le sac", photo: "vitrine/gamme-recharges.webp" },
  { nom: "Soins Aurodhea", detail: "Visage, corps, cheveux et solaires", photo: "soins.jpg" },
  { nom: "Maquillage", detail: "Yeux, teint, lèvres et ongles", photo: "maquillage.jpg" },
  { nom: "Maison Brilhome", detail: "Les produits d’entretien", photo: "maison.jpg" },
  { nom: "Bougies et ambiance", detail: "Bougies et parfums d’intérieur", photo: "vitrine/gamme-bougies.webp" },
  { nom: "Bien-être", detail: "Huiles Lolûm et compléments SuppleFit", photo: "complements.jpg" }
];

// Le carrousel 3D du haut de page. Les images sont dans le dossier vitrine.
const PRODUITS = [
  { nom: "N° 078, parfum homme", photo: "078.webp" },
  { nom: "N° 097, parfum femme", photo: "097.webp" },
  { nom: "N° 100U Mystic Woods, parfum unisexe", photo: "100u.webp" },
  { nom: "N° 141, parfum Olfazeta Luxury", photo: "141.webp" },
  { nom: "N° 031, parfum homme", photo: "031.webp" },
  { nom: "Mascara High Definition MoniAmori", photo: "mascara.webp" },
  { nom: "N° 066, parfum homme", photo: "066.webp" },
  { nom: "N° 010, extrait de parfum", photo: "010.webp" },
  { nom: "N° 037, parfum homme", photo: "037.webp" },
  { nom: "N° 082, parfum femme", photo: "082.webp" },
  { nom: "N° 054U Night Flower, extrait de parfum", photo: "054u.webp" },
  { nom: "Bougie parfumée Mélia", photo: "bougie-melia.webp" },
  { nom: "N° 157, extrait de parfum", photo: "157.webp" },
  { nom: "Parfums Olfazeta", photo: "olfazeta.webp" },
  { nom: "N° 016, extrait de parfum", photo: "016.webp" },
  { nom: "N° 147, extrait de parfum", photo: "147.webp" },
  { nom: "N° 094, extrait de parfum", photo: "094.webp" }
];

/* ------------------------------------------------------------------ */

const ICONES = {
  telephone: '<path d="M6 3.500h3l1.500 4.500-2 1.500a11 11 0 0 0 6 6l1.500-2 4.500 1.500v3a2.500 2.500 0 0 1-2.700 2.500A16.500 16.500 0 0 1 3.500 6.200 2.500 2.500 0 0 1 6 3.500z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.500"/><path d="M3.500 7.500l8.500 6 8.500-6"/>',
  whatsapp: '<path d="M3.5 20.5l1.3-4.4A8.5 8.5 0 1 1 8 19.3z"/><path d="M9 8.2c-.4 3.6 3.200 7.300 6.800 6.900l.6-1.900-2.200-1-1 .9a5 5 0 0 1-2.200-2.200l.9-1-1-2.200z"/>',
  instagram: '<rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M16.900 7.100h.01"/>',
  boutique: '<path d="M5 8h14l1 12.500H4z"/><path d="M8.500 10.500V7a3.500 3.500 0 0 1 7 0v3.500"/>',
  equipe: '<circle cx="10" cy="8" r="4"/><path d="M3 20.500a7 7 0 0 1 14 0"/><path d="M19 8v6M16 11h6"/>',
  facebook: '<rect x="3.500" y="3.500" width="17" height="17" rx="5"/><path d="M12.500 20.500V11a2.500 2.500 0 0 1 2.500-2.500h1M10 13h5.500"/>'
};

function creer(balise, classe, texte) {
  const element = document.createElement(balise);
  if (classe) element.className = classe;
  if (texte) element.textContent = texte;
  return element;
}

function creerLien(url, classe) {
  const lien = creer("a", classe);
  lien.href = url;
  if (url.startsWith("http")) {
    lien.target = "_blank";
    lien.rel = "noopener noreferrer";
  }
  return lien;
}

function remplir(lien, icone, nom) {
  lien.innerHTML =
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[icone]}</svg>`;
  lien.append(creer("span", "", nom));
}

function ajouter(liste, contenu, avant = null) {
  const ligne = creer("li");
  ligne.append(contenu);
  liste.insertBefore(ligne, avant);
}

const boutonPartager = document.getElementById("partager");

for (const { place, icone, nom, url, plein } of LIENS) {
  const reseau = place === "reseaux" || place === "contact";
  const lien = creerLien(url, reseau ? "reseau" : plein ? "bouton plein" : "bouton");
  remplir(lien, icone, nom);
  // « Partager » reste en dernier dans la ligne des réseaux.
  ajouter(document.getElementById(`liens-${place}`), lien, place === "reseaux" ? boutonPartager.parentElement : null);
}

for (const { nom, detail, photo } of GAMMES) {
  const carte = creer("div", "famille");
  const cadre = creer("div", "photo");
  const image = creer("img");
  image.alt = "";
  image.src = photo;
  cadre.append(image);
  const texte = creer("div", "texte");
  // Le lien du titre couvre toute la carte et ouvre la boutique ; le bouton ouvre WhatsApp.
  const titre = creer("strong");
  const boutique = creerLien(BOUTIQUE, "vers-boutique");
  boutique.textContent = nom;
  titre.append(boutique);
  const demande = creerLien(ecrire(`Bonjour Christiane, je suis intéressé(e) par vos produits Chogan : ${nom}. Pouvons-nous en discuter ?`), "demande");
  remplir(demande, "whatsapp", "Intéressé(e)");
  demande.setAttribute("aria-label", `Intéressé(e) par ${nom} : écrire à Christiane sur WhatsApp`);
  texte.append(titre, creer("span", "detail", detail), demande);
  carte.append(cadre, texte);
  ajouter(document.getElementById("gammes"), carte);
}

// Carrousel 3D : les affiches se déploient en éventail derrière celle de face.
// Les réglages par écran (--ecart, --suite, --angle, --recul) sont dans style.css.
function lancerCarrousel() {
  const scene = document.getElementById("scene");
  const anneau = document.getElementById("anneau");
  const legende = document.getElementById("legende");
  const commander = document.getElementById("commander");
  remplir(commander, "whatsapp", "Je suis intéressé(e)");
  const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const total = PRODUITS.length;

  const cartes = PRODUITS.map(({ nom, photo }, rang) => {
    const lien = creerLien(BOUTIQUE, "piece");
    lien.setAttribute("aria-label", `${nom} : ouvrir la boutique Chogan`);
    const image = creer("img");
    image.alt = "";
    image.src = `vitrine/${photo}`;
    const voile = creer("span", "voile");
    lien.append(image, voile);
    lien.addEventListener("click", (evenement) => {
      // Une carte de côté vient d'abord devant ; seule celle de face ouvre la boutique.
      if (glisse || rang !== devant) evenement.preventDefault();
      if (!glisse && rang !== devant) aller(ecart(rang, cible));
    });
    ajouter(anneau, lien);
    return { ligne: lien.parentElement, lien, voile };
  });

  let position = calme ? 0 : -5; // les affiches défilent à l'arrivée
  let cible = 0;
  let devant = -1;
  let reglages = {};
  let glisse = false;
  let depart = null;
  let trame = 0;
  let avant = 0;

  // Distance la plus courte, en nombre de cartes, entre une carte et une position.
  function ecart(rang, reference) {
    const brut = (((rang - reference) % total) + total) % total;
    return brut > total / 2 ? brut - total : brut;
  }

  function dessiner(instant) {
    trame = 0;
    // Même vitesse sur tous les appareils, rapides ou lents.
    const duree = Math.min(0.1, (instant - avant) / 1000);
    avant = instant;
    const reste = cible - position;
    position = calme || Math.abs(reste) < 0.001 ? cible : position + reste * (1 - Math.exp(-duree * (depart ? 26 : 4.7)));

    cartes.forEach(({ ligne, voile }, rang) => {
      const distance = ecart(rang, position);
      const loin = Math.abs(distance);
      const pres = Math.min(1, loin);
      const suite = Math.max(0, loin - 1);
      const cote = Math.sign(distance);
      const { largeur, ecart: premier, suite: suivantes, angle, recul } = reglages;
      const x = cote * largeur * (pres * premier + suite * suivantes);
      const z = -largeur * recul * (pres + suite * 0.55);
      ligne.style.visibility = loin > 4.2 ? "hidden" : "visible";
      ligne.style.transform =
        `translate(-50%, -50%) translate3d(${x}px, 0, ${z}px) rotateY(${-cote * pres * angle}deg)`;
      voile.style.opacity = Math.min(0.75, loin * 0.2);
    });

    const face = ((Math.round(position) % total) + total) % total;
    if (face !== devant) {
      devant = face;
      const { nom } = PRODUITS[face];
      legende.textContent = nom;
      commander.href = ecrire(`Bonjour Christiane, je suis intéressé(e) par ce produit Chogan : ${nom}. Est-il disponible ?`);
      commander.setAttribute("aria-label", `Je suis intéressé(e) par ${nom} : écrire à Christiane sur WhatsApp`);
      cartes.forEach(({ lien }, rang) => { 
        lien.tabIndex = rang === face ? 0 : -1;
        lien.classList.toggle("face", rang === face);
      });
    }
    if (position !== cible) demander();
  }

  function demander() {
    if (trame) return;
    trame = requestAnimationFrame(dessiner);
  }

  function mesurer() {
    const style = getComputedStyle(scene);
    const lire = (nom) => parseFloat(style.getPropertyValue(`--${nom}`));
    reglages = {
      largeur: anneau.clientHeight * 0.75,
      ecart: lire("ecart"),
      suite: lire("suite"),
      angle: lire("angle"),
      recul: lire("recul")
    };
    demander();
  }

  // La rotation automatique s'arrête dès que la personne prend la main.
  const minuterie = calme ? 0 : setInterval(() => {
    if (document.hidden || scene.matches(":hover")) return;
    cible += 1;
    demander();
  }, 3500);
  const arreter = () => clearInterval(minuterie);

  function aller(nombre) {
    arreter();
    cible = Math.round(cible) + nombre;
    demander();
  }

  document.getElementById("precedent").addEventListener("click", () => aller(-1));
  document.getElementById("suivant").addEventListener("click", () => aller(1));
  scene.addEventListener("focusin", arreter);
  scene.addEventListener("keydown", ({ key }) => {
    if (key === "ArrowLeft") aller(-1);
    if (key === "ArrowRight") aller(1);
  });

  anneau.addEventListener("dragstart", (evenement) => evenement.preventDefault());
  anneau.addEventListener("pointerdown", (evenement) => {
    if (evenement.button !== 0) return;
    arreter();
    glisse = false;
    depart = { x: evenement.clientX, cible };
  });
  addEventListener("pointermove", (evenement) => {
    if (!depart) return;
    const trajet = evenement.clientX - depart.x;
    if (Math.abs(trajet) > 6) glisse = true;
    if (!glisse) return;
    cible = depart.cible - trajet / (anneau.clientHeight * 0.5);
    demander();
  });
  for (const fin of ["pointerup", "pointercancel"]) {
    addEventListener(fin, () => {
      if (!depart) return;
      const mouvement = cible - depart.cible;
      // Un petit geste franc suffit pour passer à la carte suivante.
      cible = Math.abs(mouvement) > 0.15 && Math.abs(mouvement) < 0.5
        ? depart.cible + Math.sign(mouvement)
        : Math.round(cible);
      depart = null;
      demander();
    });
  }

  // À la souris, la scène s'incline légèrement vers le curseur.
  if (!calme && matchMedia("(hover: hover)").matches) {
    scene.addEventListener("pointermove", ({ clientX, clientY }) => {
      const cadre = scene.getBoundingClientRect();
      const [x, y] = [(clientX - cadre.left) / cadre.width - 0.5, (clientY - cadre.top) / cadre.height - 0.5];
      anneau.style.transform = `rotateX(${-y * 8}deg) rotateY(${x * 10}deg)`;
    });
    scene.addEventListener("pointerleave", () => { anneau.style.transform = ""; });
  }

  scene.hidden = false;
  new ResizeObserver(mesurer).observe(anneau);
  mesurer();
}

lancerCarrousel();

// Partage natif sur mobile, copie du lien ailleurs.
const statut = document.getElementById("statut");

boutonPartager.addEventListener("click", async () => {
  const url = location.href;
  if (navigator.share) {
    try {
      await navigator.share({ title: document.title, url });
      return;
    } catch (erreur) {
      if (erreur.name === "AbortError") return;
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    statut.textContent = "Lien copié.";
  } catch {
    statut.textContent = `Copiez ce lien : ${url}`;
  }
});
