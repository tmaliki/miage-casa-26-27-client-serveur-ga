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

// Déclaration de la classe Etudiant
class Etudiant extends Personne {
    constructor(n, a, niv) {
        super(n, a);
        this.niveau = niv;
    }

    afficherNiveau() {
        console.log("Niveau : ", this.niveau);
    }
}

// Création d'une instance de la classe Etudiant
const karim = new Etudiant("Karim", 22, "Master");
karim.afficherDetails();
karim.afficherNiveau();