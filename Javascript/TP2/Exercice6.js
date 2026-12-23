// Classe Personne
class Personne {
    // Création d'un constructeur
    constructor(n, a) {
        this.nom = n;
        this.age = a;
    }

    // Ajout d'une méthode à la classe
    afficherDetails() {
        console.log("Nom : ", this.nom);
        console.log("Âge : ", this.age, "ans");
    }

    // Méthode statique pour créer une instance de la classe Personne
    // donnees = { nom: "Toto", age: 30 }
    static creerPersonne(donnees) {
        // return new Personne(donnees.nom, donnees.age);
        return new this(donnees.nom, donnees.age);
    }
}

// Test de la méthode statique
const donnees = { nom: "Toto", age: 30 };
const toto = Personne.creerPersonne(donnees);
toto.afficherDetails();