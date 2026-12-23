// Classe Personne (Encapsulation)
class Personne {
    #age; // Propriété privée

    // Création d'un constructeur
    constructor(n, a) {
        this.nom = n;
        this.setAge(a);
    }

    // Déclaration du getter
    getAge() {
        return this.#age;
    }

    // Déclaration du setter
    setAge(nouvelAge) {
        if (Number.isInteger(nouvelAge) && nouvelAge >= 0) {
            this.#age = nouvelAge;
        } else {
            console.error("Erreur : Age invalide.");
        }
    }

    // Méthode pour afficher les détails de la personne
    afficherDetails() {
        console.log(`Nom : ${this.nom}`);
        console.log(`Âge : ${this.getAge()} ans`);
    }
}

// Création d'une instance / un objet de la classe Personne
const toto = new Personne("Toto", 30);
console.log("Age : ", toto.getAge()); // Affichage de l'age à partir du getter

// Affichage des informations de la personne
toto.afficherDetails();

// Modification de l'age
console.log("\nAprès modification : ");
toto.setAge(35);
console.log("Age : ", toto.getAge());

// Test d'un age invalide
console.log("\nCas d'age invalide : ");
toto.setAge(-5);