// Déclaration de la classe Livre
export class Livre {
    constructor(isbn, titre, auteurs, anneePub, qteDispo) {
        if (!Number.isInteger(qteDispo) || qteDispo < 0) {
            throw new Error("Quantité de livres invalides.")
        }

        this.isbn = isbn;
        this.titre = titre;
        this.auteurs = auteurs;
        this.anneePub = anneePub;
        this.qteDispo = qteDispo;
    }

    // Afficher les informations du livre
    afficherInfo() {
        console.log("\n======================================");
        console.log(`ISBN : ${this.isbn}`);
        console.log(`Titre : ${this.titre}`);
        console.log(`Auteurs : ${this.auteurs.join(", ")}`);
        console.log(`Année de publication : ${this.anneePub}`);
        console.log(`Quantité disponible : ${this.qteDispo}`);
        console.log("======================================\n");
    }

    // Vérifier la disponibilité du livre
    estDisponible() {
        return this.qteDispo > 0; // true or false
    }
}