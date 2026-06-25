// src/pages/brand/favoris/favoris.js

import { renderSidebar } from '../sidebar.js';

const favoris = () => {
    // Base de données des mannequins (à remplacer par un fetch plus tard)
    const tousLesMannequins = [
        { id: 1, nom: "Léa Martin", age: 24, ville: "Paris", taille: 178, genre: "femme", disponibilite: "immediate", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80" },
        { id: 2, nom: "Awa Ndiaye", age: 22, ville: "Dakar", taille: 180, genre: "femme", disponibilite: "semaine", image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80" },
        { id: 3, nom: "Marc Dupont", age: 26, ville: "Lyon", taille: 185, genre: "homme", disponibilite: "immediate", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80" },
        { id: 4, nom: "Sofia Rossi", age: 23, ville: "Milan", taille: 176, genre: "femme", disponibilite: "mois", image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&q=80" },
        { id: 5, nom: "Chloé Bernard", age: 21, ville: "Paris", taille: 174, genre: "femme", disponibilite: "immediate", image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&q=80" },
        { id: 6, nom: "Thomas Lefebvre", age: 28, ville: "Londres", taille: 188, genre: "homme", disponibilite: "semaine", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" }
    ];

    // Récupérer les favoris de la marque connectée
    const marque = JSON.parse(sessionStorage.getItem("marqueConnectee") || '{"id": 1}');
    const favorisIds = JSON.parse(localStorage.getItem(`favoris_marque_${marque.id}`) || '[]');
    
    // Filtrer pour n'avoir que les mannequins favoris
    const mannequinsFavoris = tousLesMannequins.filter(m => favorisIds.includes(m.id));

    const genererCartes = (liste) => {
        if (liste.length === 0) {
            return `
                <div class="empty-state">
                    <div class="empty-icon">❤️</div>
                    <h2>Votre shortlist est vide</h2>
                    <p>Commencez à ajouter des talents en cliquant sur le cœur ❤️ dans la page <a href="#/brand/decouvrir" style="color: var(--or);">Talents</a>.</p>
                    <a href="#/brand/decouvrir" class="btn-empty-action">Découvrir les talents</a>
                </div>
            `;
        }
        
        return liste.map(model => `
            <div class="model-card">
                <div class="model-image-wrapper">
                    <img src="${model.image}" alt="${model.nom}" class="model-image">
                    <button class="btn-favori is-active" data-id="${model.id}" title="Retirer des favoris">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="#D4AB6A" stroke="#D4AB6A" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                    </button>
                </div>
                <div class="model-info">
                    <h3>${model.nom}</h3>
                    <p class="model-location">📍 ${model.ville} · ${model.age} ans</p>
                    <div class="model-stats">
                        <span>Taille: <strong>${model.taille} cm</strong></span>
                        <span>·</span>
                        <span>Dispo: <strong>${model.disponibilite === 'immediate' ? 'Immédiate' : model.disponibilite === 'semaine' ? 'Semaine' : 'Mois'}</strong></span>
                    </div>
                    <button class="btn-profil">Voir le profil complet</button>
                </div>
            </div>
        `).join('');
    };

    const mainContent = `
        <header class="content-header">
            <h1>Mes favoris</h1>
            <div class="header-actions">
                <div class="search-bar">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
                    <input type="text" placeholder="Rechercher dans mes favoris..." id="search-input">
                </div>
            </div>
        </header>

        <div class="results-counter" id="results-counter">
            <strong>${mannequinsFavoris.length}</strong> talent${mannequinsFavoris.length > 1 ? 's' : ''} dans votre shortlist
        </div>

        <div class="models-grid" id="models-grid">
            ${genererCartes(mannequinsFavoris)}
        </div>
    `;

    return `
    <div class="brand-layout">
        ${renderSidebar('favoris')}
        <main class="brand-content">
            ${mainContent}
        </main>
    </div>
    `;
};

favoris.afterRender = () => {
    console.log("✅ Page Favoris chargée");

    const tousLesMannequins = [
        { id: 1, nom: "Léa Martin", age: 24, ville: "Paris", taille: 178, genre: "femme", disponibilite: "immediate", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80" },
        { id: 2, nom: "Awa Ndiaye", age: 22, ville: "Dakar", taille: 180, genre: "femme", disponibilite: "semaine", image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80" },
        { id: 3, nom: "Marc Dupont", age: 26, ville: "Lyon", taille: 185, genre: "homme", disponibilite: "immediate", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80" },
        { id: 4, nom: "Sofia Rossi", age: 23, ville: "Milan", taille: 176, genre: "femme", disponibilite: "mois", image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&q=80" },
        { id: 5, nom: "Chloé Bernard", age: 21, ville: "Paris", taille: 174, genre: "femme", disponibilite: "immediate", image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&q=80" },
        { id: 6, nom: "Thomas Lefebvre", age: 28, ville: "Londres", taille: 188, genre: "homme", disponibilite: "semaine", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" }
    ];

    const marque = JSON.parse(sessionStorage.getItem("marqueConnectee") || '{"id": 1}');
    let favorisIds = JSON.parse(localStorage.getItem(`favoris_marque_${marque.id}`) || '[]');

    const genererCartes = (liste) => {
        if (liste.length === 0) {
            return `
                <div class="empty-state">
                    <div class="empty-icon">❤️</div>
                    <h2>Votre shortlist est vide</h2>
                    <p>Commencez à ajouter des talents en cliquant sur le cœur ❤️ dans la page <a href="#/brand/decouvrir" style="color: var(--or);">Talents</a>.</p>
                    <a href="#/brand/decouvrir" class="btn-empty-action">Découvrir les talents</a>
                </div>
            `;
        }
        
        return liste.map(model => `
            <div class="model-card">
                <div class="model-image-wrapper">
                    <img src="${model.image}" alt="${model.nom}" class="model-image">
                    <button class="btn-favori is-active" data-id="${model.id}" title="Retirer des favoris">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="#D4AB6A" stroke="#D4AB6A" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                    </button>
                </div>
                <div class="model-info">
                    <h3>${model.nom}</h3>
                    <p class="model-location">📍 ${model.ville} · ${model.age} ans</p>
                    <div class="model-stats">
                        <span>Taille: <strong>${model.taille} cm</strong></span>
                        <span>·</span>
                        <span>Dispo: <strong>${model.disponibilite === 'immediate' ? 'Immédiate' : model.disponibilite === 'semaine' ? 'Semaine' : 'Mois'}</strong></span>
                    </div>
                    <button class="btn-profil">Voir le profil complet</button>
                </div>
            </div>
        `).join('');
    };

    const toggleFavori = (modelId) => {
        const id = parseInt(modelId);
        if (favorisIds.includes(id)) {
            favorisIds = favorisIds.filter(fId => fId !== id);
            console.log(`❌ Retiré des favoris : ID ${id}`);
        } else {
            favorisIds.push(id);
            console.log(`❤️ Ajouté aux favoris : ID ${id}`);
        }
        localStorage.setItem(`favoris_marque_${marque.id}`, JSON.stringify(favorisIds));
        
        // Mettre à jour le badge dans la sidebar
        const badgeFavoris = document.querySelector('a[href="#/brand/favoris"] .badge');
        if (badgeFavoris) {
            badgeFavoris.textContent = favorisIds.length;
        }
    };

    const attacherEcouteursFavoris = () => {
        document.querySelectorAll('.btn-favori').forEach(btn => {
            btn.addEventListener('click', function() {
                const modelId = this.getAttribute('data-id');
                toggleFavori(modelId);
                
                // Retirer la carte de la page avec une animation
                const card = this.closest('.model-card');
                card.style.transition = 'all 0.3s ease';
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                
                setTimeout(() => {
                    // Recharger la page pour mettre à jour l'affichage
                    const mannequinsFavoris = tousLesMannequins.filter(m => favorisIds.includes(m.id));
                    const grid = document.getElementById('models-grid');
                    const counter = document.getElementById('results-counter');
                    
                    grid.innerHTML = genererCartes(mannequinsFavoris);
                    counter.innerHTML = `<strong>${mannequinsFavoris.length}</strong> talent${mannequinsFavoris.length > 1 ? 's' : ''} dans votre shortlist`;
                    
                    attacherEcouteursFavoris();
                }, 300);
            });
        });
    };

    // Recherche dans les favoris
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const mannequinsFavoris = tousLesMannequins.filter(m => favorisIds.includes(m.id));
            const filtered = mannequinsFavoris.filter(m => 
                m.nom.toLowerCase().includes(term) || m.ville.toLowerCase().includes(term)
            );
            
            const grid = document.getElementById('models-grid');
            const counter = document.getElementById('results-counter');
            grid.innerHTML = genererCartes(filtered);
            counter.innerHTML = `<strong>${filtered.length}</strong> talent${filtered.length > 1 ? 's' : ''} trouvé${filtered.length > 1 ? 's' : ''}`;
            
            attacherEcouteursFavoris();
        });
    }

    const btnLogout = document.getElementById('btn-logout');
    if (btnLogout) {
        btnLogout.addEventListener('click', (e) => {
            e.preventDefault();
            sessionStorage.removeItem('marqueConnectee');
            window.location.href = '/';
        });
    }

    attacherEcouteursFavoris();
};

export default favoris;