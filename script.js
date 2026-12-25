
var inscriptions = [];

// Ajouter une inscription
document.getElementById("formInscription").addEventListener("submit", function(event) {

    event.preventDefault();

    var nom = document.getElementById("nom").value;
    var age = document.getElementById("age").value;
    var activite = document.getElementById("activite").value;
    var date = new Date().toLocaleString;

    inscriptions.push({
        nom: nom,
        age: age,
        activite: activite,
        date: date
    });

    document.getElementById("formInscription").reset();

    afficherInscriptions();
});

// Afficher les inscriptions
function afficherInscriptions() {

    var liste = document.getElementById("listeInscriptions");
    var recherche = document.getElementById("recherche").value;

    liste.innerHTML = "";

    for (var i = 0; i < inscriptions.length; i++) {

        if (inscriptions[i].nom.indexOf(recherche) != -1) {

            var ligne = document.createElement("tr");

            var valeurs = [
                i + 1,
                inscriptions[i].nom,
                inscriptions[i].age,
                inscriptions[i].activite,
                inscriptions[i].date
            ];

            for (var j = 0; j < valeurs.length; j++) {
                var cellule = document.createElement("td");
                cellule.textContent = valeurs[j];
                ligne.appendChild(cellule);
            }

            var action = document.createElement("td");
            var bouton = document.createElement("button");

            bouton.innerHTML = '<i class="fa-solid fa-trash"></i> Supprimer';
            bouton.setAttribute("onclick", "supprimerInscription(" + i + ")");

            action.appendChild(bouton);
            ligne.appendChild(action);
            liste.appendChild(ligne);
        }
    }

    document.getElementById("total").innerHTML = inscriptions.length;
}

// Supprimer une inscription
function supprimerInscription(index) {

    inscriptions.splice(index, 1);

    afficherInscriptions();
}

// Rechercher un participant
document.getElementById("recherche").addEventListener("input", afficherInscriptions);

// Affichage initial
afficherInscriptions();
