// 1. Déclaration des variables
const limite = 10;
let somme = 0;
let compteurPairs = 0;

// Partie 1 : Utilisation de la boucle for

// 2. Parcourir les nombres de 1 à limite
console.log("====== Boucle For ======");
for (let i = 1; i <= limite; i++) {
    // 3. Ajouter chaque nombre à la somme
    somme = somme + i;

    // Vérifier si le nombre est pair
    if (i % 2 === 0) {
        // incrémenter le compteur
        // compteurPairs = compteurPairs + 1;
        compteurPairs++;
    }
}
console.log("Limite : " + limite);
console.log("Somme : " + somme);
console.log("Nombre de valeurs paires : " + compteurPairs);

// Partie 2 : Utilisation de la boucle while
somme = 0;
compteurPairs = 0;

console.log("====== Boucle While ======");
let j = 1;
while (j <= limite) {
    somme = somme + j;

    if (j % 2 === 0) {
        compteurPairs++;
    }

    j++;
}

// 4. Affichage
console.log("Limite : " + limite);
console.log("Somme : " + somme);
console.log("Nombre de valeurs paires : " + compteurPairs);