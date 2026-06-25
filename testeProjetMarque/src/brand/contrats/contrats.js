// src/pages/brand/contrats/contrats.js

import { renderSidebar } from '../sidebar.js';

const contrats = () => {
    const listeContrats = [
        { id: 201, titre: "Cession de droits à l'image", modele: "Léa Martin", type: "usage", debut: "01/06/2025", fin: "31/12/2025", statut: "actif", montant: "5 000 €" },
        { id: 202, titre: "Contrat d'exclusivité Défilé", modele: "Awa Ndiaye", type: "exclusivite", debut: "15/07/2025", fin: "15/09/2025", statut: "en-attente", montant: "12 000 €" },
        { id: 203, titre: "Prestation Shooting E-com", modele: "Marc Dupont", type: "prestation", debut: "10/05/2025", fin: "10/05/2025", statut: "termine", montant: "1 500 €" },
        { id: 204, titre: "Contrat Ambassadeur 1 an", modele: "Sofia Rossi", type: "ambassadeur", debut: "01/01/2025", fin: "31/12/2025", statut: "actif", montant: "25 000 €" },
        { id: 205, titre: "Cession de droits à l'image", modele: "Chloé Bernard", type: "usage", debut: "20/08/2025", fin: "20/02/2026", statut: "en-attente", montant: "8 500 €" }
    ];

    const total = listeContrats.length;
    const enAttente = listeContrats.filter(c => c.statut === 'en-attente').length;
    const actifs = listeContrats.filter(c => c.statut === 'actif').length;

    // Icônes SVG élégantes selon le type
    const getIcon = (type) => {
        const icons = {
            usage: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D4AB6A" stroke-width="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>',
            exclusivite: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#60A5FA" stroke-width="1.5"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>',
            ambassadeur: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F472B6" stroke-width="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>',
            prestation: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4ADE80" stroke-width="1.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>'
        };
        return icons[type] || icons.usage;
    };

    const getStatutBadge = (statut) => {
        const styles = {
            'actif': { color: '#4ADE80', bg: 'rgba(74, 222, 128, 0.1)', text: 'Actif', dot: '#4ADE80' },
            'en-attente': { color: '#FACC15', bg: 'rgba(250, 204, 21, 0.1)', text: 'En attente', dot: '#FACC15' },
            'termine': { color: '#9CA3AF', bg: 'rgba(156, 163, 175, 0.1)', text: 'Terminé', dot: '#9CA3AF' }
        };
        const s = styles[statut];
        return `<div class="status-badge-cool" style="color: ${s.color}; background: ${s.bg}">
                    <span class="status-dot-cool" style="background: ${s.dot}"></span> ${s.text}
                </div>`;
    };

    const contratsHTML = listeContrats.map(contrat => `
        <div class="contract-card-cool" data-statut="${contrat.statut}" data-id="${contrat.id}">
            <div class="card-header-cool">
                <div class="card-icon-cool">${getIcon(contrat.type)}</div>
                ${getStatutBadge(contrat.statut)}
            </div>
            
            <div class="card-body-cool">
                <h3 class="contract-title-cool">${contrat.titre}</h3>
                <p class="contract-model-cool">avec <span>${contrat.modele}</span></p>
                
                <div class="contract-dates-cool">
                    <span>📅 ${contrat.debut}</span>
                    <span class="arrow">➔</span>
                    <span>${contrat.fin}</span>
                </div>
            </div>

            <div class="card-footer-cool">
                <div class="contract-amount-cool">${contrat.montant}</div>
                ${contrat.statut === 'en-attente' ? 
                    `<button class="btn-sign-cool" data-action="sign" data-id="${contrat.id}">✍️ Signer</button>` : 
                    `<button class="btn-download-cool">⬇️ PDF</button>`
                }
            </div>
        </div>
    `).join('');

    const mainContent = `
        <header class="content-header">
            <div>
                <h1>Contrats & Engagements</h1>
                <p class="header-subtitle">Suivez l'état de signature et la validité de vos engagements.</p>
            </div>
            <a href="#/brand/nouveau-contrat" class="btn-new-casting">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>
                Nouveau contrat
            </a>
        </header>

        <div class="stats-summary">
            <div class="stat-box"><div class="stat-box-value">${total}</div><div class="stat-box-label">Total</div></div>
            <div class="stat-box highlight"><div class="stat-box-value" style="color: #4ADE80">${actifs}</div><div class="stat-box-label">Actifs</div></div>
            <div class="stat-box"><div class="stat-box-value" style="color: #FACC15">${enAttente}</div><div class="stat-box-label">En attente</div></div>
        </div>

        <div class="controls-bar">
            <div class="search-castings">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
                <input type="text" placeholder="Rechercher..." id="search-contrat">
            </div>
            <div class="filter-tabs">
                <button class="filter-tab active" data-filter="tous">Tous</button>
                <button class="filter-tab" data-filter="actif">Actifs</button>
                <button class="filter-tab" data-filter="en-attente">En attente</button>
                <button class="filter-tab" data-filter="termine">Terminés</button>
            </div>
        </div>

        <div class="contracts-grid-cool" id="contrats-list">
            ${contratsHTML}
        </div>
    `;

    return `
    <div class="brand-layout">
        ${renderSidebar('contrats')}
        <main class="brand-content">
            ${mainContent}
        </main>
    </div>
    `;
};

contrats.afterRender = () => {
    console.log("✅ Page Contrats chargée");

    const filterTabs = document.querySelectorAll('.filter-tab');
    const contractCards = document.querySelectorAll('.contract-card-cool');

    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            filterTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            const filterValue = this.getAttribute('data-filter');

            contractCards.forEach(card => {
                if (filterValue === 'tous' || card.getAttribute('data-statut') === filterValue) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    const searchInput = document.getElementById('search-contrat');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            contractCards.forEach(card => {
                const text = card.textContent.toLowerCase();
                card.style.display = text.includes(term) ? 'block' : 'none';
            });
        });
    }

    // Animation de signature "Cool"
    const signButtons = document.querySelectorAll('.btn-sign-cool');
    signButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const card = this.closest('.contract-card-cool');
            
            // Animation de succès
            card.style.transform = 'scale(0.95)';
            setTimeout(() => {
                card.setAttribute('data-statut', 'actif');
                card.style.borderColor = 'rgba(74, 222, 128, 0.4)';
                card.style.boxShadow = '0 0 20px rgba(74, 222, 128, 0.15)';
                
                // Mise à jour du badge
                card.querySelector('.status-badge-cool').style.color = '#4ADE80';
                card.querySelector('.status-badge-cool').style.background = 'rgba(74, 222, 128, 0.1)';
                card.querySelector('.status-dot-cool').style.background = '#4ADE80';
                card.querySelector('.status-badge-cool').innerHTML = '<span class="status-dot-cool" style="background: #4ADE80"></span> Actif';
                
                // Remplacer le bouton
                this.outerHTML = '<button class="btn-download-cool">⬇️ PDF</button>';
                card.style.transform = 'scale(1)';
            }, 200);
        });
    });

    const btnLogout = document.getElementById('btn-logout');
    if (btnLogout) {
        btnLogout.addEventListener('click', (e) => {
            e.preventDefault();
            sessionStorage.removeItem('marqueConnectee');
            window.location.href = '/';
        });
    }
};

export default contrats;