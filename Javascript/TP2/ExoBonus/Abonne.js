// Importation de la classe Personne
import Personne from "./Personne.js";

// Déclaration de la classe Abonne
export class Abonne extends Personne {
    constructor(matricule, nom, prenom, dateNaiss, email) {
        super(matricule, nom, prenom, dateNaiss);
        this.email = email;
    }

    afficherInfo() {
        console.log("\n======================================");
        console.log(`Matricule : ${this.matricule}`);
        console.log(`Nom : ${this.nom}`);
        console.log(`Prénom : ${this.prenom}`);
        console.log(`Date de naissance : ${this.dateNaiss}`);
        console.log(`Adresse email : ${this.email}`);
        console.log("======================================\n");
    }

    // Emprunter un livre
    emprunterLivre(livre, bibliotheque) {

    }

    // Retourner un livre
    rendreLivre(livre, bibliotheque) {

    }

    // Afficher les emprunts non retournés
    afficherLivresEmpruntes(bibliotheque) {
        
    }
}