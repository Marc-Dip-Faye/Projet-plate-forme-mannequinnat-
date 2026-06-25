// src/pages/choix/choix.js

const Choix = () => {
    // On détecte si on est en mode connexion ou inscription
    const isLogin = window.location.hash === "#/choix-login";
    
    // On adapte les textes
    const title = isLogin ? "HEUREUX DE VOUS REVOIR" : "CRÉER VOTRE COMPTE";
    const subtitle = isLogin ? "Sélectionnez votre espace pour vous connecter" : "Sélectionnez votre profil pour commencer l'aventure";
    
    // On adapte les destinations des boutons
    const targetMarque = isLogin
    ? "/brand/loginMarque"
    : "/brand/registerMarque"; // si cette route existe
    const footerTarget = isLogin ? "/choix-register" : "/choix-login";
    const footerLinkText = isLogin ? "S'inscrire" : "Se connecter";
    const footerText = isLogin ? "Pas encore de compte ?" : "Déjà un compte ?";

    return `
    <div class="container-choix">
        <div class="choix-header">
            <a href="#/" class="logo-link-choix">
                <h1 class="titre-logo-choix">
                    <span class="model-choix">MODEL</span>
                    <span class="face-choix">FACE</span>
                </h1>
            </a>
            <div class="ligne-choix"></div>
            <h2 id="choix-title">${title}</h2>
            <p id="choix-subtitle">${subtitle}</p>
        </div>

        <div class="choix-cards">
            <!-- Carte Mannequin (DÉSACTIVÉE POUR L'INSTANT) -->
            <div class="choice-card" style="opacity: 0.4; pointer-events: none; position: relative;">
                <div style="position: absolute; top: 1rem; right: 1rem; background: var(--texte-muted); color: var(--noir); padding: 0.3rem 0.8rem; font-size: 0.6rem; letter-spacing: 0.1em; font-weight: 600; z-index: 10;">BIENTÔT</div>
                <div class="choice-image" style="background-image: url('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=80');"></div>
                <div class="choice-content">
                    <h3>MANNEQUIN</h3>
                    <p>Faites décoller votre carrière et connectez-vous avec les plus grandes marques.</p>
                    <button class="btn-choix">ESPACE MANNEQUIN</button>
                </div>
            </div>

            <!-- Carte Marque (ACTIVE) -->
            <div class="choice-card">
                <div class="choice-image" style="background-image: url('https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&q=80');"></div>
                <div class="choice-content">
                    <h3>MARQUE</h3>
                    <p>${isLogin ? "Accédez à votre tableau de bord et gérez vos recrutements." : "Trouvez les talents uniques qui incarnent parfaitement la vision de votre maison."}</p>
                    <button class="btn-choix" onclick="window.location.hash = '${targetMarque}'">
                        ${isLogin ? "ESPACE MARQUE" : "JE SUIS UNE MARQUE"}
                    </button>
                </div>
            </div>
        </div>

        <div class="choix-footer">
            <span>${footerText}</span>
            <a href="#${footerTarget}">${footerLinkText}</a>
        </div>
    </div>
    `;
};

Choix.afterRender = () => {
    console.log("✅ Page de choix chargée :", window.location.hash);
};

export default Choix;