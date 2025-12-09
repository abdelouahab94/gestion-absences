// Demo simple de "login" côté client
// (Pas de vraie base de données, juste une vérification basique)

const form = document.getElementById("loginForm");
const message = document.getElementById("message");

// Tu peux changer ces identifiants de test
const DEMO_USERNAME = "admin";
const DEMO_PASSWORD = "1234";

form.addEventListener("submit", function (event) {
    event.preventDefault(); // Empêche l'envoi réel du formulaire

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    // Reset message
    message.textContent = "";
    message.className = "message";

    if (!username || !password) {
        message.textContent = "Veuillez remplir tous les champs.";
        message.classList.add("error");
        return;
    }

    // Vérification très simple (pour la démo)
    if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
        message.textContent = "Connexion réussie ! (démo)";
        message.classList.add("success");

        // Exemple : redirection après 1 seconde (à adapter plus tard)
        // setTimeout(() => {
        //     window.location.href = "dashboard.html";
        // }, 1000);
    } else {
        message.textContent = "Nom d'utilisateur ou mot de passe incorrect.";
        message.classList.add("error");
    }
});
