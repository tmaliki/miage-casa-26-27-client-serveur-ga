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
}

// Déclaration de la classe Etudiant qui hérite de la classe Personne
class Etudiant extends Personne {
    constructor(n, a, niv) {
        super(n, a);
        this.niveau = niv;
    }

    // Redéfinition de la méthode afficherDetails (Polymorphisme)
    afficherDetails() {
        super.afficherDetails();
        console.log("Niveau : ", this.niveau);
    }
}

// Test
const amine = new Etudiant("Amine", 20, "TS2-DI");
amine.afficherDetails();