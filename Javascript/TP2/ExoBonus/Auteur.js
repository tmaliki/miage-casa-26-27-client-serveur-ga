// importation de la classe Personne
import Personne from './Personne.js';

// Déclaration de la classe Auteur
export class Auteur extends Personne {
    constructor(matricule, nom, prenom, dateNaiss, nationalite) {
        // Initialisation des propriétés héritées de la classe parente
        super(matricule, nom, prenom, dateNaiss);

        // Propriété spécifique à Auteur
        this.nationalite = nationalite;
    }

    // Rédéfinition de la méthode héritée (Polymorphisme)
    afficherInfo() {
        // super.afficherInfo();
        console.log("\n======================================");
        console.log(`Matricule : ${this.matricule}`);
        console.log(`Nom : ${this.nom}`);
        console.log(`Prénom : ${this.prenom}`);
        console.log(`Date de naissance : ${this.dateNaiss}`);
        console.log(`Nationalité : ${this.nationalite}`);
        console.log("======================================\n");
    }

    // Récupérer les livres écrits par cet auteur
    listeLivresEcrites(bibliotheque) {
        
    }
}