// src/pages/brand/notifications/notifications.js

import { renderSidebar } from '../sidebar.js';

const notifications = () => {
    // Données fictives enrichies
    const notifsData = [
        { 
            id: 1, type: "candidature", lu: false, date: "Il y a 10 min", 
            titre: "Nouvelle candidature reçue", 
            desc: "Léa Martin a postulé pour votre casting 'Campagne Été 2025'.",
            action: "Voir le profil", lien: "#/brand/candidatures"
        },
        { 
            id: 2, type: "message", lu: false, date: "Il y a 1h", 
            titre: "Nouveau message de Awa Ndiaye", 
            desc: "\"Bonjour, je confirme ma disponibilité pour le shooting de demain.\"",
            action: "Répondre", lien: "#/brand/messagerie"
        },
        { 
            id: 3, type: "contrat", lu: true, date: "Hier", 
            titre: "Contrat signé avec succès", 
            desc: "Marc Dupont a signé le contrat d'exclusivité pour le défilé.",
            action: "Voir le document", lien: "#/brand/contrats"
        },
        { 
            id: 4, type: "systeme", lu: true, date: "Il y a 2 jours", 
            titre: "Rappel : Casting demain", 
            desc: "N'oubliez pas votre casting avec Sofia Rossi à 14h00 au Studio Paris.",
            action: "Voir l'agenda", lien: "#/brand/rendez-vous"
        },
        { 
            id: 5, type: "candidature", lu: false, date: "Il y a 3 jours", 
            titre: "3 nouvelles candidatures", 
            desc: "Votre casting 'Shooting E-commerce' a reçu 3 nouveaux profils.",
            action: "Gérer les candidatures", lien: "#/brand/candidatures"
        }
    ];

    // Configuration des icônes et couleurs par type
    const typeConfig = {
        candidature: { icon: '🎬', color: '#D4AB6A', bg: 'rgba(212, 171, 106, 0.1)' },
        message: { icon: '💬', color: '#60A5FA', bg: 'rgba(96, 165, 250, 0.1)' },
        contrat: { icon: '📄', color: '#4ADE80', bg: 'rgba(74, 222, 128, 0.1)' },
        systeme: { icon: '🔔', color: '#F472B6', bg: 'rgba(244, 114, 182, 0.1)' }
    };

    // Fonction pour générer le HTML d'une notification
    const renderNotif = (notif) => {
        const config = typeConfig[notif.type];
        return `
        <div class="notif-item ${notif.lu ? 'read' : 'unread'}" data-id="${notif.id}" data-type="${notif.type}">
            <div class="notif-icon" style="background: ${config.bg}; color: ${config.color}">
                ${config.icon}
            </div>
            <div class="notif-content">
                <div class="notif-header">
                    <h4 class="notif-title">${notif.titre}</h4>
                    <span class="notif-date">${notif.date}</span>
                </div>
                <p class="notif-desc">${notif.desc}</p>
                <a href="${notif.lien}" class="notif-action">${notif.action} →</a>
            </div>
            ${!notif.lu ? '<div class="notif-unread-dot"></div>' : ''}
        </div>
    `;
    };

    const mainContent = `
        <header class="content-header">
            <div>
                <h1>Notifications</h1>
                <p class="header-subtitle">Restez informé de l'activité de vos castings et de vos talents.</p>
            </div>
            <button class="btn-mark-all" id="btn-mark-all">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                Tout marquer comme lu
            </button>
        </header>

        <!-- Filtres par catégorie -->
        <div class="notif-filters">
            <button class="notif-filter active" data-filter="toutes">Toutes</button>
            <button class="notif-filter" data-filter="candidature">Candidatures</button>
            <button class="notif-filter" data-filter="message">Messages</button>
            <button class="notif-filter" data-filter="contrat">Contrats</button>
            <button class="notif-filter" data-filter="systeme">Système</button>
        </div>

        <!-- Liste des notifications -->
        <div class="notif-list-container" id="notif-list">
            ${notifsData.map(renderNotif).join('')}
        </div>

        <!-- État vide (caché par défaut) -->
        <div class="empty-state-notif" id="empty-state" style="display: none;">
            <div class="empty-icon-notif">🔔</div>
            <h3>Tout est à jour !</h3>
            <p>Vous n'avez aucune nouvelle notification pour le moment.</p>
        </div>
    `;

    return `
    <div class="brand-layout">
        ${renderSidebar('notifications')}
        <main class="brand-content">
            ${mainContent}
        </main>
    </div>
    `;
};

notifications.afterRender = () => {
    console.log("✅ Page Notifications chargée");

    // 1. Filtrage par catégorie
    const filterBtns = document.querySelectorAll('.notif-filter');
    const notifItems = document.querySelectorAll('.notif-item');
    const emptyState = document.getElementById('empty-state');
    const notifList = document.getElementById('notif-list');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            let visibleCount = 0;

            notifItems.forEach(item => {
                if (filter === 'toutes' || item.getAttribute('data-type') === filter) {
                    item.style.display = 'flex';
                    // Petite animation d'apparition
                    item.style.animation = 'slideIn 0.3s ease-out forwards';
                    visibleCount++;
                } else {
                    item.style.display = 'none';
                }
            });

            // Afficher l'état vide si aucun résultat
            emptyState.style.display = visibleCount === 0 ? 'flex' : 'none';
            notifList.style.display = visibleCount === 0 ? 'none' : 'block';
        });
    });

    // 2. Marquer une notification comme lue au clic
    notifItems.forEach(item => {
        item.addEventListener('click', (e) => {
            // Empêcher le déclenchement si on clique sur le lien d'action
            if (e.target.classList.contains('notif-action')) return;

            if (item.classList.contains('unread')) {
                item.classList.remove('unread');
                item.classList.add('read');
                
                // Supprimer le point bleu/doré
                const dot = item.querySelector('.notif-unread-dot');
                if (dot) {
                    dot.style.transform = 'scale(0)';
                    setTimeout(() => dot.remove(), 200);
                }
                
                // Mettre à jour le badge dans la sidebar (simulation)
                updateSidebarBadge();
            }
        });
    });

    // 3. Tout marquer comme lu
    const btnMarkAll = document.getElementById('btn-mark-all');
    btnMarkAll.addEventListener('click', () => {
        notifItems.forEach(item => {
            if (item.classList.contains('unread')) {
                item.classList.remove('unread');
                item.classList.add('read');
                const dot = item.querySelector('.notif-unread-dot');
                if (dot) {
                    dot.style.transform = 'scale(0)';
                    setTimeout(() => dot.remove(), 200);
                }
            }
        });
        updateSidebarBadge();
        
        // Animation du bouton
        btnMarkAll.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4ADE80" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Fait !`;
        setTimeout(() => {
            btnMarkAll.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg> Tout marquer comme lu`;
        }, 2000);
    });

    // Fonction utilitaire pour mettre à jour le badge de la sidebar
    function updateSidebarBadge() {
        const unreadCount = document.querySelectorAll('.notif-item.unread').length;
        const badge = document.querySelector('a[href="#/brand/notifications"] .badge');
        if (badge) {
            badge.textContent = unreadCount;
            if (unreadCount === 0) badge.style.display = 'none';
        }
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

export default notifications;