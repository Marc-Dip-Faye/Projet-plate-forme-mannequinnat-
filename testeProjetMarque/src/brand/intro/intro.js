// src/pages/Intro/Intro.js
const Intro = () => `
    <div class="container-index">
 
  <!-- HEADER -->
  <header>
    <div class="logo">
      <span class="model">MODEL</span><span class="face">FACE</span>
    </div>
    <nav>
      <ul>
        <li><a href="#" class="nav-link active" data-route="/">ACCUEIL</a></li>
        <li><a href="#" class="nav-link" data-route="/decouvrir">DÉCOUVRIR</a></li>
        <li><a href="#" class="nav-link" data-route="/agences">AGENCES</a></li>
        <li><a href="#" class="nav-link" data-route="/a-propos">À PROPOS</a></li>
        <li><a href="#" class="nav-link" data-route="/contact">CONTACT</a></li>
      </ul>
    </nav>
    <div class="contain-connexion-index">
      <div class="connexion-index" style="cursor:pointer;">SE CONNECTER</div>
      <div class="inscription-index" style="cursor:pointer;">S'INSCRIRE</div>
    </div>
  </header>
 
  <main>
 
    <!-- BANNIÈRE -->
    <div class="baniere">
      <div class="left-index"></div>
      <div class="right-index">
        <div class="right-eyebrow">LÀ OÙ LES TALENTS</div>
        <h1 class="right-titre">PRENNENT VIE</h1>
        <div class="ligne"></div>
        <div class="contain-texte">
          <article>ModelFace est la plateforme qui connecte les mannequins, les agents et les professionnels de la mode.</article>
        </div>
        <div class="container-btn-index">
          <div class="decouvrir">DÉCOUVRIR</div>
          <div class="rejoindre">REJOINDRE MODELFACE</div>
        </div>
      </div>
    </div>
 
    <!-- STATS -->
    <div class="potenciel">
      <div class="stat-bloc">
        <div class="stat-chiffre">5K +</div>
        <span class="stat-label">MANNEQUINS</span>
      </div>
      <div class="stat-bloc">
        <div class="stat-chiffre">300K +</div>
        <span class="stat-label">AGENCES</span>
      </div>
      <div class="stat-bloc">
        <div class="stat-chiffre">2K +</div>
        <span class="stat-label">OFFRES</span>
      </div>
      <div class="stat-bloc">
        <div class="stat-chiffre">50 +</div>
        <span class="stat-label">PAYS</span>
      </div>
    </div>
 
    <!-- SLIDER -->
    <div class="slider">
      <div class="slider-eyebrow">DÉCOUVREZ LES TALENTS</div>
      <div class="container-photos-index">
        <div class="photos-index">
          <div class="photo1"></div>
          <div class="photo2"></div>
          <div class="photo3"></div>
          <div class="photo4"></div>
          <div class="photo5"></div>
          <div class="photo1"></div>
          <div class="photo2"></div>
          <div class="photo3"></div>
          <div class="photo4"></div>
          <div class="photo5"></div>
          <div class="photo1"></div>
          <div class="photo2"></div>
          <div class="photo3"></div>
          <div class="photo4"></div>
          <div class="photo5"></div>
          <div class="photo1"></div>
          <div class="photo2"></div>
          <div class="photo3"></div>
          <div class="photo4"></div>
          <div class="photo5"></div>
        </div>
      </div>
    </div>
 
    <!-- TALENTS À LA UNE -->
    <div class="container-index-talent">
      <div class="container-index-talent-left">
        <div class="texte1">TALENTS À LA UNE</div>
        <h2 class="gros-texte1">LES TALENTS<br>QUI FONT PARLER<br>D'EUX</h2>
        <p class="descrption-index">Découvrez les mannequins les plus remarqués<br>cette semaine par les marques et recruteurs.</p>
        <div class="btn-index-voirTalent">VOIR TOUS LES TALENTS</div>
      </div>
      <div class="container-index-talent-right">
        <div class="talent-card">
          <img src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=500&q=80" alt="Talent 1">
          <div class="talent-overlay">
            <span class="talent-nom">Léa Martin</span>
            <span class="talent-info">Paris · 25 ans</span>
          </div>
        </div>
        <div class="talent-card">
          <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&q=80" alt="Talent 2">
          <div class="talent-overlay">
            <span class="talent-nom">Awa Ndiaye</span>
            <span class="talent-info">Dakar · 22 ans</span>
          </div>
        </div>
      </div>
    </div>
 
    <!-- ÉVÉNEMENT / PUB -->
    <div class="container-pub-index">
      <div class="container-pub-right">
        <video autoplay muted loop playsinline>
          <source src="videos/Summer 2025 _ Milan Fashion Week - 4K.mp4" type="video/mp4">
          <!-- Fallback image si pas de vidéo -->
        </video>
        <div class="video-fallback"></div>
      </div>
      <div class="container-pub-left">
        <div class="texte2">ÉVÉNEMENT EXCLUSIF</div>
        <h2 class="gros-text2-index">RECRUTEMENT<br>INTERNATIONAL</h2>
        <p class="dexcription2-index">ModelFace organise un casting exceptionnel<br>à la recherche des nouveaux visages de demain.</p>
        <div class="date-casting-index">
          <div class="container-date-lieu">
            <div class="date-index">15 – 17 JUIN 2025</div>
            <div class="lieu-index">DAKAR, SÉNÉGAL</div>
          </div>
          <div class="btn-enSavoirPlus-index">EN SAVOIR PLUS</div>
        </div>
      </div>
    </div>
 
    <!-- BAS DE PAGE / CTA -->
    <div class="container-bas-index">
      <div class="logo bas-logo">
        <span class="model">MODEL</span><span class="face">FACE</span>
      </div>
      <div class="ligne bas-ligne"></div>
      <div class="bas-cta">
        <span class="bas-cta-ligne1">Votre talent</span>
        <span class="bas-cta-ligne2">peut tout changer</span>
        <span class="bas-cta-ligne3">inscrivez-vous maintenant</span>
      </div>
    </div>
 
  </main>
 
  <!-- FOOTER -->
  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-brand">
        <div class="footer-logo">
          <span class="model">MODEL</span><span class="face">FACE</span>
        </div>
        <p>La plateforme qui connecte les mannequins, les agences et les professionnels de la mode à travers le monde.</p>
      </div>
      <div class="footer-links">
        <div class="footer-column">
          <h4>Plateforme</h4>
          <a href="">Découvrir</a>
          <a href="">Agences</a>
          <a href="">Offres</a>
          <a href="">Castings</a>
        </div>
        <div class="footer-column">
          <h4>Compagnie</h4>
          <a href="">À propos</a>
          <a href="">Contact</a>
          <a href="">Presse</a>
          <a href="">Carrières</a>
        </div>
        <div class="footer-column">
          <h4>Suivez-nous</h4>
          <div class="footer-social">
            <a href="" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
            </a>
            <a href="" aria-label="TikTok">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
            </a>
            <a href="" aria-label="LinkedIn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2" width="20" height="20" rx="4"/><path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 0 1 4 0v4M11 10v7"/></svg>
            </a>
          </div>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2025 ModelFace. Tous droits réservés.</span>
      <span>Politique de confidentialité · Mentions légales</span>
    </div>
  </footer>
`;

Intro.afterRender = () => {

    const navList = document.querySelector('nav ul');
    
    if (navList) {
        navList.addEventListener('click', (e) => {
            // Trouver le lien <a> le plus proche de l'élément cliqué
            const link = e.target.closest('.nav-link');
            
            // Si on a bien cliqué sur un lien de navigation
            if (link) {
                // 1. Empêcher le comportement par défaut du navigateur (pas de rechargement)
                e.preventDefault();
                
                // 2. Récupérer la route depuis l'attribut data-route
                const route = link.getAttribute('data-route');
                
                // 3. Changer le hash de l'URL (cela déclenche ton routeur sans recharger la page)
                window.location.hash = route;
                
                // 4. Mettre à jour visuellement la classe 'active'
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        });
    }

    // ==========================================
    // 2. LE RESTE DE TON CODE AFTERRENDER (Déconnexion, etc.)
    // ==========================================
    const btnLogout = document.getElementById("btn-logout");
    if (btnLogout) {
        btnLogout.addEventListener("click", (e) => {
            e.preventDefault();
            sessionStorage.removeItem("marqueConnectee");
            window.location.hash = "/";
            window.location.reload();
        });
    }


    const connexionBtn = document.querySelector(".connexion-index");
    const inscriptionBtn = document.querySelector(".inscription-index");
    const decouvrirBtn = document.querySelector(".decouvrir");

    // 1. Vérifier si une marque est déjà connectée
    const marqueConnectee = sessionStorage.getItem("marqueConnectee");

    if (marqueConnectee) {
        const marque = JSON.parse(marqueConnectee);
        // On change le texte du bouton pour montrer qu'on est connecté
        if (connexionBtn) {
            connexionBtn.textContent = `MON ESPACE (${marque.nomMarque})`;
            connexionBtn.style.color = "var(--or)"; // Petit effet doré pour montrer le statut
            
            // Au clic, on peut rediriger vers un futur dashboard au lieu du choix
            connexionBtn.onclick = () => {
                window.location.hash = "/dashboard-marque"; // (On créera cette page après)
            };
        }
        // On cache le bouton d'inscription si on est déjà connecté
        if (inscriptionBtn) inscriptionBtn.style.display = "none";
        } else {
        // Comportement normal si pas connecté
        connexionBtn?.addEventListener("click", () => {
            window.location.hash = "/brand/loginMarque";
        });
        inscriptionBtn?.addEventListener("click", () => {
            window.location.hash = "/brand/choix";
        });
    }

    decouvrirBtn?.addEventListener("click", () => {
        window.location.hash = "/decouvrir";
    });
};

export default Intro;
