// Table de multiplication de 7

// 1. Déclaration de la variable
const nombre = 7;

// 2. Utilisation de la boucle for
console.log("===== TABLE DE MULTIPLICATION DE 7 =====");
for (let i = 1; i <= 10; i++) {
    // 3. Affichage sous la forme 7 x 3 = 21
    console.log(`${nombre} x ${i} = ${nombre * i}`);
}

// 4. Utilisation d'une fonction
console.log("\n===== UTILISATION  D'UNE FONCTION et PROMPT =====");
function afficherTable(n, stop) {
    console.log(`***** TABLE DE MULTIPLICATION DE ${n} *****`);
    for (let j = 1; j <= stop; j++) {
        console.log(`${n} x ${j} = ${n * j}`);
    }
}

// Test avec la fonction
const nombre2 = parseInt(prompt("Entre un nombre entier : "));
const limite = parseInt(prompt("Entre un nombre entier pour la limite : "));
afficherTable(nombre2, limite); // Appel de la fonction
