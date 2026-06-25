// src/pages/brand/sidebar.js

export const renderSidebar = (pageActive) => {
    // 1. Récupérer les données de la marque connectée
    const marque = JSON.parse(sessionStorage.getItem("marqueConnectee") || '{"id": 1, "nomMarque": "Marque"}');
    const initiales = marque.nomMarque ? marque.nomMarque.substring(0, 2).toUpperCase() : "MA";
    
    // 2. NOUVEAU : Calculer le VRAI nombre de favoris
    const favorisIds = JSON.parse(localStorage.getItem(`favoris_marque_${marque.id}`) || '[]');
    const nbFavoris = favorisIds.length; // Ça donnera 0, 1, 2, 3... au lieu de 12
    
    // 3. Fonction pour savoir quel lien est actif
    const isActive = (page) => pageActive === page ? 'active' : '';

    return `
    <aside class="brand-sidebar">
        <div class="sidebar-profile">
            <div class="profile-avatar">${initiales}</div>
            <div class="profile-info">
                <h3>${marque.nomMarque}</h3>
                <span>Espace marque</span>
            </div>
        </div>

        <ul class="sidebar-nav">
            <li class="nav-category">Principal</li>
            <li><a href="#/brand/dashboard" class="nav-link ${isActive('dashboard')}"><span class="nav-link-left">📊 Tableau de bord</span></a></li>
            <li><a href="#/brand/decouvrir" class="nav-link ${isActive('decouvrir')}"><span class="nav-link-left">✨ Talents</span></a></li>
            
            <!-- ICI : On utilise la variable ${nbFavoris} au lieu de 12 -->
            <li><a href="#/brand/favoris" class="nav-link ${isActive('favoris')}">
                <span class="nav-link-left">❤️ Mes favoris</span>
                <span class="badge">${nbFavoris}</span>
            </a></li>

            <li class="nav-category">Missions</li>
            <li><a href="#/brand/castings" class="nav-link ${isActive('castings')}"><span class="nav-link-left">🎬 Mes castings</span><span class="badge">3</span></a></li>
            <li><a href="#/brand/candidatures" class="nav-link ${isActive('candidatures')}"><span class="nav-link-left">📥 Candidatures</span><span class="badge">7</span></a></li>

            <li class="nav-category">Organisation</li>
            <li><a href="#/brand/rendez-vous" class="nav-link ${isActive('rendez-vous')}"><span class="nav-link-left">📅 Rendez-vous</span></a></li>

            <li class="nav-category">Gestion</li>
            <li><a href="#/brand/contrats" class="nav-link ${isActive('contrats')}"><span class="nav-link-left">📄 Contrats</span></a></li>
            <li><a href="#/brand/budget" class="nav-link ${isActive('budget')}"><span class="nav-link-left">💰 Budget</span></a></li>

            <li class="nav-category">Communication</li>
            <li><a href="#/brand/messagerie" class="nav-link ${isActive('messagerie')}"><span class="nav-link-left">💬 Messagerie</span><span class="badge">2</span></a></li>
            <li><a href="#/brand/notifications" class="nav-link ${isActive('notifications')}"><span class="nav-link-left">🔔 Notifications</span><span class="badge">5</span></a></li>
        </ul>

        <div class="sidebar-bottom">
            <a href="#/brand/parametres" class="nav-link ${isActive('parametres')}"><span class="nav-link-left">⚙️ Paramètres</span></a>
            <a href="/" class="nav-link logout-link" id="btn-logout"><span class="nav-link-left">🚪 Déconnexion</span></a>
        </div>
    </aside>
    `;
};