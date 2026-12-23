// Importation
import { Auteur } from "./Auteur.js";
import { Abonne } from "./Abonne.js";
import { Livre } from "./Livre.js";
import { Emprunt } from "./Emprunt.js";

// Déclaration de la classe Bibliotheque
export class Bibliotheque {
    constructor(nom, adresse) {
        this.nom = nom;
        this.adresse = adresse;

        this.listeAuteurs = [];
        this.listeLivres = [];
        this.listeAbonnes = [];
        this.listeEmprunts = [];
    }

    /** =================================
     * Gestion des auteurs
    =================================== */
    // Méthode d'ajout d'un auteur
    ajouterAuteur(auteur) {
        if (!(auteur instanceof Auteur)) {
            throw new Error("L'objet doit être un Auteur.")
        }

        const existe = this.listeAuteurs.some(a => a.matricule === auteur.matricule);
        if (existe) {
            throw new Error(`L'auteur avec le matricule ${auteur.matricule} existe déjà.`);
        }

        this.listeAuteurs.push(auteur);
        this.sauvegarder(); // pour sauvegarder dans le localStorage

        console.log(`Auteur ajouté avec succès.`);
    }
}