/* ------------------------------------------------------------------
   À MODIFIER : la photo, les liens et les produits de Christiane.
   ------------------------------------------------------------------ */
const PHOTO = "photo.jpg"; // fichier de ce dossier ; vide = initiales CB

// place : "haut" (gros boutons), "reseaux" (sous les boutons) ou "equipe" (bande verte)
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
  carte.append(cadre, creer("strong", "", nom), creer("span", "detail", detail));
  ajouter(document.getElementById("univers"), carte);
});

// La photo ne remplace les initiales que si elle se charge correctement.
if (PHOTO) {
  const photo = document.getElementById("photo");
  photo.addEventListener("load", () => {
    photo.setAttribute("visibility", "visible");
    document.querySelector(".flacon").setAttribute("aria-label", "Photo de Christiane Basse");
  });
  photo.setAttribute("href", PHOTO);
}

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
