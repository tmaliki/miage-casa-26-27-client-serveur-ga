// Déclaration d'une classe en JS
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

// Test
const yassine = new Personne("Yassine", 25);
yassine.afficherDetails();