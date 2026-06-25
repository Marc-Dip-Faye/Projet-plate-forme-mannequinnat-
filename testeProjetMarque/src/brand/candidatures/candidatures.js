// src/pages/brand/candidatures/candidatures.js

import { renderSidebar } from '../sidebar.js';

const candidatures = () => {
    // Données fictives (liées aux castings et aux mannequins)
    const listeCandidatures = [
        { id: 101, mannequin: "Léa Martin", age: 24, ville: "Paris", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80", casting: "Campagne Été 2025", date: "Il y a 2h", statut: "en-attente" },
        { id: 102, mannequin: "Awa Ndiaye", age: 22, ville: "Dakar", image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&q=80", casting: "Défilé Haute Couture", date: "Hier", statut: "accepte" },
        { id: 103, mannequin: "Marc Dupont", age: 26, ville: "Lyon", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80", casting: "Campagne Été 2025", date: "Il y a 3 jours", statut: "refuse" },
        { id: 104, mannequin: "Sofia Rossi", age: 23, ville: "Milan", image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=100&q=80", casting: "Shooting E-commerce", date: "Il y a 5h", statut: "en-attente" },
        { id: 105, mannequin: "Chloé Bernard", age: 21, ville: "Paris", image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100&q=80", casting: "Défilé Haute Couture", date: "Il y a 1 jour", statut: "en-attente" }
    ];

    // Calcul des stats pour l'en-tête
    const total = listeCandidatures.length;
    const enAttente = listeCandidatures.filter(c => c.statut === 'en-attente').length;
    const acceptes = listeCandidatures.filter(c => c.statut === 'accepte').length;
    const refuses = listeCandidatures.filter(c => c.statut === 'refuse').length;

    // Fonction pour le badge de statut
    const getStatutBadge = (statut) => {
        const styles = {
            'en-attente': { color: '#FACC15', bg: 'rgba(250, 204, 21, 0.1)', text: 'En attente' },
            'accepte': { color: '#4ADE80', bg: 'rgba(74, 222, 128, 0.1)', text: 'Accepté' },
            'refuse': { color: '#F87171', bg: 'rgba(248, 113, 113, 0.1)', text: 'Refusé' }
        };
        const s = styles[statut];
        return `<span class="status-pill-cand" style="color: ${s.color}; background: ${s.bg}">${s.text}</span>`;
    };

    // Génération des lignes de candidatures
    const candidaturesHTML = listeCandidatures.map(cand => `
        <div class="candidature-row" data-statut="${cand.statut}" data-id="${cand.id}">
            <!-- Colonne 1 : Le Mannequin -->
            <div class="col-model">
                <img src="${cand.image}" alt="${cand.mannequin}" class="model-avatar-sm">
                <div class="model-info-sm">
                    <h4>${cand.mannequin}</h4>
                    <span>${cand.age} ans · ${cand.ville}</span>
                </div>
            </div>

            <!-- Colonne 2 : Le Casting & Date -->
            <div class="col-casting">
                <div class="casting-name">${cand.casting}</div>
                <div class="cand-date">${cand.date}</div>
            </div>

            <!-- Colonne 3 : Statut -->
            <div class="col-status-cand">
                ${getStatutBadge(cand.statut)}
            </div>

            <!-- Colonne 4 : Actions Rapides -->
            <div class="col-actions-cand">
                <button class="btn-action-cand btn-view" title="Voir le profil complet">👁️</button>
                ${cand.statut === 'en-attente' ? `
                    <button class="btn-action-cand btn-accept" data-action="accept" data-id="${cand.id}" title="Accepter">✅</button>
                    <button class="btn-action-cand btn-reject" data-action="reject" data-id="${cand.id}" title="Refuser">❌</button>
                ` : `
                    <button class="btn-action-cand btn-disabled" disabled>—</button>
                `}
            </div>
        </div>
    `).join('');

    const mainContent = `
        <header class="content-header">
            <div>
                <h1>Candidatures reçues</h1>
                <p class="header-subtitle">Gérez les demandes des mannequins pour vos castings.</p>
            </div>
        </header>

        <!-- Résumé statistique -->
        <div class="stats-summary">
            <div class="stat-box">
                <div class="stat-box-value">${total}</div>
                <div class="stat-box-label">Total</div>
            </div>
            <div class="stat-box highlight">
                <div class="stat-box-value" style="color: #FACC15">${enAttente}</div>
                <div class="stat-box-label">En attente</div>
            </div>
            <div class="stat-box">
                <div class="stat-box-value" style="color: #4ADE80">${acceptes}</div>
                <div class="stat-box-label">Acceptées</div>
            </div>
            <div class="stat-box">
                <div class="stat-box-value" style="color: #F87171">${refuses}</div>
                <div class="stat-box-label">Refusées</div>
            </div>
        </div>

        <!-- Contrôles -->
        <div class="controls-bar">
            <div class="search-castings">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
                <input type="text" placeholder="Rechercher un mannequin ou un casting..." id="search-cand">
            </div>
            <div class="filter-tabs">
                <button class="filter-tab active" data-filter="tous">Tous</button>
                <button class="filter-tab" data-filter="en-attente">En attente</button>
                <button class="filter-tab" data-filter="accepte">Acceptées</button>
                <button class="filter-tab" data-filter="refuse">Refusées</button>
            </div>
        </div>

        <!-- Liste -->
        <div class="castings-container" id="candidatures-list">
            ${candidaturesHTML}
        </div>
    `;

    return `
    <div class="brand-layout">
        ${renderSidebar('candidatures')}
        <main class="brand-content">
            ${mainContent}
        </main>
    </div>
    `;
};

candidatures.afterRender = () => {
    console.log("✅ Page Candidatures chargée");

    // 1. Gestion des filtres
    const filterTabs = document.querySelectorAll('.filter-tab');
    const candRows = document.querySelectorAll('.candidature-row');

    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            filterTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            const filterValue = this.getAttribute('data-filter');

            candRows.forEach(row => {
                if (filterValue === 'tous' || row.getAttribute('data-statut') === filterValue) {
                    row.style.display = 'flex';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    });

    // 2. Recherche en temps réel
    const searchInput = document.getElementById('search-cand');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            candRows.forEach(row => {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(term) ? 'flex' : 'none';
            });
        });
    }

    // 3. ACTIONS RAPIDES : Accepter / Refuser (Magie UI)
    const actionButtons = document.querySelectorAll('.btn-accept, .btn-reject');
    actionButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const row = this.closest('.candidature-row');
            const newStatus = this.getAttribute('data-action') === 'accept' ? 'accepte' : 'refuse';
            
            // Animation de transition
            row.style.transition = 'all 0.4s ease';
            row.style.opacity = '0.5';
            
            setTimeout(() => {
                // Mise à jour du statut dans le DOM
                row.setAttribute('data-statut', newStatus);
                
                // Mise à jour du badge
                const statusCol = row.querySelector('.col-status-cand');
                const styles = {
                    'accepte': { color: '#4ADE80', bg: 'rgba(74, 222, 128, 0.1)', text: 'Accepté' },
                    'refuse': { color: '#F87171', bg: 'rgba(248, 113, 113, 0.1)', text: 'Refusé' }
                };
                const s = styles[newStatus];
                statusCol.innerHTML = `<span class="status-pill-cand" style="color: ${s.color}; background: ${s.bg}">${s.text}</span>`;
                
                // Désactiver les boutons d'action
                const actionsCol = row.querySelector('.col-actions-cand');
                actionsCol.innerHTML = `<button class="btn-action-cand btn-disabled" disabled>—</button>`;
                
                // Retour à l'opacité normale
                row.style.opacity = '1';
                
                // (Optionnel) Ici, on ferait un fetch PUT vers json-server pour sauvegarder le changement
                console.log(`Candidature ${row.getAttribute('data-id')} passée en statut: ${newStatus}`);
            }, 300);
        });
    });

    // 4. Déconnexion
    const btnLogout = document.getElementById('btn-logout');
    if (btnLogout) {
        btnLogout.addEventListener('click', (e) => {
            e.preventDefault();
            sessionStorage.removeItem('marqueConnectee');
            window.location.href = '/';
        });
    }
};

export default candidatures;