// TP3 · Partie B : la liste de tâches

// ---------- Sélection des éléments ----------
const titreBienvenue = document.querySelector("#bienvenue");
const formTache = document.querySelector("#form-tache");
const champTache = document.querySelector("#nouvelle-tache");
const message = document.querySelector("#message");
const chargement = document.querySelector("#chargement");
const liste = document.querySelector("#liste");
const compteur = document.querySelector("#compteur");
const boutonsFiltre = document.querySelectorAll(".filtre");
const lienDeconnexion = document.querySelector("#deconnexion");

// ---------- Étape 6 : accueillir l'utilisateur ----------
const urlParams = new URLSearchParams(window.location.search);
const username = urlParams.get("username");

if (!username) {
  // Pas de nom : retour à la page de connexion
  window.location.href = "login.html";
} else {
  titreBienvenue.textContent = `Bienvenue, ${username} !`;
}

// ---------- Variables d'état ----------
let taches = [];
let filtreActuel = "toutes"; // toutes | afaire | terminees

// Affiche un message ; erreur = true -> texte en rouge
function afficherMessage(texte, erreur = false) {
  message.textContent = texte;
  message.classList.toggle("erreur", erreur);
}

// ---------- Étape 7 : charger les tâches avec fetch ----------
async function chargerTaches() {
  try {
    const reponse = await fetch("data/taches.json");
    if (!reponse.ok) {
      throw new Error(`Erreur HTTP ${reponse.status}`);
    }
    taches = await reponse.json();
    afficherTaches();
  } catch (erreur) {
    afficherMessage("Impossible de charger les tâches.", true);
  } finally {
    chargement.hidden = true;
  }
}

// ---------- Étapes 8, 11, 12 : afficher les tâches ----------
function afficherTaches() {
  liste.innerHTML = "";

  // Étape 12 : on ne garde que les tâches du filtre choisi
  const aAfficher = taches.filter(t => {
    if (filtreActuel === "afaire") return !t.terminee;
    if (filtreActuel === "terminees") return t.terminee;
    return true;
  });

  aAfficher.forEach(tache => {
    const li = document.createElement("li");

    const caseACocher = document.createElement("input");
    caseACocher.type = "checkbox";
    caseACocher.checked = tache.terminee;
    // l'index dans le tableau complet (utile pour l'étape 10)
    caseACocher.dataset.index = taches.indexOf(tache);

    const span = document.createElement("span");
    span.textContent = tache.texte;

    if (tache.terminee) {
      li.classList.add("terminee");
    }

    li.append(caseACocher, span);
    liste.append(li);
  });

  // Étape 11 : compteur avec reduce
  const nbTerminees = taches.reduce((total, t) => total + (t.terminee ? 1 : 0), 0);
  compteur.textContent = `${nbTerminees} tâche(s) terminée(s) sur ${taches.length}`;
}

// ---------- Étape 9 : ajouter une tâche ----------
let minuteurMessage; // pour ne pas effacer un message trop tôt

formTache.addEventListener("submit", e => {
  e.preventDefault();
  const texte = champTache.value.trim();

  if (texte === "") return; // champ vide : rien à faire

  const existe = taches.find(t => t.texte.toUpperCase() === texte.toUpperCase());
  if (existe) {
    afficherMessage("Cette tâche existe déjà.", true);
    return;
  }

  taches.push({ texte: texte, terminee: false });
  champTache.value = "";
  afficherTaches();

  afficherMessage("Tâche ajoutée ✔");
  clearTimeout(minuteurMessage);
  minuteurMessage = setTimeout(() => afficherMessage(""), 2000);
});

// ---------- Étape 10 : cocher une tâche (délégation) ----------
liste.addEventListener("change", e => {
  if (e.target.type === "checkbox") {
    const index = Number(e.target.dataset.index);
    taches[index].terminee = e.target.checked;
    afficherTaches();
  }
});

// ---------- Étape 12 : filtrer les tâches ----------
boutonsFiltre.forEach(btn => {
  btn.addEventListener("click", () => {
    filtreActuel = btn.dataset.filtre;
    boutonsFiltre.forEach(b => b.classList.remove("actif"));
    btn.classList.add("actif");
    afficherTaches();
  });
});

// ---------- Bonus : supprimer les tâches terminées ----------
const boutonSupprimer = document.createElement("button");
boutonSupprimer.type = "button";
boutonSupprimer.textContent = "Supprimer les tâches terminées";
boutonSupprimer.addEventListener("click", () => {
  taches = taches.filter(t => !t.terminee); // on garde les tâches à faire
  afficherTaches();
});
compteur.after(boutonSupprimer);

// ---------- Bonus : déconnexion ----------
lienDeconnexion.addEventListener("click", e => {
  e.preventDefault();
  titreBienvenue.textContent = `À bientôt, ${username} !`;
  setTimeout(() => {
    window.location.href = "login.html";
  }, 1000);
});

// ---------- Lancement ----------
chargerTaches();
