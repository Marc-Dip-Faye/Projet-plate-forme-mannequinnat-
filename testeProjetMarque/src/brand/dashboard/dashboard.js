// src/pages/brand/dashboard/dashboard.js

import { renderSidebar } from '../sidebar.js';

const dashboard = () => {
    const mainContent = `
        <header class="content-header">
            <div>
                <h1>Vue d'ensemble</h1>
                <p class="header-subtitle">Bienvenue, suivez l'activité de votre marque en temps réel.</p>
            </div>
            <div class="header-actions">
                <a href="#/brand/nouveau-casting" class="btn-new-casting">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>
                    Nouveau casting
                </a>
                <select class="period-select">
                    <option>30 derniers jours</option>
                    <option>Ce mois-ci</option>
                </select>
                <div class="user-badge" id="header-user-badge">Marque</div>
            </div>
        </header>

        <!-- KPI Cards Premium -->
        <div class="kpi-grid">
            <div class="kpi-card kpi-castings" data-animate="1">
                <div class="kpi-header">
                    <div class="kpi-icon-wrap icon-castings">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
                    </div>
                    <span class="kpi-trend-badge trend-up">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="18 15 12 9 6 15"/></svg>
                    </span>
                </div>
                <div class="kpi-title">Castings Actifs</div>
                <div class="kpi-value" id="kpi-castings">0</div>
                <div class="kpi-trend" id="kpi-castings-trend">Aucun casting en cours</div>
            </div>

            <div class="kpi-card kpi-candidatures" data-animate="2">
                <div class="kpi-header">
                    <div class="kpi-icon-wrap icon-candidatures">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><polyline points="17 11 19 13 23 9"/></svg>
                    </div>
                    <span class="kpi-trend-badge trend-up">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="18 15 12 9 6 15"/></svg>
                    </span>
                </div>
                <div class="kpi-title">Nouvelles Candidatures</div>
                <div class="kpi-value" id="kpi-candidatures">0</div>
                <div class="kpi-trend" id="kpi-candidatures-trend">Aucune candidature</div>
            </div>

            <div class="kpi-card kpi-rdv" data-animate="3">
                <div class="kpi-header">
                    <div class="kpi-icon-wrap icon-rdv">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                    </div>
                    <span class="kpi-trend-badge trend-neutral">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="5" y1="12" x2="19" y2="12"/></svg>
                    </span>
                </div>
                <div class="kpi-title">Rendez-vous à venir</div>
                <div class="kpi-value" id="kpi-rdv">0</div>
                <div class="kpi-trend" id="kpi-rdv-trend">Aucun rendez-vous</div>
            </div>

            <div class="kpi-card kpi-favoris" data-animate="4">
                <div class="kpi-header">
                    <div class="kpi-icon-wrap icon-favoris">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                    </div>
                    <span class="kpi-trend-badge trend-neutral">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="5" y1="12" x2="19" y2="12"/></svg>
                    </span>
                </div>
                <div class="kpi-title">Talents en Shortlist</div>
                <div class="kpi-value" id="kpi-favoris">0</div>
                <div class="kpi-trend" id="kpi-favoris-trend">Aucun favori</div>
            </div>
        </div>

        <!-- Graphique Premium -->
        <!-- Graphique Premium Amélioré -->
<div class="chart-container-premium" data-animate="5">
    <div class="chart-header-premium">
        <div class="chart-header-left">
            <div class="chart-title-group">
                <h3 class="chart-title">Évolution des candidatures</h3>
                <p class="chart-subtitle">Analyse de l'activité sur votre compte</p>
            </div>
            <div class="chart-period-selector">
                <button class="period-btn" data-period="7">7j</button>
                <button class="period-btn active" data-period="30">30j</button>
                <button class="period-btn" data-period="90">90j</button>
                <button class="period-btn" data-period="365">12m</button>
            </div>
        </div>
        <div class="chart-stats-mini">
            <div class="mini-stat">
                <span class="mini-stat-label">Total</span>
                <span class="mini-stat-value" id="chart-total">0</span>
            </div>
            <div class="mini-stat-divider"></div>
            <div class="mini-stat">
                <span class="mini-stat-label">Moyenne/jour</span>
                <span class="mini-stat-value" id="chart-average">0</span>
            </div>
            <div class="mini-stat-divider"></div>
            <div class="mini-stat">
                <span class="mini-stat-label">Pic</span>
                <span class="mini-stat-value" id="chart-peak">0</span>
            </div>
        </div>
    </div>
    
    <div class="chart-legend-premium">
        <div class="legend-item">
            <span class="legend-indicator"></span>
            <span class="legend-label">Candidatures reçues</span>
        </div>
        <div class="legend-item">
            <span class="legend-indicator legend-indicator-ghost"></span>
            <span class="legend-label">Objectif</span>
        </div>
    </div>

    <div class="chart-wrapper-premium">
        <canvas id="candidaturesChart"></canvas>
        <div class="chart-empty-state" id="chart-empty-state">
            <div class="empty-chart-visual">
                <svg class="empty-chart-icon" viewBox="0 0 120 80" fill="none">
                    <path d="M10 70 L10 10 L110 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                    <path d="M10 70 L30 50 L50 55 L70 35 L90 45 L110 25" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 4" opacity="0.3"/>
                    <circle cx="30" cy="50" r="3" fill="currentColor" opacity="0.3"/>
                    <circle cx="50" cy="55" r="3" fill="currentColor" opacity="0.3"/>
                    <circle cx="70" cy="35" r="3" fill="currentColor" opacity="0.3"/>
                    <circle cx="90" cy="45" r="3" fill="currentColor" opacity="0.3"/>
                    <circle cx="110" cy="25" r="3" fill="currentColor" opacity="0.3"/>
                </svg>
            </div>
            <div class="empty-chart-content">
                <h4>Préparez votre premier casting</h4>
                <p>Votre graphique s'animerera dès que vous recevrez des candidatures de talents</p>
                <a href="#/brand/nouveau-casting" class="empty-chart-cta">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>
                    Créer un casting
                </a>
            </div>
        </div>
    </div>
</div>
        <!-- Tableau Premium -->
        <div class="table-container" data-animate="6">
            <div class="table-header">
                <div>
                    <h3 class="table-title">Dernières candidatures</h3>
                    <p class="table-subtitle">Les profils les plus récents à traiter</p>
                </div>
                <a href="#/brand/candidatures" class="table-link">Voir tout →</a>
            </div>
            <div class="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>Mannequin</th>
                            <th>Casting concerné</th>
                            <th>Date</th>
                            <th>Statut</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody id="candidatures-table-body">
                        <tr class="empty-row">
                            <td colspan="5">
                                <div class="empty-table">
                                    <div class="empty-icon">📭</div>
                                    <p>Aucune candidature reçue pour le moment</p>
                                    <span>Les nouvelles candidatures apparaîtront ici</span>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    `;

    return `
    <div class="brand-layout">
        ${renderSidebar('dashboard')}
        <main class="brand-content">
            ${mainContent}
        </main>
    </div>
    `;
};

dashboard.afterRender = async () => {
    console.log("✅ Dashboard chargé");

    // Animations d'entrée échelonnées
    const animatedElements = document.querySelectorAll('[data-animate]');
    animatedElements.forEach((el, index) => {
        setTimeout(() => {
            el.classList.add('animate-in');
        }, index * 100);
    });

    // 1. Afficher le nom de la marque connectée
    const marque = JSON.parse(sessionStorage.getItem("marqueConnectee") || '{"nomMarque": "Marque"}');
    const headerBadge = document.getElementById('header-user-badge');
    if (headerBadge) headerBadge.textContent = marque.nomMarque;

    // 2. Initialiser le graphique TOUJOURS (même sans json-server)
    const ctx = document.getElementById('candidaturesChart');
    if (ctx) {
        const chartCtx = ctx.getContext('2d');
        
        const gradient = chartCtx.createLinearGradient(0, 0, 0, 300);
        gradient.addColorStop(0, 'rgba(212, 171, 106, 0.15)');
        gradient.addColorStop(1, 'rgba(212, 171, 106, 0)');

        const chartData = [0, 0, 0, 0, 0, 0, 0];
        const hasData = chartData.some(val => val > 0);

        new Chart(chartCtx, {
            type: 'line',
            data: {
                labels: ['1 Nov', '5 Nov', '10 Nov', '15 Nov', '20 Nov', '25 Nov', '30 Nov'],
                datasets: [{
                    label: 'Candidatures',
                    data: chartData,
                    borderColor: hasData ? '#D4AB6A' : 'rgba(212, 171, 106, 0.3)',
                    backgroundColor: gradient,
                    borderWidth: hasData ? 3 : 2,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#0a0a0a',
                    pointBorderColor: hasData ? '#D4AB6A' : 'rgba(212, 171, 106, 0.4)',
                    pointBorderWidth: 2,
                    pointRadius: hasData ? 5 : 3,
                    pointHoverRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    intersect: false,
                    mode: 'index'
                },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        enabled: hasData,
                        backgroundColor: 'rgba(20, 20, 20, 0.95)',
                        titleColor: '#D4AB6A',
                        bodyColor: '#f0ebe0',
                        borderColor: 'rgba(212, 171, 106, 0.3)',
                        borderWidth: 1,
                        padding: 14,
                        cornerRadius: 8,
                        displayColors: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        min: 0,
                        max: 10,
                        grid: { 
                            color: 'rgba(255, 255, 255, 0.04)',
                            drawBorder: false
                        },
                        ticks: { 
                            color: '#666', 
                            font: { size: 11 },
                            padding: 10,
                            stepSize: 2
                        }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { 
                            color: '#666', 
                            font: { size: 11 },
                            padding: 10
                        }
                    }
                }
            }
        });

        // // Ajouter l'overlay "Aucune donnée"
        // if (!hasData) {
        //     const chartWrapper = ctx.parentElement;
        //     const emptyOverlay = document.createElement('div');
        //     emptyOverlay.className = 'chart-empty-overlay';
        //     emptyOverlay.innerHTML = `
        //         <div class="chart-empty-content">
        //             <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        //                 <path d="M3 3v18h18"/>
        //                 <path d="M7 14l4-4 4 4 5-5"/>
        //             </svg>
        //             <div class="chart-empty-text">
        //                 <h4>Aucune donnée pour le moment</h4>
        //                 <p>Les statistiques apparaîtront ici dès que vous recevrez des candidatures</p>
        //             </div>
        //         </div>
        //     `;
        //     chartWrapper.appendChild(emptyOverlay);
        // }
    }

    // 3. Récupérer les données depuis json-server (optionnel)
    try {
        const castingsResponse = await fetch('http://localhost:3000/castings');
        const castings = await castingsResponse.json();
        const castingsActifs = castings.filter(c => c.statut === 'actif').length;

        const candidaturesResponse = await fetch('http://localhost:3000/candidatures');
        const candidatures = await candidaturesResponse.json();
        const totalCandidatures = candidatures.length;

        const rdvResponse = await fetch('http://localhost:3000/rendez-vous');
        const rdvs = await rdvResponse.json();
        const rdvAVenir = rdvs.filter(r => r.statut === 'confirme').length;

        const favorisIds = JSON.parse(localStorage.getItem(`favoris_marque_${marque.id}`) || '[]');
        const totalFavoris = favorisIds.length;

        // Mise à jour des KPIs
        document.getElementById('kpi-castings').textContent = castingsActifs || 0;
        document.getElementById('kpi-castings-trend').textContent = 
            castingsActifs > 0 ? `${castingsActifs} casting${castingsActifs > 1 ? 's' : ''} en cours` : 'Aucun casting en cours';

        document.getElementById('kpi-candidatures').textContent = totalCandidatures || 0;
        document.getElementById('kpi-candidatures-trend').textContent = 
            totalCandidatures > 0 ? `${totalCandidatures} candidature${totalCandidatures > 1 ? 's' : ''} reçue${totalCandidatures > 1 ? 's' : ''}` : 'Aucune candidature';

        document.getElementById('kpi-rdv').textContent = rdvAVenir || 0;
        document.getElementById('kpi-rdv-trend').textContent = 
            rdvAVenir > 0 ? `${rdvAVenir} rendez-vous confirmé${rdvAVenir > 1 ? 's' : ''}` : 'Aucun rendez-vous';

        document.getElementById('kpi-favoris').textContent = totalFavoris || 0;
        document.getElementById('kpi-favoris-trend').textContent = 
            totalFavoris > 0 ? `${totalFavoris} talent${totalFavoris > 1 ? 's' : ''} en shortlist` : 'Aucun favori';

        // Mise à jour du tableau
        const tableBody = document.getElementById('candidatures-table-body');
        if (candidatures.length === 0) {
            tableBody.innerHTML = `
                <tr class="empty-row">
                    <td colspan="5">
                        <div class="empty-table">
                            <div class="empty-icon">📭</div>
                            <p>Aucune candidature reçue pour le moment</p>
                            <span>Les nouvelles candidatures apparaîtront ici</span>
                        </div>
                    </td>
                </tr>
            `;
        } else {
            tableBody.innerHTML = candidatures.slice(0, 5).map(cand => `
                <tr>
                    <td>
                        <div class="model-cell">
                            <img src="${cand.image || 'https://via.placeholder.com/40'}" class="model-avatar" alt="${cand.mannequin}">
                            <div>
                                <div class="model-name">${cand.mannequin}</div>
                                <div class="model-meta">${cand.ville} · ${cand.age} ans</div>
                            </div>
                        </div>
                    </td>
                    <td><span class="casting-name">${cand.casting}</span></td>
                    <td><span class="date-cell">${cand.date}</span></td>
                    <td><span class="status-badge status-${cand.statut}">${cand.statut}</span></td>
                    <td><button class="action-btn">Voir profil</button></td>
                </tr>
            `).join('');
        }

    } catch (error) {
        console.warn("⚠️ json-server non disponible, affichage des valeurs par défaut");
        // Les KPIs restent à 0, c'est normal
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

export default dashboard;