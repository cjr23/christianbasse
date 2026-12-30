/* ------------------------------------------------------------------
   À MODIFIER : les liens et les produits de Christiane.
   Pour changer son portrait, remplacez le fichier photo.jpg.
   ------------------------------------------------------------------ */
// place : "haut" (gros boutons), "reseaux" (sous les boutons) ou "equipe" (bloc bleu)
// icone : whatsapp, boutique, equipe, instagram ou facebook
const LIENS = [
  { place: "haut", icone: "whatsapp", nom: "Voir le catalogue WhatsApp", url: "https://wa.me/c/33662695606", plein: true },
  { place: "haut", icone: "boutique", nom: "Boutique Chogan", url: "https://www.chogangroupspa.com/referral/CHR4A57CE/FR" },
  { place: "haut", icone: "equipe", nom: "Devenir consultant(e)", url: "https://www.chogangroupspa.com/registration_consultant/CHR4A57CE" },
  { place: "reseaux", icone: "instagram", nom: "Instagram", url: "https://www.instagram.com/christianebasse" },
  { place: "reseaux", icone: "facebook", nom: "Facebook", url: "https://www.facebook.com/share/1AbCP5Vys5/" },
  { place: "equipe", icone: "equipe", nom: "Devenir consultant(e)", url: "https://www.chogangroupspa.com/registration_consultant/CHR4A57CE", plein: true }
];

// Numéro qui reçoit les demandes de la vitrine (indicatif du pays, sans + ni espaces).
const WHATSAPP = "33662695606";

// Pour changer une photo, remplacez le fichier ou son nom. La première famille est mise en avant.
const UNIVERS = [
  { nom: "Parfums", detail: "Femme et homme, recharges 15 ml et étuis de poche", photo: "parfums.jpg" },
  { nom: "Soins", detail: "Visage, corps, cheveux et solaires", photo: "soins.jpg" },
  { nom: "Maquillage", detail: "Yeux, visage, lèvres et ongles", photo: "maquillage.jpg" },
  { nom: "Maison", detail: "Entretien, bougies et parfums d’ambiance", photo: "maison.jpg" },
  { nom: "Compléments alimentaires", detail: "Gels, gélules et aloe vera à boire", photo: "complements.jpg" }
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
  lien.target = "_blank";
  lien.rel = "noopener noreferrer";
  return lien;
}

function ajouter(liste, contenu, avant = null) {
  const ligne = creer("li");
  ligne.append(contenu);
  liste.insertBefore(ligne, avant);
}

const boutonPartager = document.getElementById("partager");

for (const { place, icone, nom, url, plein } of LIENS) {
  const reseau = place === "reseaux";
  const lien = creerLien(url, reseau ? "reseau" : plein ? "bouton plein" : "bouton");
  lien.innerHTML =
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[icone]}</svg>`;
  lien.append(creer("span", "", nom));
  // « Partager » reste en dernier dans la ligne des réseaux.
  ajouter(document.getElementById(`liens-${place}`), lien, reseau ? boutonPartager.parentElement : null);
}

UNIVERS.forEach(({ nom, detail, photo }, rang) => {
  const message = `Bonjour Christiane, je m'intéresse à cette famille de produits Chogan : ${nom}.`;
  const carte = creerLien(
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`,
    rang === 0 ? "famille vedette" : "famille"
  );
  const cadre = creer("div", "photo");
  const image = creer("img");
  image.alt = "";
  image.src = photo;
  cadre.append(image);
  const texte = creer("div", "texte");
  texte.append(creer("strong", "", nom), creer("span", "detail", detail));
  carte.append(cadre, texte);
  ajouter(document.getElementById("univers"), carte);
});

// Carrousel 3D : les produits sont posés sur un anneau qui tourne.
function lancerCarrousel() {
  const scene = document.getElementById("scene");
  const anneau = document.getElementById("anneau");
  const legende = document.getElementById("legende");
  const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const total = PRODUITS.length;
  const pas = (2 * Math.PI) / total;

  const cartes = PRODUITS.map(({ nom, photo }, rang) => {
    const message = `Bonjour Christiane, je m'intéresse à ce produit Chogan : ${nom}.`;
    const lien = creerLien(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, "piece");
    lien.setAttribute("aria-label", `${nom} : m’écrire sur WhatsApp`);
    const image = creer("img");
    image.alt = "";
    image.src = `vitrine/${photo}`;
    const voile = creer("span", "voile");
    lien.append(image, voile);
    lien.addEventListener("click", (evenement) => {
      // Une carte de côté vient d'abord devant ; seule celle de face ouvre WhatsApp.
      if (glisse || rang !== devant) evenement.preventDefault();
      if (!glisse && rang !== devant) aller(ecart(rang, cible));
    });
    ajouter(anneau, lien);
    return { ligne: lien.parentElement, lien, voile };
  });

  let position = calme ? 0 : -5; // l'anneau arrive en tournant
  let cible = 0;
  let devant = -1;
  let rayon = 0;
  let glisse = false;
  let depart = null;
  let trame = 0;

  // Distance la plus courte, en nombre de cartes, entre une carte et une position.
  function ecart(rang, reference) {
    const brut = (((rang - reference) % total) + total) % total;
    return brut > total / 2 ? brut - total : brut;
  }

  function dessiner() {
    trame = 0;
    const reste = cible - position;
    position = calme || Math.abs(reste) < 0.001 ? cible : position + reste * (depart ? 0.35 : 0.075);

    cartes.forEach(({ ligne, voile }, rang) => {
      const distance = ecart(rang, position);
      const loin = Math.abs(distance);
      const avance = Math.max(0, 1 - loin) * rayon * 0.05;
      ligne.style.visibility = loin > 4.2 ? "hidden" : "visible";
      ligne.style.transform =
        `translate(-50%, -50%) translateZ(${-rayon}px) rotateY(${distance * pas}rad) translateZ(${rayon + avance}px)`;
      voile.style.opacity = Math.min(0.8, loin * 0.24);
    });

    const face = ((Math.round(position) % total) + total) % total;
    if (face !== devant) {
      devant = face;
      legende.textContent = PRODUITS[face].nom;
      cartes.forEach(({ lien }, rang) => { lien.tabIndex = rang === face ? 0 : -1; });
    }
    if (position !== cible) demander();
  }

  function demander() {
    if (!trame) trame = requestAnimationFrame(dessiner);
  }

  function mesurer() {
    // Écart entre deux cartes voisines : un peu plus que la largeur d'une affiche.
    rayon = (anneau.clientHeight * 0.82) / pas;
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
    cible = depart.cible - trajet / (anneau.clientHeight * 0.6);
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
