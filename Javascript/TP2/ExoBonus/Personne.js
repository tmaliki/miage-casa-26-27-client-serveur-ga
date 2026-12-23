// Déclaration de la classe Personne
// export : permet de rendre la classe accessible depuis d'autres fichiers
export default class Personne {
    // Initialisation des propriétés de la personne
    constructor(matricule, nom, prenom, dateNaiss) {
        this.matricule = matricule;
        this.nom = nom;
        this.prenom = prenom;
        this.dateNaiss = dateNaiss;
    }

    // Afficher les informations de la personne
    afficherInfo() {
        console.log("\n======================================");
        console.log(`Matricule : ${this.matricule}`);
        console.log(`Nom : ${this.nom}`);
        console.log(`Prénom : ${this.prenom}`);
        console.log(`Date de naissance : ${this.dateNaiss}`);
        console.log("======================================\n");
    }
}