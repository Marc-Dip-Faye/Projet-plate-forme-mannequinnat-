// src/pages/brand/decouvrir/decouvrir.js

import { renderSidebar } from '../sidebar.js';

const decouvrir = () => {
    const mannequins = [
        { id: 1, nom: "Léa Martin", age: 24, ville: "Paris", taille: 178, genre: "femme", disponibilite: "immediate", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80" },
        { id: 2, nom: "Awa Ndiaye", age: 22, ville: "Dakar", taille: 180, genre: "femme", disponibilite: "semaine", image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80" },
        { id: 3, nom: "Marc Dupont", age: 26, ville: "Lyon", taille: 185, genre: "homme", disponibilite: "immediate", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80" },
        { id: 4, nom: "Sofia Rossi", age: 23, ville: "Milan", taille: 176, genre: "femme", disponibilite: "mois", image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&q=80" },
        { id: 5, nom: "Chloé Bernard", age: 21, ville: "Paris", taille: 174, genre: "femme", disponibilite: "immediate", image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&q=80" },
        { id: 6, nom: "Thomas Lefebvre", age: 28, ville: "Londres", taille: 188, genre: "homme", disponibilite: "semaine", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" }
    ];

    // Récupérer les favoris actuels de la marque
    const marque = JSON.parse(sessionStorage.getItem("marqueConnectee") || '{"id": 1}');
    const favorisIds = JSON.parse(localStorage.getItem(`favoris_marque_${marque.id}`) || '[]');

    const genererCartes = (liste) => {
        return liste.map(model => {
            const estFavori = favorisIds.includes(model.id);
            return `
            <div class="model-card">
                <div class="model-image-wrapper">
                    <img src="${model.image}" alt="${model.nom}" class="model-image">
                    <button class="btn-favori ${estFavori ? 'is-active' : ''}" data-id="${model.id}" title="Ajouter aux favoris">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="${estFavori ? '#D4AB6A' : 'none'}" stroke="${estFavori ? '#D4AB6A' : 'currentColor'}" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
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
        `}).join('');
    };

    const mainContent = `
        <header class="content-header">
            <h1>Talents disponibles</h1>
            <div class="header-actions">
                <div class="search-bar">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
                    <input type="text" placeholder="Rechercher par nom, ville..." id="search-input">
                </div>
            </div>
        </header>

        <div class="filter-bar">
            <select class="filter-select" id="filter-genre">
                <option value="">Genre</option>
                <option value="femme">Femme</option>
                <option value="homme">Homme</option>
            </select>

            <div class="filter-group">
                <label class="filter-label">Âge:</label>
                <input type="number" class="filter-input" id="filter-age-min" placeholder="Min" min="16" max="50">
                <span class="filter-separator">-</span>
                <input type="number" class="filter-input" id="filter-age-max" placeholder="Max" min="16" max="50">
            </div>

            <div class="filter-group">
                <label class="filter-label">Taille (cm):</label>
                <input type="number" class="filter-input" id="filter-taille-min" placeholder="Min" min="150" max="200">
                <span class="filter-separator">-</span>
                <input type="number" class="filter-input" id="filter-taille-max" placeholder="Max" min="150" max="200">
            </div>

            <select class="filter-select" id="filter-ville">
                <option value="">Toutes les villes</option>
                <option value="Paris">Paris</option>
                <option value="Dakar">Dakar</option>
                <option value="Lyon">Lyon</option>
                <option value="Milan">Milan</option>
                <option value="Londres">Londres</option>
            </select>

            <select class="filter-select" id="filter-disponibilite">
                <option value="">Toute disponibilité</option>
                <option value="immediate">Immédiate</option>
                <option value="semaine">Cette semaine</option>
                <option value="mois">Ce mois-ci</option>
            </select>

            <button class="btn-reset-filters" id="btn-reset">Réinitialiser</button>
            <button class="btn-apply-filters" id="btn-apply">Appliquer</button>
        </div>

        <div class="results-counter" id="results-counter">
            <strong>${mannequins.length}</strong> talents trouvés
        </div>

        <div class="models-grid" id="models-grid">
            ${genererCartes(mannequins)}
        </div>
    `;

    return `
    <div class="brand-layout">
        ${renderSidebar('decouvrir')}
        <main class="brand-content">
            ${mainContent}
        </main>
    </div>
    `;
};

decouvrir.afterRender = () => {
    console.log("✅ Page Talents chargée");

    const mannequins = [
        { id: 1, nom: "Léa Martin", age: 24, ville: "Paris", taille: 178, genre: "femme", disponibilite: "immediate", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80" },
        { id: 2, nom: "Awa Ndiaye", age: 22, ville: "Dakar", taille: 180, genre: "femme", disponibilite: "semaine", image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80" },
        { id: 3, nom: "Marc Dupont", age: 26, ville: "Lyon", taille: 185, genre: "homme", disponibilite: "immediate", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80" },
        { id: 4, nom: "Sofia Rossi", age: 23, ville: "Milan", taille: 176, genre: "femme", disponibilite: "mois", image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&q=80" },
        { id: 5, nom: "Chloé Bernard", age: 21, ville: "Paris", taille: 174, genre: "femme", disponibilite: "immediate", image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&q=80" },
        { id: 6, nom: "Thomas Lefebvre", age: 28, ville: "Londres", taille: 188, genre: "homme", disponibilite: "semaine", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" }
    ];

    // Récupérer les favoris actuels
    const marque = JSON.parse(sessionStorage.getItem("marqueConnectee") || '{"id": 1}');
    let favorisIds = JSON.parse(localStorage.getItem(`favoris_marque_${marque.id}`) || '[]');

    const genererCartes = (liste) => {
        return liste.map(model => {
            const estFavori = favorisIds.includes(model.id);
            return `
            <div class="model-card">
                <div class="model-image-wrapper">
                    <img src="${model.image}" alt="${model.nom}" class="model-image">
                    <button class="btn-favori ${estFavori ? 'is-active' : ''}" data-id="${model.id}">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="${estFavori ? '#D4AB6A' : 'none'}" stroke="${estFavori ? '#D4AB6A' : 'currentColor'}" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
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
        `}).join('');
    };

    // Fonction pour gérer les favoris
    const toggleFavori = (modelId) => {
        const id = parseInt(modelId);
        if (favorisIds.includes(id)) {
            favorisIds = favorisIds.filter(fId => fId !== id);
            console.log(`❌ Retiré des favoris : ID ${id}`);
        } else {
            favorisIds.push(id);
            console.log(`❤️ Ajouté aux favoris : ID ${id}`);
        }
        // Sauvegarder dans localStorage
        localStorage.setItem(`favoris_marque_${marque.id}`, JSON.stringify(favorisIds));
        
        // Mettre à jour le badge dans la sidebar (si présent)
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
                
                // Animation visuelle
                this.classList.toggle('is-active');
                const svg = this.querySelector('svg');
                if (this.classList.contains('is-active')) {
                    svg.setAttribute('fill', '#D4AB6A');
                    svg.setAttribute('stroke', '#D4AB6A');
                } else {
                    svg.setAttribute('fill', 'none');
                    svg.setAttribute('stroke', 'currentColor');
                }
            });
        });
    };

    const filtrerMannequins = () => {
        let resultats = [...mannequins];

        const genre = document.getElementById('filter-genre').value;
        if (genre) resultats = resultats.filter(m => m.genre === genre);

        const ageMin = parseInt(document.getElementById('filter-age-min').value);
        const ageMax = parseInt(document.getElementById('filter-age-max').value);
        if (!isNaN(ageMin)) resultats = resultats.filter(m => m.age >= ageMin);
        if (!isNaN(ageMax)) resultats = resultats.filter(m => m.age <= ageMax);

        const tailleMin = parseInt(document.getElementById('filter-taille-min').value);
        const tailleMax = parseInt(document.getElementById('filter-taille-max').value);
        if (!isNaN(tailleMin)) resultats = resultats.filter(m => m.taille >= tailleMin);
        if (!isNaN(tailleMax)) resultats = resultats.filter(m => m.taille <= tailleMax);

        const ville = document.getElementById('filter-ville').value;
        if (ville) resultats = resultats.filter(m => m.ville === ville);

        const disponibilite = document.getElementById('filter-disponibilite').value;
        if (disponibilite) resultats = resultats.filter(m => m.disponibilite === disponibilite);

        const searchTerm = document.getElementById('search-input').value.toLowerCase();
        if (searchTerm) {
            resultats = resultats.filter(m => 
                m.nom.toLowerCase().includes(searchTerm) ||
                m.ville.toLowerCase().includes(searchTerm)
            );
        }

        const grid = document.getElementById('models-grid');
        const counter = document.getElementById('results-counter');
        
        grid.innerHTML = genererCartes(resultats);
        counter.innerHTML = `<strong>${resultats.length}</strong> talents trouvés`;

        attacherEcouteursFavoris();
    };

    const reinitialiserFiltres = () => {
        document.getElementById('filter-genre').value = '';
        document.getElementById('filter-age-min').value = '';
        document.getElementById('filter-age-max').value = '';
        document.getElementById('filter-taille-min').value = '';
        document.getElementById('filter-taille-max').value = '';
        document.getElementById('filter-ville').value = '';
        document.getElementById('filter-disponibilite').value = '';
        document.getElementById('search-input').value = '';
        filtrerMannequins();
    };

    document.getElementById('btn-apply').addEventListener('click', filtrerMannequins);
    document.getElementById('btn-reset').addEventListener('click', reinitialiserFiltres);
    document.getElementById('search-input').addEventListener('input', filtrerMannequins);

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

export default decouvrir;