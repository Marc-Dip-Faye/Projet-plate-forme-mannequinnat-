// src/pages/brand/castings/castings.js

import { renderSidebar } from '../sidebar.js';

const castings = () => {
    const marque = JSON.parse(sessionStorage.getItem("marqueConnectee") || '{"id": 1}');
    const listeCastings = []; // Vide au départ, prêt pour json-server

    const totalActifs = listeCastings.filter(c => c.statut === 'actif').length;
    const totalCandidatures = listeCastings.reduce((acc, curr) => acc + curr.candidatures, 0);
    const totalBrouillons = listeCastings.filter(c => c.statut === 'brouillon').length;
    const totalTermines = listeCastings.filter(c => c.statut === 'termine').length;

    const getStatut = (statut) => {
        const styles = {
            actif: { color: '#4ADE80', bg: 'rgba(74, 222, 128, 0.1)', text: 'Actif', icon: '●' },
            brouillon: { color: '#FACC15', bg: 'rgba(250, 204, 21, 0.1)', text: 'Brouillon', icon: '◐' },
            termine: { color: '#9CA3AF', bg: 'rgba(156, 163, 175, 0.1)', text: 'Terminé', icon: '✓' }
        };
        const s = styles[statut];
        return `<span class="status-pill" style="color: ${s.color}; background: ${s.bg}">
                    <span class="status-icon">${s.icon}</span>
                    <span>${s.text}</span>
                </span>`;
    };

    // État vide premium
    const emptyStateHTML = `
        <div class="empty-castings-state">
            <div class="empty-castings-glow"></div>
            <div class="empty-castings-visual">
                <svg viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <!-- Cadre principal -->
                    <rect x="20" y="30" width="160" height="110" rx="12" 
                          stroke="url(#emptyGrad)" stroke-width="1.5" 
                          stroke-dasharray="6 4" opacity="0.5"/>
                    
                    <!-- Icône casting stylisée -->
                    <circle cx="100" cy="70" r="22" stroke="url(#emptyGrad)" stroke-width="1.5" opacity="0.8"/>
                    <circle cx="100" cy="70" r="8" fill="url(#emptyGrad)" opacity="0.6"/>
                    
                    <!-- Lignes de texte fantômes -->
                    <line x1="50" y1="105" x2="150" y2="105" stroke="url(#emptyGrad)" stroke-width="1.5" stroke-linecap="round" opacity="0.4"/>
                    <line x1="60" y1="118" x2="140" y2="118" stroke="url(#emptyGrad)" stroke-width="1.5" stroke-linecap="round" opacity="0.3"/>
                    <line x1="70" y1="131" x2="130" y2="131" stroke="url(#emptyGrad)" stroke-width="1.5" stroke-linecap="round" opacity="0.2"/>
                    
                    <!-- Points décoratifs -->
                    <circle cx="30" cy="40" r="2" fill="#D4AB6A" opacity="0.6"/>
                    <circle cx="170" cy="40" r="2" fill="#D4AB6A" opacity="0.6"/>
                    <circle cx="30" cy="130" r="2" fill="#D4AB6A" opacity="0.6"/>
                    <circle cx="170" cy="130" r="2" fill="#D4AB6A" opacity="0.6"/>
                    
                    <defs>
                        <linearGradient id="emptyGrad" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stop-color="#D4AB6A"/>
                            <stop offset="100%" stop-color="#8A6A2E"/>
                        </linearGradient>
                    </defs>
                </svg>
            </div>
            <div class="empty-castings-content">
                <div class="empty-badge">✨ Commencez votre aventure</div>
                <h3>Créez votre premier casting</h3>
                <p>Publiez une offre et recevez des candidatures de talents qualifiés du monde entier. En moyenne, nos marques reçoivent leurs premières candidatures en moins de 24h.</p>
                <div class="empty-actions">
                    <a href="#/brand/nouveau-casting" class="btn-empty-casting-primary">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>
                        Créer un casting
                    </a>
                    <a href="#" class="btn-empty-casting-secondary">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
                        En savoir plus
                    </a>
                </div>
                <div class="empty-features">
                    <div class="empty-feature">
                        <span class="feature-icon">🎯</span>
                        <span>Ciblage précis</span>
                    </div>
                    <div class="empty-feature">
                        <span class="feature-icon">⚡</span>
                        <span>Réponses rapides</span>
                    </div>
                    <div class="empty-feature">
                        <span class="feature-icon">🌍</span>
                        <span>Portée mondiale</span>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Génération des lignes de castings
    const castingsHTML = (castings) => castings.map(casting => {
        const progressPercent = Math.min((casting.candidatures / casting.cible) * 100, 100);
        const joursRestants = casting.joursRestants || 0;
        const urgencyClass = joursRestants <= 3 ? 'urgent' : joursRestants <= 7 ? 'warning' : '';
        
        return `
        <div class="casting-row" data-statut="${casting.statut}" data-id="${casting.id}">
            <div class="casting-row-glow"></div>
            <div class="col-info">
                <div class="casting-title-row">
                    <h3 class="casting-title">${casting.titre}</h3>
                    ${joursRestants > 0 && casting.statut === 'actif' ? 
                        `<span class="days-badge ${urgencyClass}">${joursRestants}j restants</span>` : ''}
                </div>
                <div class="casting-meta">
                    <span class="meta-item">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                        ${casting.lieu}
                    </span>
                    <span class="meta-sep">•</span>
                    <span class="meta-item">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                        ${casting.date}
                    </span>
                    <span class="meta-sep">•</span>
                    <span class="meta-item">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
                        ${casting.cible} profils recherchés
                    </span>
                </div>
            </div>

            <div class="col-stats">
                <div class="stat-header">
                    <div class="stat-number">
                        <span class="stat-current">${casting.candidatures}</span>
                        <span class="stat-total">/ ${casting.cible}</span>
                    </div>
                    <span class="stat-percent">${Math.round(progressPercent)}%</span>
                </div>
                <div class="progress-bar-bg">
                    <div class="progress-bar-fill" style="width: ${progressPercent}%"></div>
                </div>
                <div class="stat-label">candidatures reçues</div>
            </div>

            <div class="col-status">
                ${getStatut(casting.statut)}
            </div>

            <div class="col-actions">
                ${casting.statut === 'actif' ? 
                    `<button class="btn-action btn-view">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                        Voir
                    </button>` : 
                    `<button class="btn-action btn-edit">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                        Modifier
                    </button>`
                }
                <button class="btn-action-icon btn-more" title="Plus d'options">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>
                </button>
            </div>
        </div>
    `}).join('');

    const mainContent = `
        <header class="content-header">
            <div>
                <div class="header-eyebrow">GESTION DES RECRUTEMENTS</div>
                <h1>Mes Castings</h1>
                <p class="header-subtitle">Créez, gérez et suivez vos appels à candidatures en temps réel.</p>
            </div>
            <div class="header-actions-group">
                <div class="view-toggle">
                    <button class="view-btn active" data-view="list" title="Vue liste">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
                    </button>
                    <button class="view-btn" data-view="grid" title="Vue grille">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
                    </button>
                </div>
                <a href="#/brand/nouveau-casting" class="btn-new-casting">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>
                    Nouveau casting
                </a>
            </div>
        </header>

        <!-- Stats premium avec sparklines -->
        <div class="stats-premium-grid">
            <div class="stat-premium-card" data-animate="1">
                <div class="stat-premium-header">
                    <div class="stat-premium-icon icon-actifs">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                    </div>
                    <span class="stat-premium-trend trend-neutral">—</span>
                </div>
                <div class="stat-premium-value" id="stat-actifs">${totalActifs}</div>
                <div class="stat-premium-label">Castings actifs</div>
                <div class="stat-premium-bar">
                    <div class="stat-premium-bar-fill" style="width: 0%"></div>
                </div>
            </div>

            <div class="stat-premium-card" data-animate="2">
                <div class="stat-premium-header">
                    <div class="stat-premium-icon icon-candidatures">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                    </div>
                    <span class="stat-premium-trend trend-neutral">—</span>
                </div>
                <div class="stat-premium-value" id="stat-candidatures">${totalCandidatures}</div>
                <div class="stat-premium-label">Candidatures totales</div>
                <div class="stat-premium-bar">
                    <div class="stat-premium-bar-fill" style="width: 0%"></div>
                </div>
            </div>

            <div class="stat-premium-card highlight" data-animate="3">
                <div class="stat-premium-header">
                    <div class="stat-premium-icon icon-total">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                    </div>
                    <span class="stat-premium-trend trend-neutral">—</span>
                </div>
                <div class="stat-premium-value" id="stat-total">${listeCastings.length}</div>
                <div class="stat-premium-label">Total castings</div>
                <div class="stat-premium-bar">
                    <div class="stat-premium-bar-fill" style="width: 0%"></div>
                </div>
            </div>
        </div>

        <!-- Barre de contrôle premium -->
        <div class="controls-premium">
            <div class="search-premium">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
                <input type="text" placeholder="Rechercher un casting, un lieu..." id="search-casting">
                <kbd class="search-kbd">⌘K</kbd>
            </div>
            <div class="filter-premium-tabs">
                <button class="filter-premium-tab active" data-filter="tous">
                    Tous
                    <span class="filter-count">${listeCastings.length}</span>
                </button>
                <button class="filter-premium-tab" data-filter="actif">
                    Actifs
                    <span class="filter-count">${totalActifs}</span>
                </button>
                <button class="filter-premium-tab" data-filter="brouillon">
                    Brouillons
                    <span class="filter-count">${totalBrouillons}</span>
                </button>
                <button class="filter-premium-tab" data-filter="termine">
                    Terminés
                    <span class="filter-count">${totalTermines}</span>
                </button>
            </div>
        </div>

        <!-- Liste des castings -->
        <div class="castings-container" id="castings-list">
            ${listeCastings.length === 0 ? emptyStateHTML : castingsHTML(listeCastings)}
        </div>
    `;

    return `
    <div class="brand-layout">
        ${renderSidebar('castings')}
        <main class="brand-content">
            ${mainContent}
        </main>
    </div>
    `;
};

castings.afterRender = async () => {
    console.log("✅ Page Castings chargée");

    // Animations d'entrée échelonnées
    document.querySelectorAll('[data-animate]').forEach((el, i) => {
        setTimeout(() => el.classList.add('animate-in'), i * 100);
    });

    const marque = JSON.parse(sessionStorage.getItem("marqueConnectee") || '{"id": 1}');

    // Récupérer les castings depuis json-server
    try {
        const response = await fetch('http://localhost:3000/castings');
        const castings = await response.json();
        const mesCastings = castings.filter(c => c.marqueId === marque.id);
        
        if (mesCastings.length > 0) {
            updateCastingsDisplay(mesCastings);
        }
    } catch (error) {
        console.warn("⚠️ json-server non disponible");
    }

    // Toggle vue liste/grille
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const view = this.dataset.view;
            const container = document.getElementById('castings-list');
            container.classList.remove('view-list', 'view-grid');
            container.classList.add(`view-${view}`);
        });
    });

    // Filtres
    document.querySelectorAll('.filter-premium-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            document.querySelectorAll('.filter-premium-tab').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            const filterValue = this.dataset.filter;

            document.querySelectorAll('.casting-row').forEach(row => {
                if (filterValue === 'tous' || row.dataset.statut === filterValue) {
                    row.style.display = 'flex';
                    row.style.animation = 'slideInCasting 0.4s ease';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    });

    // Recherche
    const searchInput = document.getElementById('search-casting');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            document.querySelectorAll('.casting-row').forEach(row => {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(term) ? 'flex' : 'none';
            });
        });
    }

    // Raccourci clavier ⌘K
    document.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
            e.preventDefault();
            searchInput?.focus();
        }
    });

    // Déconnexion
    const btnLogout = document.getElementById('btn-logout');
    if (btnLogout) {
        btnLogout.addEventListener('click', (e) => {
            e.preventDefault();
            sessionStorage.removeItem('marqueConnectee');
            window.location.href = '/';
        });
    }
};

function updateCastingsDisplay(castings) {
    // Même logique que précédemment
    const container = document.getElementById('castings-list');
    if (!container) return;

    const totalActifs = castings.filter(c => c.statut === 'actif').length;
    const totalCandidatures = castings.reduce((acc, curr) => acc + curr.candidatures, 0);
    
    document.getElementById('stat-actifs').textContent = totalActifs;
    document.getElementById('stat-candidatures').textContent = totalCandidatures;
    document.getElementById('stat-total').textContent = castings.length;

    // Régénérer la liste (même code que dans la fonction principale)
    // ... (garder la même logique)
}

export default castings;