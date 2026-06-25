#!/bin/bash
if [ -z "$1" ]; then
    echo "Erreur : tu dois donner un nom de projet."
    echo "Usage : ./newpage.sh NomDuProjet"
    exit 1
fi

NOM=$1

DOSSIER_RACINE="/home/marc-dip/Bureau/$NOM"

MON_PROJET="$DOSSIER_RACINE/MON_PROJET"
PAGE="$MON_PROJET/PAGE"

MARC="$DOSSIER_RACINE/marc.js"

APPJS="$DOSSIER_RACINE/App.js"
ROUTERJS="$DOSSIER_RACINE/router.js"
INDEX="$DOSSIER_RACINE/index.html"

ACCUEIL="$PAGE/ACCUEIL"
INSCRIPTION="$PAGE/INSCRIPTION"
CONNEXION="$PAGE/CONNEXION"

ACCUEILJS="$ACCUEIL/accueil.js"
INSCRIPTIONJS="$INSCRIPTION/inscription.js"
CONNEXIONJS="$CONNEXION/connexion.js"

if [ -d "$DOSSIER_RACINE" ]; then
    echo "Erreur : le projet '$NOM' existe déjà sur le Bureau."
    exit 1
fi

echo "Création des dossiers..."

mkdir -p "$ACCUEIL"
mkdir -p "$INSCRIPTION"
mkdir -p "$CONNEXION"

echo "Dossiers créés."

cat > "$INDEX" << TEMPLATE
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Projet</title>
    <style>
        
    </style>
</head>
<body>
    <div id="app"></div>
    <script type="module" src="./App.js"></script>
</body>
</html>
TEMPLATE
echo "index.html créé."

cat > "$ROUTERJS" << 'TEMPLATE'
const routes = {
    '/': 'accueil',
    '/inscription': 'inscription',
    '/connexion': 'connexion',
    'marc' : 'marc'
};

const render = async (path) => {
    const app = document.getElementById("app");
    const pageName = routes[path];
    if (!pageName) {
        app.innerHTML = "<h1>404 - Page introuvable</h1>";
        return;
    }
    try {
        const pageModule = await import(`./MON_PROJET/PAGE/${pageName.toUpperCase()}/${pageName}.js`);
        const pageComponent = pageModule.default;
        app.innerHTML = pageComponent();
        if (pageComponent.afterRender) {
            pageComponent.afterRender();
        }
    } catch (err) {
        console.error(err);
        app.innerHTML = "<h1>Erreur de chargement</h1>";
    }
};

const handleHashChange = () => {
    const path = window.location.hash.replace("#", "") || "/";
    render(path);
};

export const initRouter = () => {
    window.addEventListener("hashchange", handleHashChange);
    handleHashChange();
};
TEMPLATE
echo "router.js créé."

cat > "$MARC" << TEMPLATE
    const Marc = ()=> \`
        <div class="page-accueil">
        <h1>Accueil</h1>
        <p>Bienvenue sur mon projet</p>
        <a href="#/connexion">Connexion</a>
        <a href="#/inscription">Inscription</a>
        <a href="#marc">Marc</a>
</div>
    \`
    export default Marc;
TEMPLATE
echo "marc créé avec succès !!!"


cat > "$APPJS" << TEMPLATE
import { initRouter } from './router.js';
initRouter();
TEMPLATE
echo "App.js créé."

cat > "$ACCUEILJS" << TEMPLATE
const Accueil = () => \`
<div class="page-accueil">
    <h1>Accueil</h1>
    <p>Bienvenue sur mon projet</p>
    <a href="#/connexion">Connexion</a>
    <a href="#/inscription">Inscription</a>
    <a href="#marc">Inscription</a>
</div>
\`;

export default Accueil;
TEMPLATE
echo "accueil.js créé."

cat > "$INSCRIPTIONJS" << 'TEMPLATE'
const Inscription = () => `
<div class="page-inscription">
    <h1>Inscription</h1>
    <form id="form-inscription">
        <input type="text" id="nom" placeholder="Votre nom" required>
        <input type="email" id="email" placeholder="Votre email" required>
        <input type="password" id="mdp" placeholder="Mot de passe" required>
        <button type="submit"> S'inscrire </button>
     </form>
</div>
`;

export default Inscription;
TEMPLATE
echo "inscription.js créé."

cat > "$CONNEXIONJS" << 'TEMPLATE'
const Connexion = () => `
<div class="page-connexion">
    <h1>Connexion</h1>
    <form id="form-connexion">
        <input type="email" id="email" placeholder="Votre email" required>
        <input ype="password" id="mdp" placeholder="Mot de passe" required>
        <button type="submit"> Se connecter </button>
    </form>
</div>
`;

export default Connexion;
TEMPLATE
echo "connexion.js créé."

echo "Projet '$NOM' créé avec succès."