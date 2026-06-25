// src/pages/brand/rendez-vous/rendez-vous.js

import { renderSidebar } from '../sidebar.js';

const rendezVous = () => {
    // Données fictives structurées par ordre chronologique
    const rdvs = [
        { 
            id: 1, date: "Aujourd'hui, 15 Juin", heure: "10:00", 
            modele: "Léa Martin", casting: "Campagne Été 2025", 
            type: "presentiel", lieu: "Studio Paris 11ème", statut: "confirme" 
        },
        { 
            id: 2, date: "Aujourd'hui, 15 Juin", heure: "14:30", 
            modele: "Awa Ndiaye", casting: "Défilé Haute Couture", 
            type: "visio", lieu: "Lien Zoom (envoyé)", statut: "en-attente" 
        },
        { 
            id: 3, date: "Demain, 16 Juin", heure: "09:00", 
            modele: "Marc Dupont", casting: "Publicité Montres", 
            type: "fitting", lieu: "Showroom Milan", statut: "confirme" 
        },
        { 
            id: 4, date: "Mercredi, 18 Juin", heure: "16:00", 
            modele: "Sofia Rossi", casting: "Shooting E-commerce", 
            type: "presentiel", lieu: "Studio Dakar", statut: "annule" 
        }
    ];

    // Fonction pour les icônes et badges de type
    const getTypeBadge = (type) => {
        const types = {
            presentiel: { icon: '📍', text: 'Présentiel', color: '#D4AB6A' },
            visio: { icon: '🎥', text: 'Visio', color: '#60A5FA' },
            fitting: { icon: '👗', text: 'Essayage', color: '#F472B6' }
        };
        const t = types[type];
        return `<span class="type-badge" style="color: ${t.color}; background: ${t.color}15">${t.icon} ${t.text}</span>`;
    };

    // Fonction pour les badges de statut
    const getStatutBadge = (statut) => {
        const styles = {
            'confirme': { color: '#4ADE80', bg: 'rgba(74, 222, 128, 0.1)', text: 'Confirmé' },
            'en-attente': { color: '#FACC15', bg: 'rgba(250, 204, 21, 0.1)', text: 'En attente' },
            'annule': { color: '#F87171', bg: 'rgba(248, 113, 113, 0.1)', text: 'Annulé' }
        };
        const s = styles[statut];
        return `<span class="status-pill-rdv" style="color: ${s.color}; background: ${s.bg}">${s.text}</span>`;
    };

    // Regrouper les RDV par jour pour la timeline
    const rdvByDay = {};
    rdvs.forEach(rdv => {
        if (!rdvByDay[rdv.date]) rdvByDay[rdv.date] = [];
        rdvByDay[rdv.date].push(rdv);
    });

    // Génération du HTML de la timeline
    let timelineHTML = '';
    for (const [day, events] of Object.entries(rdvByDay)) {
        const eventsHTML = events.map(rdv => `
            <div class="rdv-event-card" data-id="${rdv.id}" data-statut="${rdv.statut}">
                <div class="rdv-time">${rdv.heure}</div>
                <div class="rdv-content">
                    <div class="rdv-header">
                        <div class="rdv-model">
                            <div class="model-initials">${rdv.modele.split(' ').map(n => n[0]).join('')}</div>
                            <div>
                                <h4>${rdv.modele}</h4>
                                <span class="rdv-casting">${rdv.casting}</span>
                            </div>
                        </div>
                        ${getStatutBadge(rdv.statut)}
                    </div>
                    
                    <div class="rdv-details">
                        ${getTypeBadge(rdv.type)}
                        <span class="rdv-lieu">${rdv.lieu}</span>
                    </div>

                    ${rdv.statut !== 'annule' ? `
                    <div class="rdv-actions">
                        ${rdv.statut === 'en-attente' ? `<button class="btn-rdv btn-confirm" data-action="confirm">Confirmer</button>` : ''}
                        <button class="btn-rdv btn-reschedule" data-action="reschedule">Reporter</button>
                        <button class="btn-rdv btn-cancel" data-action="cancel">Annuler</button>
                    </div>
                    ` : '<div class="rdv-cancelled-msg">Ce rendez-vous a été annulé.</div>'}
                </div>
            </div>
        `).join('');

        timelineHTML += `
            <div class="timeline-day">
                <div class="day-header">${day}</div>
                <div class="day-events">
                    ${eventsHTML}
                </div>
            </div>
        `;
    }

    const mainContent = `
        <header class="content-header">
            <div>
                <h1>Agenda & Rendez-vous</h1>
                <p class="header-subtitle">Gérez vos castings, essayages et visios avec les talents.</p>
            </div>
            <a href="#/brand/nouveau-rdv" class="btn-new-casting">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>
                Nouveau rendez-vous
            </a>
        </header>

        <div class="agenda-container">
            ${timelineHTML}
        </div>
    `;

    return `
    <div class="brand-layout">
        ${renderSidebar('rendez-vous')}
        <main class="brand-content">
            ${mainContent}
        </main>
    </div>
    `;
};

rendezVous.afterRender = () => {
    console.log("✅ Page Rendez-vous chargée");

    // Gestion des actions (Confirmer, Reporter, Annuler) avec animation
    const actionButtons = document.querySelectorAll('.btn-rdv');
    actionButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const card = this.closest('.rdv-event-card');
            const action = this.getAttribute('data-action');
            const rdvId = card.getAttribute('data-id');

            // Animation de transition
            card.style.transition = 'all 0.4s ease';
            card.style.opacity = '0.6';
            card.style.transform = 'scale(0.98)';

            setTimeout(() => {
                if (action === 'confirm') {
                    card.setAttribute('data-statut', 'confirme');
                    // Mise à jour visuelle (simplifiée pour la démo)
                    card.querySelector('.status-pill-rdv').style.color = '#4ADE80';
                    card.querySelector('.status-pill-rdv').style.background = 'rgba(74, 222, 128, 0.1)';
                    card.querySelector('.status-pill-rdv').textContent = 'Confirmé';
                    card.querySelector('.rdv-actions').innerHTML = `
                        <button class="btn-rdv btn-reschedule" data-action="reschedule">Reporter</button>
                        <button class="btn-rdv btn-cancel" data-action="cancel">Annuler</button>
                    `;
                } else if (action === 'cancel') {
                    card.setAttribute('data-statut', 'annule');
                    card.querySelector('.status-pill-rdv').style.color = '#F87171';
                    card.querySelector('.status-pill-rdv').style.background = 'rgba(248, 113, 113, 0.1)';
                    card.querySelector('.status-pill-rdv').textContent = 'Annulé';
                    card.querySelector('.rdv-actions').outerHTML = '<div class="rdv-cancelled-msg">Ce rendez-vous a été annulé.</div>';
                    card.style.borderLeft = '3px solid #F87171';
                }

                // Retour à la normale
                card.style.opacity = '1';
                card.style.transform = 'scale(1)';
                
                // Réattacher les écouteurs sur les nouveaux boutons
                attachActionListeners();
                console.log(`Action ${action} effectuée sur RDV ${rdvId}`);
            }, 300);
        });
    });

    function attachActionListeners() {
        document.querySelectorAll('.btn-rdv').forEach(btn => {
            // Clone pour supprimer les anciens écouteurs et éviter les doubles déclenchements
            const newBtn = btn.cloneNode(true);
            btn.parentNode.replaceChild(newBtn, btn);
            newBtn.addEventListener('click', arguments.callee.caller); // Astuce pour réutiliser la logique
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

export default rendezVous;