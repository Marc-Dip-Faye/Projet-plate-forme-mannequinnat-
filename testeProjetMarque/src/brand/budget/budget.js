// src/pages/brand/budget/budget.js

import { renderSidebar } from '../sidebar.js';

const budget = () => {
    // Données fictives
    const budgetTotal = 150000;
    const depenseMois = 23500;
    const reste = budgetTotal - depenseMois;
    const pourcentageConsomme = Math.round((depenseMois / budgetTotal) * 100);

    const categories = [
        { nom: "Castings & Shootings", montant: 45000, pourcentage: 45, color: "#D4AB6A" },
        { nom: "Contrats & Cachets", montant: 30000, pourcentage: 30, color: "#60A5FA" },
        { nom: "Événements & Défilés", montant: 15000, pourcentage: 15, color: "#F472B6" },
        { nom: "Frais divers", montant: 10000, pourcentage: 10, color: "#9CA3AF" }
    ];

    const transactions = [
        { id: 1, date: "12 Juin 2025", desc: "Cachet Shooting Été - Léa Martin", categorie: "Castings", montant: -2500, type: "debit" },
        { id: 2, date: "10 Juin 2025", titre: "Virement Client - Campagne Pub", desc: "Remboursement frais avance", categorie: "Revenus", montant: 15000, type: "credit" },
        { id: 3, date: "08 Juin 2025", desc: "Location Studio Paris 11ème", categorie: "Frais divers", montant: -800, type: "debit" },
        { id: 4, date: "05 Juin 2025", desc: "Contrat Exclusivité - Awa Ndiaye", categorie: "Contrats", montant: -12000, type: "debit" },
        { id: 5, date: "01 Juin 2025", desc: "Frais d'agence (5%)", categorie: "Frais divers", montant: -600, type: "debit" }
    ];

    const categoriesHTML = categories.map(cat => `
        <div class="budget-cat-item">
            <div class="budget-cat-header">
                <span>${cat.nom}</span>
                <span class="budget-cat-amount">${cat.montant.toLocaleString('fr-FR')} €</span>
            </div>
            <div class="progress-track">
                <div class="progress-fill" style="width: 0%; background: ${cat.color}" data-width="${cat.pourcentage}%"></div>
            </div>
            <div class="budget-cat-percent">${cat.pourcentage}% du total</div>
        </div>
    `).join('');

    const transactionsHTML = transactions.map(t => `
        <div class="transaction-row">
            <div class="trans-icon ${t.type === 'credit' ? 'trans-credit' : 'trans-debit'}">
                ${t.type === 'credit' ? '↗️' : '↘️'}
            </div>
            <div class="trans-info">
                <div class="trans-desc">${t.desc}</div>
                <div class="trans-meta">${t.date} · ${t.categorie}</div>
            </div>
            <div class="trans-amount ${t.type === 'credit' ? 'amount-credit' : 'amount-debit'}">
                ${t.type === 'credit' ? '+' : ''}${t.montant.toLocaleString('fr-FR')} €
            </div>
        </div>
    `).join('');

    const mainContent = `
        <header class="content-header">
            <div>
                <h1>Budget & Finances</h1>
                <p class="header-subtitle">Suivez vos dépenses, vos engagements et votre trésorerie en temps réel.</p>
            </div>
            <button class="btn-new-casting" onclick="alert('Export PDF en cours de développement')">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                Exporter
            </button>
        </header>

        <!-- 1. MÉTRIQUES PRINCIPALES -->
        <div class="budget-metrics-grid">
            <div class="metric-card main-budget-card">
                <div class="metric-label">Budget Total Annuel</div>
                <div class="metric-value gold-text">${budgetTotal.toLocaleString('fr-FR')} €</div>
                <div class="metric-trend">↑ +12% vs l'année dernière</div>
                <div class="budget-mini-progress">
                    <div class="mini-progress-fill" style="width: ${pourcentageConsomme}%"></div>
                </div>
                <div class="metric-subtext">${pourcentageConsomme}% consommé ce mois</div>
            </div>
            <div class="metric-card">
                <div class="metric-label">Dépensé ce mois</div>
                <div class="metric-value">${depenseMois.toLocaleString('fr-FR')} €</div>
            </div>
            <div class="metric-card highlight-card">
                <div class="metric-label">Reste disponible</div>
                <div class="metric-value" style="color: #4ADE80">${reste.toLocaleString('fr-FR')} €</div>
            </div>
            <div class="metric-card">
                <div class="metric-label">Transactions</div>
                <div class="metric-value">${transactions.length}</div>
                <div class="metric-subtext">Ce mois-ci</div>
            </div>
        </div>

        <!-- 2. GRAPHIQUE ET CATÉGORIES -->
        <div class="budget-charts-row">
            <div class="chart-card">
                <h3 class="section-title">Évolution des dépenses (6 derniers mois)</h3>
                <div class="chart-container">
                    <canvas id="budgetChart"></canvas>
                </div>
            </div>
            <div class="categories-card">
                <h3 class="section-title">Répartition par catégorie</h3>
                <div class="categories-list">
                    ${categoriesHTML}
                </div>
            </div>
        </div>

        <!-- 3. TRANSACTIONS RÉCENTES -->
        <div class="transactions-card">
            <div class="card-header-flex">
                <h3 class="section-title">Transactions récentes</h3>
                <a href="#" class="view-all-link">Voir tout</a>
            </div>
            <div class="transactions-list">
                ${transactionsHTML}
            </div>
        </div>
    `;

    return `
    <div class="brand-layout">
        ${renderSidebar('budget')}
        <main class="brand-content">
            ${mainContent}
        </main>
    </div>
    `;
};

budget.afterRender = () => {
    console.log("✅ Page Budget chargée");

    // 1. Animation des barres de progression
    setTimeout(() => {
        document.querySelectorAll('.progress-fill').forEach(bar => {
            bar.style.width = bar.getAttribute('data-width');
        });
    }, 100);

    // 2. Initialisation du Graphique Chart.js (Style Premium)
    const ctx = document.getElementById('budgetChart');
    if (ctx) {
        const chartCtx = ctx.getContext('2d');
        
        // Dégradé doré pour la courbe
        const gradient = chartCtx.createLinearGradient(0, 0, 0, 300);
        gradient.addColorStop(0, 'rgba(212, 171, 106, 0.4)');
        gradient.addColorStop(1, 'rgba(212, 171, 106, 0.0)');

        new Chart(chartCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'],
                datasets: [{
                    label: 'Dépenses (€)',
                    data: [12000, 19000, 15000, 25000, 22000, 23500],
                    borderColor: '#D4AB6A',
                    backgroundColor: gradient,
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4, // Courbe lisse et élégante
                    pointBackgroundColor: '#0a0a0a',
                    pointBorderColor: '#D4AB6A',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: '#1a1a1a',
                        titleColor: '#D4AB6A',
                        bodyColor: '#f0ebe0',
                        borderColor: 'rgba(212, 171, 106, 0.3)',
                        borderWidth: 1,
                        padding: 12,
                        displayColors: false,
                        callbacks: {
                            label: function(context) {
                                return context.parsed.y.toLocaleString('fr-FR') + ' €';
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(255, 255, 255, 0.05)', drawBorder: false },
                        ticks: { 
                            color: '#888888', 
                            font: { size: 11 },
                            callback: function(value) { return value / 1000 + 'k €'; }
                        }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { color: '#888888', font: { size: 11 } }
                    }
                }
            }
        });
    }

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

export default budget;