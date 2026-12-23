// Déclaration de la classe Emprunt
export class Emprunt {
    constructor(id, livre, abonne, dateEmprunt = new Date().toISOString(), dateRetour = null) {
        this.id = id;
        this.livre = livre;
        this.abonne = abonne;
        this.dateEmprunt = dateEmprunt;
        this.dateRetour = dateRetour;
    }

    // Afficher les détails de l'emprunt
    afficherDetailsEmprunt() {
        console.log("\n======================================");
        console.log(`ID : ${this.id}`);
        console.log(`Livre : ${this.livre.titre}`);
        console.log(`Abonné : ${this.abonne.matricule} - ${this.abonne.nom} ${this.abonne.prenom}`);
        console.log(`Date d'emprunt : ${this.dateEmprunt}`);
        console.log(`Date de retour : ${this.dateRetour ? this.dateRetour : "Non retourné"}`);
        console.log("======================================\n");
    }

    // Vérifier si le livre a été retourné
    estEnRetard() {
        return this.dateRetour !== null;
    }

    // Enregistrer la date de retour
    enregistrerRetour() {
        if (this.estEnRetard()) {
            throw new Error("Ce livre a déjà été retourné.");
        }

        this.dateRetour = new Date().toISOString();
    }
}

// console.log(new Date())
// console.log(new Date().toISOString())