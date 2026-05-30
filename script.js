//Selectionner les balises HTML 
const inputBox = document.querySelector("#input-box");
const Addbutton = document.querySelector("#Addbutton");
const listcontainer = document.querySelector("#list-container");

//Liste des taches (chargées depuis le LocalStorage s'il existe, sinon liste par défaut)
let taches = JSON.parse(localStorage.getItem("taches")) || [];

//Fonction pour sauvegarder les tâches dans le LocalStorage
function sauvegarderTaches() {
    localStorage.setItem("taches", JSON.stringify(taches));
}

//Fonction d'affichage
function afficherTaches() {
    listcontainer.innerHTML = "";
    sauvegarderTaches(); // Sauvegarde l'état actuel des tâches à chaque rendu
    taches.forEach(function (tache) {
        let listItem = document.createElement("li");
        listItem.textContent = tache.texte;

        let span = document.createElement("span");
        span.textContent = "\u00D7";
        span.addEventListener("click", function (event) {
            event.stopPropagation(); // Empêche le clic de se propager au parent (listItem)
            deleteTache(tache.id);
        });
        listItem.appendChild(span);

        if (tache.statut === "termine") {
            listItem.classList.add("checked");
        }

        listItem.addEventListener("click", function () {
            if (tache.statut === "en cours") {
                tache.statut = "termine";
            }
            else {
                tache.statut = "en cours";
            }
            afficherTaches();
        });
        listcontainer.appendChild(listItem);
    });
}

//Gestionnaire d'événement sur le button
Addbutton.addEventListener("click", addTask);

//Ergonomie clavier
inputBox.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});

//Fonction ajouter
function addTask() {
    if (inputBox.value === "") {
        alert("Vous devez écrire quelque chose");
    }
    else {
        const nouvelleTache = {
            id: Date.now(),
            texte: inputBox.value,
            statut: "en cours"
        };

        taches.push(nouvelleTache);
        inputBox.value = "";
        afficherTaches();
    }
}

function deleteTache(id) {
    taches = taches.filter(function (tache) {
        return tache.id !== id;
    });
    afficherTaches();
}
afficherTaches();

