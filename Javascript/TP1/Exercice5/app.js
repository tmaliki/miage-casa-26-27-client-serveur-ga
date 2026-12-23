// Partie 1 : Fonction nommée ou déclarative
function additionner(a, b) {
    // const somme = a + b;
    // return somme;

    return a + b;
}

// Test de la fonction
console.log("====== *****Fonction nommée ou déclarative***** ======");
console.log(additionner(8, 4)); // Affiche 12

const somme =  additionner(15, 7);
console.log(somme); // Affiche 22

// Partie 2 : Fonction anonyme
const calculerAire = function (longueur, largeur) {
    const aire = longueur * largeur;
    return aire;
};

// Test de la fonction
console.log("====== *****Fonction anonyme***** ======");
console.log(calculerAire(5, 3)); // Affiche 15
console.log(calculerAire(10, 4)); // Affiche 40

// Partie 3 : Fonction fléchée
const estPair = (nombre) => {
    // condition ternaire
    // return (nombre % 2 === 0) ? true : false;

    // solution pro
    return nombre % 2 === 0;
}

// Test de la fonction
console.log("====== *****Fonction fléchée***** ======");
console.log(estPair(7)); // Affiche false
console.log(estPair(12)); // Affiche true
console.log(estPair(15)); // Affiche false
console.log(estPair(20)); // Affiche true