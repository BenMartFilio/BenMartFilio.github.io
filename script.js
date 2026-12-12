const CLE_CALENDRIER = "ClefcalendrierLau2026";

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

        bouton.dataset.image = imageURL;
        bouton.dataset.description = description;

        sauvegarderOuverture(dateAutorisee);

        revelerCase(bouton);

        afficherImage(imageURL, description);

    } else {
        alert("Ce n'est pas le bon jour !");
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

    image.src = imageURL;
    texte.textContent = description;

    modal.style.display = "flex";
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
    restaurerCases();
    actualiserCasesDisponibles();
});