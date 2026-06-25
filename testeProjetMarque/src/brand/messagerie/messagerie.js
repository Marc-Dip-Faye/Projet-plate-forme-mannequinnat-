// src/pages/brand/messagerie/messagerie.js

import { renderSidebar } from '../sidebar.js';

const messagerie = () => {
    // Données fictives des conversations
    const conversations = [
        { 
            id: 1, nom: "Léa Martin", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80", 
            dernierMessage: "D'accord, je confirme ma présence pour le casting de demain à 10h.", 
            heure: "10:30", nonLus: 2, enLigne: true 
        },
        { 
            id: 2, nom: "Awa Ndiaye", avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&q=80", 
            dernierMessage: "Merci pour le contrat, je l'ai bien reçu et signé !", 
            heure: "Hier", nonLus: 0, enLigne: true 
        },
        { 
            id: 3, nom: "Marc Dupont", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80", 
            dernierMessage: "Est-ce que les frais de déplacement sont pris en charge ?", 
            heure: "Lun", nonLus: 1, enLigne: false 
        },
        { 
            id: 4, nom: "Sofia Rossi", avatar: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=100&q=80", 
            dernierMessage: "Super, hâte de travailler avec vous.", 
            heure: "Dim", nonLus: 0, enLigne: false 
        }
    ];

    // Données fictives des messages pour la conversation active (par défaut : Léa Martin)
    const messagesData = {
        1: [
            { id: 1, sender: "them", text: "Bonjour ! J'ai bien reçu les détails du casting.", heure: "10:15" },
            { id: 2, sender: "me", text: "Bonjour Léa ! Parfait. Le shooting aura lieu au Studio 11ème.", heure: "10:20" },
            { id: 3, sender: "them", text: "Super, je note. Quelle tenue dois-je apporter ?", heure: "10:25" },
            { id: 4, sender: "me", text: "Une tenue noire simple et des talons noirs, merci !", heure: "10:28" },
            { id: 5, sender: "them", text: "D'accord, je confirme ma présence pour le casting de demain à 10h.", heure: "10:30" }
        ]
    };

    // Génération de la liste des conversations
    const conversationsHTML = conversations.map(conv => `
        <div class="chat-item ${conv.id === 1 ? 'active' : ''}" data-id="${conv.id}">
            <div class="chat-avatar-wrapper">
                <img src="${conv.avatar}" alt="${conv.nom}" class="chat-avatar">
                ${conv.enLigne ? '<span class="online-dot"></span>' : ''}
            </div>
            <div class="chat-info">
                <div class="chat-header-row">
                    <span class="chat-name">${conv.nom}</span>
                    <span class="chat-time">${conv.heure}</span>
                </div>
                <div class="chat-preview-row">
                    <span class="chat-preview">${conv.dernierMessage}</span>
                    ${conv.nonLus > 0 ? `<span class="chat-badge">${conv.nonLus}</span>` : ''}
                </div>
            </div>
        </div>
    `).join('');

    // Fonction pour générer les messages d'une conversation
    const renderMessages = (chatId) => {
        const msgs = messagesData[chatId] || [];
        const activeConv = conversations.find(c => c.id === chatId);
        
        return `
            <div class="chat-window-header">
                <div class="chat-window-info">
                    <img src="${activeConv.avatar}" class="chat-window-avatar">
                    <div>
                        <div class="chat-window-name">${activeConv.nom}</div>
                        <div class="chat-window-status">${activeConv.enLigne ? '🟢 En ligne' : '⚪ Hors ligne'}</div>
                    </div>
                </div>
                <button class="btn-icon-chat" title="Options">⋮</button>
            </div>

            <div class="messages-area" id="messages-area">
                ${msgs.map(msg => `
                    <div class="message-bubble ${msg.sender === 'me' ? 'sent' : 'received'}">
                        <div class="message-text">${msg.text}</div>
                        <div class="message-meta">
                            ${msg.heure}
                            ${msg.sender === 'me' ? '<span class="read-receipt">✓✓</span>' : ''}
                        </div>
                    </div>
                `).join('')}
            </div>

            <div class="chat-input-area">
                <button class="btn-attach">📎</button>
                <textarea id="message-input" placeholder="Écrivez votre message..." rows="1"></textarea>
                <button class="btn-send" id="btn-send">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                </button>
            </div>
        `;
    };

    const mainContent = `
        <header class="content-header" style="margin-bottom: 1rem;">
            <h1>Messagerie</h1>
        </header>
        <div class="messaging-container">
            <!-- Panneau Gauche : Liste des conversations -->
            <aside class="chat-list-panel">
                <div class="chat-search">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
                    <input type="text" placeholder="Rechercher une conversation...">
                </div>
                <div class="chat-list" id="chat-list">
                    ${conversationsHTML}
                </div>
            </aside>

            <!-- Panneau Droit : Fenêtre de chat -->
            <main class="chat-window-panel" id="chat-window-panel">
                ${renderMessages(1)}
            </main>
        </div>
    `;

    return `
    <div class="brand-layout">
        ${renderSidebar('messagerie')}
        <main class="brand-content" style="padding: 0; display: flex; flex-direction: column; height: 100%;">
            <div style="padding: 1.5rem 2rem 0.5rem 2rem;">
                ${mainContent}
           
            </div>
        </main>
    </div>
    `;
};

messagerie.afterRender = () => {
    console.log("✅ Page Messagerie chargée");

    let activeChatId = 1;

    // Fonction pour changer de conversation
    const switchChat = (chatId) => {
        activeChatId = chatId;
        
        // Mise à jour visuelle de la liste
        document.querySelectorAll('.chat-item').forEach(item => {
            item.classList.remove('active');
            if (parseInt(item.getAttribute('data-id')) === chatId) {
                item.classList.add('active');
                // Simuler la lecture des messages
                const badge = item.querySelector('.chat-badge');
                if (badge) badge.remove();
            }
        });

        // Re-rendu de la fenêtre de chat
        // Note: Dans une vraie app, on appellerait une fonction de rendu, ici on injecte le HTML
        const chatWindow = document.getElementById('chat-window-panel');
        // Pour simplifier la démo, on recrée le HTML (dans une vraie app, on utiliserait un state)
        // On va simuler le re-rendu en utilisant la logique du composant principal
        // (Astuce: on déclenche un re-render complet de la page pour la démo, ou on manipule le DOM)
        
        // Pour cette démo fluide, on va juste simuler le changement de contenu
        const conversations = [
            { id: 1, nom: "Léa Martin", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80", enLigne: true },
            { id: 2, nom: "Awa Ndiaye", avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&q=80", enLigne: true },
            { id: 3, nom: "Marc Dupont", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80", enLigne: false },
            { id: 4, nom: "Sofia Rossi", avatar: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=100&q=80", enLigne: false }
        ];
        const activeConv = conversations.find(c => c.id === chatId);
        const msgs = [
            { sender: "them", text: "Bonjour, concernant le projet...", heure: "09:00" },
            { sender: "me", text: "Bonjour ! Oui, je regarde ça de suite.", heure: "09:05" }
        ];

        chatWindow.innerHTML = `
            <div class="chat-window-header">
                <div class="chat-window-info">
                    <img src="${activeConv.avatar}" class="chat-window-avatar">
                    <div>
                        <div class="chat-window-name">${activeConv.nom}</div>
                        <div class="chat-window-status">${activeConv.enLigne ? '🟢 En ligne' : '⚪ Hors ligne'}</div>
                    </div>
                </div>
                <button class="btn-icon-chat">⋮</button>
            </div>
            <div class="messages-area" id="messages-area">
                ${msgs.map(msg => `
                    <div class="message-bubble ${msg.sender === 'me' ? 'sent' : 'received'}">
                        <div class="message-text">${msg.text}</div>
                        <div class="message-meta">${msg.heure} ${msg.sender === 'me' ? '<span class="read-receipt">✓✓</span>' : ''}</div>
                    </div>
                `).join('')}
            </div>
            <div class="chat-input-area">
                <button class="btn-attach">📎</button>
                <textarea id="message-input" placeholder="Écrivez votre message..." rows="1"></textarea>
                <button class="btn-send" id="btn-send">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                </button>
            </div>
        `;
        
        scrollToBottom();
        attachSendListener();
    };

    // Écouteurs sur la liste des chats
    document.querySelectorAll('.chat-item').forEach(item => {
        item.addEventListener('click', () => {
            switchChat(parseInt(item.getAttribute('data-id')));
        });
    });

    // Fonction pour scroller en bas des messages
    const scrollToBottom = () => {
        const area = document.getElementById('messages-area');
        if (area) area.scrollTop = area.scrollHeight;
    };
    scrollToBottom();

    // Fonction pour envoyer un message
    const attachSendListener = () => {
        const btnSend = document.getElementById('btn-send');
        const input = document.getElementById('message-input');
        
        if (btnSend && input) {
            const sendMessage = () => {
                const text = input.value.trim();
                if (!text) return;

                const area = document.getElementById('messages-area');
                const newMsgHTML = `
                    <div class="message-bubble sent" style="animation: slideIn 0.3s ease-out;">
                        <div class="message-text">${text}</div>
                        <div class="message-meta">${new Date().toLocaleTimeString('fr-FR', {hour: '2-digit', minute:'2-digit'})} <span class="read-receipt">✓</span></div>
                    </div>
                `;
                area.insertAdjacentHTML('beforeend', newMsgHTML);
                input.value = '';
                scrollToBottom();
            };

            btnSend.addEventListener('click', sendMessage);
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                }
            });
        }
    };
    attachSendListener();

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

export default messagerie;