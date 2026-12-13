// TP3 · Partie A : la page de connexion

// ---------- Étape 1 : préparer le script ----------
const formulaire = document.querySelector("#formulaire");
const champUsername = document.querySelector("#username");
const champPassword = document.querySelector("#password");
const erreurPassword = document.querySelector("#erreur-password");
const bouton = document.querySelector("#bouton");
const message = document.querySelector("#message");

const MOT_DE_PASSE = "javascript2026";

// Renvoie true si le mot de passe contient au moins 8 caractères
const longueurValide = password => password.length >= 8;

// ---------- Étape 2 : validation du mot de passe en direct ----------
champPassword.addEventListener("input", () => {
  if (longueurValide(champPassword.value)) {
    erreurPassword.textContent = "";
  } else {
    erreurPassword.textContent = "Le mot de passe doit contenir au moins 8 caractères.";
  }
});

// ---------- Étape 3 : vérifier la saisie avec throw ----------
function verifierSaisie(username, password) {
  if (username === "" || password === "") {
    throw new Error("Veuillez remplir tous les champs.");
  }
  if (!longueurValide(password)) {
    throw new Error("Le mot de passe doit contenir au moins 8 caractères.");
  }
}

// ---------- Bonus : fonction attendre(ms) ----------
const attendre = ms => new Promise(resolve => setTimeout(resolve, ms));

// ---------- Étape 4 : simuler le serveur avec une Promise ----------
// (version bonus : on utilise attendre() à la place de setTimeout)
async function verifierConnexion(username, password) {
  await attendre(1500); // le "serveur" met 1,5 s à répondre
  if (password !== MOT_DE_PASSE) {
    throw new Error("Nom d'utilisateur ou mot de passe incorrect.");
  }
  // sinon la Promise est résolue
}

// ---------- Étape 5 : se connecter avec async / await ----------
formulaire.addEventListener("submit", async e => {
  e.preventDefault(); // empêche le rechargement de la page
  message.textContent = "";

  const username = champUsername.value.trim();
  const password = champPassword.value;

  try {
    verifierSaisie(username, password);
    bouton.disabled = true;
    bouton.textContent = "Connexion…";

    await verifierConnexion(username, password);

    // Connexion réussie : on passe le nom dans l'URL
    window.location.href = `todo.html?username=${encodeURIComponent(username)}`;
  } catch (erreur) {
    message.textContent = erreur.message;
  } finally {
    bouton.disabled = false;
    bouton.textContent = "Se connecter";
  }
});
