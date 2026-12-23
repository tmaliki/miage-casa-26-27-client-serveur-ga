// Déclaration d'une classe en JS
class Personne {
    // Création d'un constructeur
    constructor(n, a) {
        this.nom = n;
        this.age = a;
    }
}

// Instanciation de l'objet personne1
const personne1 = new Personne("Alice", 30);

console.log(personne1);
console.log("Nom : ", personne1.nom);
console.log("Âge : ", personne1.age, "ans");