const CLE_CALENDRIER = "ClefcalendrierLau2026";

const DELAI_ACTUALISATION = 5 * 60 * 1000;
let derniereActualisation = Date.now();



function verifierActualisation() {

    const maintenant = Date.now();
    if (
        document.visibilityState === "visible" &&
        maintenant - derniereActualisation >= DELAI_ACTUALISATION
    ) {
        window.location.reload();
    }
}

setInterval(verifierActualisation, DELAI_ACTUALISATION);

document.addEventListener("visibilitychange", () => {

    if (document.visibilityState === "visible") {
        verifierActualisation();
    }
});

window.addEventListener("pageshow", () => {
    verifierActualisation();
});





const imagesPrechargees = {};
function prechargerImages() {
    document.querySelectorAll(".case").forEach(bouton => {
        const url = bouton.dataset.image;

        if (url) {
            const image = new Image();
            image.src = url;
            imagesPrechargees[url] = image;
        }
    });

}


const sonOuverture = new Audio("sounds/opening.mp3");
const sonImpossible = new Audio("sounds/cant.mp3");
sonOuverture.volume = 0.5;
sonImpossible.volume = 0.8;
sonOuverture.preload = "auto";
sonImpossible.preload = "auto";

function jouerSonOuverture() {
    sonOuverture.currentTime = 0;
    sonOuverture.play().catch(() => {});
}

function jouerSonCantOpen() {
    sonImpossible.currentTime = 0;
    sonImpossible.play().catch(() => {});
}




function obtenirDateActuelle() {
    const maintenant = new Date();

    return maintenant.getFullYear() + "-" +
        String(maintenant.getMonth() + 1).padStart(2, "0") + "-" +
        String(maintenant.getDate()).padStart(2, "0");
}

function obtenirCasesOuvertes() {
    return JSON.parse(localStorage.getItem(CLE_CALENDRIER) || "[]");
}

function sauvegarderOuverture(date) {
    const cases = obtenirCasesOuvertes();

    if (!cases.includes(date)) {
        cases.push(date);
        localStorage.setItem(CLE_CALENDRIER, JSON.stringify(cases));
    }
}

function verifierDate(dateAutorisee, imageURL, bouton, description) {

    const dateActuelle = obtenirDateActuelle();

    if (dateActuelle >= dateAutorisee) {
        const cases = obtenirCasesOuvertes();
        const premiereOuverture = !cases.includes(dateAutorisee);
        if (premiereOuverture) {
            jouerSonOuverture();
        }
        
        bouton.dataset.image = imageURL;
        bouton.dataset.description = description;

        sauvegarderOuverture(dateAutorisee);
        revelerCase(bouton);
        afficherImage(imageURL, description);

    } else {
        jouerSonCantOpen();
    }
}


function revelerCase(bouton) {

    bouton.classList.add("ouverte");
    bouton.classList.add("revelee");
    bouton.classList.remove("disponible");

    const image = bouton.querySelector(".cadeau");

    image.src = bouton.dataset.image;
}


function afficherImage(imageURL, description) {

    const modal = document.getElementById("image-modal");
    const image = document.getElementById("image-grand-format");
    const texte = document.getElementById("description-image");
    const imagePrechargee = imagesPrechargees[imageURL];

    if (imagePrechargee && imagePrechargee.complete) {
        image.src = imagePrechargee.src;
    } else {
        image.src = imageURL;
    }

    texte.textContent = description;
    image.classList.remove("image-animee");
    texte.classList.remove("texte-anime");
    void image.offsetWidth;
    void texte.offsetWidth;
    modal.style.display = "flex";

    image.classList.add("image-animee");
    texte.classList.add("texte-anime");
}





function restaurerCases() {

    const dateActuelle = obtenirDateActuelle();
    const cases = obtenirCasesOuvertes();

    document.querySelectorAll(".case").forEach(bouton => {

        const date = bouton.dataset.date;

        if (cases.includes(date) && dateActuelle >= date) {
            revelerCase(bouton);
        }

    });
}

function fermerImage(event) {

    const modal = document.getElementById("image-modal");

    if (
        event.target === modal ||
        event.target.classList.contains("fermer")
    ) {
        modal.style.display = "none";
    }
}





function actualiserCasesDisponibles() {

    const dateActuelle = obtenirDateActuelle();

    document.querySelectorAll(".case").forEach(bouton => {

        const date = bouton.dataset.date;

        if (dateActuelle >= date && !bouton.classList.contains("revelee")) {

            bouton.classList.add("disponible");

        } else {

            bouton.classList.remove("disponible");

        }

    });
}




function reinitialiserCalendrier() {

    if (confirm("Réinitialiser toutes les cases ?")) {

        localStorage.removeItem(CLE_CALENDRIER);

        document.querySelectorAll(".case").forEach(bouton => {

            bouton.classList.remove("ouverte", "revelee");
            actualiserCasesDisponibles();

            const image = bouton.querySelector(".cadeau");
            image.src = "";

        });
    }
}


document.addEventListener("DOMContentLoaded", () => {
    prechargerImages();
    restaurerCases();
    actualiserCasesDisponibles();
});