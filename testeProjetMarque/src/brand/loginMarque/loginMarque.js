// src/pages/loginMarque/loginMarque.js

const LoginMarque = () => `
    <div class="container-marque">
        <!-- GAUCHE : IMAGE & AMBIANCE -->
        <div class="left-marque">
            <div class="left-overlay-marque"></div>
            <div class="left-quote-marque">
                <span class="quote-line1">Heureux de vous revoir</span>
                <span class="quote-line2">parmi l'élite de la mode.</span>
            </div>
        </div>

        <!-- DROITE : FORMULAIRE DE CONNEXION -->
        <div class="right-marque">
            <a href="#/brand/intro" class="logo-link-marque">
                <h1 class="titre-logo-marque">
                    <span class="model-marque">MODEL</span>
                    <span class="face-marque">FACE</span>
                </h1>
            </a>
            <div class="ligne-marque"></div>
            <div class="after-title-marque">ESPACE PROFESSIONNEL</div>
            
            <span class="step-title" style="text-align: center; margin-bottom: 2rem;">Connexion</span>

            <form class="form-marque" id="formLoginMarque" onsubmit="return false;">
                <div class="field-group-marque">
                    <label>E-MAIL PROFESSIONNEL</label>
                    <div class="input-wrapper-marque">
                        <input type="email" id="login-email" placeholder="contact@votre-marque.com" required>
                    </div>
                </div>

                <div class="field-group-marque">
                    <label>MOT DE PASSE</label>
                    <div class="input-wrapper-marque">
                        <input type="password" id="login-mdp" placeholder="Votre mot de passe" required>
                    </div>
                </div>

                <div class="nav-buttons-marque" style="margin-top: 2rem;">
                    <button type="button" class="btn-next-marque" id="btn-connexion-marque" style="width: 100%;">
                        SE CONNECTER
                    </button>
                </div>
            </form>

            <div style="margin-top: 2rem; text-align: center; font-size: 0.75rem; color: var(--texte-muted);">
                Pas encore de compte ? 
                <a href="#/brand/registerMarque" style="color: var(--or-clair); text-decoration: none; font-weight: 600;">S'inscrire en tant que marque</a>
            </div>
        </div>
    </div>
`;

LoginMarque.afterRender = () => {
    console.log("✅ Page de Connexion Marque chargée");

    const btnConnexion = document.querySelector("#btn-connexion-marque");

    btnConnexion?.addEventListener("click", (event) => {
        event.preventDefault();
        
        const email = document.getElementById("login-email").value.trim();
        const mdp = document.getElementById("login-mdp").value;

        if (!email || !mdp) {
            alert("Veuillez remplir tous les champs.");
            return;
        }

        // ✅ SIMULATION DE CONNEXION (sans json-server)
        // On crée une marque fictive pour simuler la connexion
        const marqueFictive = {
            id: 1,
            nomMarque: "Maison Dior",
            email: email,
            secteur: "luxe",
            contactPrenom: "Utilisateur"
        };

        console.log("🔐 Connexion simulée avec :", marqueFictive);
        
        // Sauvegarder dans sessionStorage (pour que la sidebar affiche le nom)
        sessionStorage.setItem("marqueConnectee", JSON.stringify(marqueFictive));
        
        alert(`Bienvenue ${marqueFictive.nomMarque} ! Connexion réussie.`);
        
        // Redirection vers le dashboard
        window.location.hash = "/brand/dashboard";
    });
};

export default LoginMarque;