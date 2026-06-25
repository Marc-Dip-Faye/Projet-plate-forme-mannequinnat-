const routes = {
    '/brand/intro' : 'intro',
    '/brand/registerMarque' : 'registerMarque',
    '/brand/loginMarque' : 'loginMarque',
    "/brand/choix" : "choix",
    '/brand/dashboard': 'dashboard',
    '/brand/sidebar' : 'sidebar',
    '/brand/decouvrir': 'decouvrir',
    '/brand/favoris': 'favoris',
    '/brand/castings': 'castings',
    '/brand/candidatures': 'candidatures',
    '/brand/rendez-vous': 'rendez-vous',
    '/brand/contrats': 'contrats',
    '/brand/budget': 'budget',
    '/brand/messagerie': 'messagerie',
    '/brand/notifications': 'notifications',
    '/brand/parametres': 'parametres'
};

const render = async (path) => {
    const app = document.getElementById("app");
    const pageName = routes[path] || 'intro';

    try {
        const pageModule = await import(`./src/brand/${pageName}/${pageName}.js`);
        const pageComponent = pageModule.default;
        
        app.innerHTML = pageComponent();
        
        if (pageComponent.afterRender) {
            pageComponent.afterRender();
        }
    } catch (err) {
        app.innerHTML = `<h1 style="color:red; padding:2rem;">Erreur : ${err.message}</h1>`;
    }
};

window.addEventListener("hashchange", () => {
    const path = window.location.hash.replace("#", "") || "/";
    render(path);
});

const initialPath = window.location.hash.replace("#", "") || "/";
render(initialPath);