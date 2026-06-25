// src/pages/registerMarque/registerMarque.js

const RegisterMarque = () => `
    <div class="container-marque">
        <!-- GAUCHE : IMAGE & AMBIANCE -->
        <div class="left-marque">
            <div class="left-overlay-marque"></div>
            <div class="left-quote-marque">
                <span class="quote-line1">Développez votre image</span>
                <span class="quote-line2">avec les meilleurs talents.</span>
            </div>
        </div>

        <!-- DROITE : FORMULAIRE MULTI-ÉTAPES -->
        <div class="right-marque">
            <a href="#/" class="logo-link-marque">
                <h1 class="titre-logo-marque">
                    <span class="model-marque">MODEL</span>
                    <span class="face-marque">FACE</span>
                </h1>
            </a>
            <div class="ligne-marque"></div>
            <div class="after-title-marque">ESPACE PROFESSIONNEL</div>
            
            <!-- Indicateur de progression -->
            <div class="step-indicator">
                <span class="step-text">ÉTAPE <span id="current-step-num">1</span> SUR 3</span>
                <div class="step-progress-bar">
                    <div class="step-progress-fill" id="progress-fill"></div>
                </div>
            </div>

            <form class="form-marque" id="formMarque" onsubmit="return false;">
                
                <!-- ÉTAPE 1 : ENTREPRISE -->
                <div class="form-step active" id="step-1">
                    <span class="step-title">Votre Entreprise</span>
                    <div class="field-group-marque">
                        <label>NOM DE LA MARQUE</label>
                        <div class="input-wrapper-marque">
                            <input type="text" id="marque-nom" placeholder="Ex: Maison Dior" required>
                        </div>
                    </div>
                    <div class="field-group-marque">
                        <label>SECTEUR D'ACTIVITÉ</label>
                        <div class="input-wrapper-marque">
                            <select id="marque-secteur" required>
                                <option value="" disabled selected>Sélectionnez votre secteur</option>
                                <option value="luxe">Luxe & Haute Couture</option>
                                <option value="pret-a-porter">Prêt-à-porter</option>
                                <option value="cosmetique">Cosmétique & Beauté</option>
                                <option value="publicite">Agence de Publicité / Média</option>
                                <option value="autre">Autre</option>
                            </select>
                        </div>
                    </div>
                </div>

                <!-- ÉTAPE 2 : CONTACT -->
                <div class="form-step" id="step-2">
                    <span class="step-title">Personne de Contact</span>
                    <div class="field-group-marque">
                        <label>PRÉNOM</label>
                        <div class="input-wrapper-marque">
                            <input type="text" id="contact-prenom" placeholder="Votre prénom" required>
                        </div>
                    </div>
                    <div class="field-group-marque">
                        <label>E-MAIL PROFESSIONNEL</label>
                        <div class="input-wrapper-marque">
                            <input type="email" id="contact-email" placeholder="contact@votre-marque.com" required>
                        </div>
                    </div>
                </div>

                <!-- ÉTAPE 3 : SÉCURITÉ -->
                <div class="form-step" id="step-3">
                    <span class="step-title">Sécurisez votre compte</span>
                    <div class="field-group-marque">
                        <label>MOT DE PASSE</label>
                        <div class="input-wrapper-marque">
                            <input type="password" id="sec-mdp" placeholder="Minimum 8 caractères" required>
                        </div>
                    </div>
                    <div class="checkbox-marque">
                        <input type="checkbox" id="cgu" required>
                        <label for="cgu">J'accepte les <a href="#">Conditions Générales d'Utilisation</a>.</label>
                    </div>
                </div>

                <!-- BOUTONS DE NAVIGATION -->
                <div class="nav-buttons-marque">
                    <button type="button" class="btn-prev-marque" id="btn-prev" style="display: none;">PRÉCÉDENT</button>
                    <button type="button" class="btn-next-marque" id="btn-next">SUIVANT</button>
                </div>
            </form>
        </div>
    </div>
`;

RegisterMarque.afterRender = () => {
    console.log("✅ Formulaire d'inscription Marque chargé");

    let currentStep = 1;
    const totalSteps = 3;

    const btnPrev = document.getElementById("btn-prev");
    const btnNext = document.getElementById("btn-next");

    // Fonction pour changer d'étape
    const changeStep = (direction) => {
        if (direction === 1 && !validateStep(currentStep)) {
            return;
        }

        document.getElementById(`step-${currentStep}`).classList.remove("active");
        currentStep += direction;
        document.getElementById(`step-${currentStep}`).classList.add("active");
        
        document.getElementById("current-step-num").textContent = currentStep;
        document.getElementById("progress-fill").style.width = `${(currentStep / totalSteps) * 100}%`;
        
        btnPrev.style.display = currentStep === 1 ? "none" : "block";
        btnNext.textContent = currentStep === totalSteps ? "CRÉER LE COMPTE MARQUE" : "SUIVANT";
    };

    // Fonction de validation
    const validateStep = (step) => {
        const currentStepEl = document.getElementById(`step-${step}`);
        const requiredInputs = currentStepEl.querySelectorAll("input[required], select[required]");
        let isValid = true;

        requiredInputs.forEach((input) => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = "#E05050";
                setTimeout(() => {
                    input.style.borderColor = "";
                }, 2000);
            }
        });

        return isValid;
    };

    btnPrev?.addEventListener("click", () => changeStep(-1));
    
    btnNext?.addEventListener("click", () => {
        if (currentStep === totalSteps) {
            // 1. Récupérer les données (pour debug)
            const nouvelleMarque = {
                nomMarque: document.getElementById("marque-nom").value,
                secteur: document.getElementById("marque-secteur").value,
                contactPrenom: document.getElementById("contact-prenom").value,
                email: document.getElementById("contact-email").value,
                motdepasse: document.getElementById("sec-mdp").value,
                dateInscription: new Date().toISOString()
            };

            console.log("📝 Données du formulaire :", nouvelleMarque);
            console.log("✅ Inscription terminée ! Redirection vers la page de connexion...");

            // 2. Message de succès
            alert(`Félicitations ${nouvelleMarque.nomMarque}, votre compte est créé !`);
            
            // 3. Redirection vers la page de connexion
            window.location.hash = "/brand/loginMarque";
            
        } else {
            changeStep(1);
        }
    });
};

export default RegisterMarque;