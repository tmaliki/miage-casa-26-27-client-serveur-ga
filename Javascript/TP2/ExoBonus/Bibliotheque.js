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

    // Méthode pour modifier un auteur
    modifierAuteur(matricule, modifications) {
        const auteur = this.listeAuteurs.find(a => a.matricule === matricule);

        if (!auteur) {
            throw new Error(`Auteur introuvable.`);
        }

        // Ne pas changer le matricule, qui sert à indentifier l'auteur
        const { nom, prenom, dateNaiss, nationalite } = modifications;

        if (nom !== undefined) auteur.nom = nom;
        if (prenom !== undefined) auteur.prenom = prenom;
        if (dateNaiss !== undefined) auteur.dateNaiss = dateNaiss;
        if (nationalite !== undefined) auteur.nationalite = nationalite;

        this.sauvegarder();
        console.log(`Auteur modifié avec succès.`);
    }

    /**
     * Gestion de la sauvegarde des données
     */
    sauvegarder() {
        const donnees = {
            nom: this.nom,
            adresse: this.adresse,
            prochainIdEmprunt: this.prochainIdEmprunt,

            auteurs: this.listeAuteurs.map(a => ({
                matricule: a.matricule,
                nom: a.nom,
                prenom: a.prenom,
                dateNaiss: a.dateNaiss,
                nationalite: a.nationalite
            })),

            livres: this.listeLivres.map(l => ({
                isbn: l.isbn,
                titre: l.titre,
                auteurs: l.auteurs.map(a => a.matricule), // On ne sauvegarde que le matricule de l'auteur
                anneePub: l.anneePub,
                qteDispo: l.qteDispo
            })),

            abonnes: this.listeAbonnes.map(ab => ({
                matricule: ab.matricule,
                nom: ab.nom,
                prenom: ab.prenom,
                dateNaiss: ab.dateNaiss,
                email: ab.email
            })),

            emprunts: this.listeEmprunts.map(e => ({
                id: e.id,
                livre: e.livre.isbn,
                abonne: e.abonne.matricule,
                dateEmprunt: e.dateEmprunt,
                dateRetour: e.dateRetour
            }))
        };

        // enregistrement dans le localStorage
        localStorage.setItem('bibliotheque', JSON.stringify(donnees));
    }
}