// 1. Déclaration du tableau
let notes = [12, 8, 15, 10, 17, 6];
let somme = 0; // Accumulateur

// 2. Parcours du tableau avec une boucle for
for (let i = 0; i < notes.length; i++) {
    // Ajouter chaque note à la somme
    // somme += notes[i];
    somme = somme + notes[i];
}

// Calcul de la moyenne
let moyenne = somme / notes.length;
console.log("===== Affichage des la moyenne =====");
console.log("Moyenne de la classe :", moyenne.toFixed(2));

// 3. Comptons les notes >= 10
let nbAdmins = 0; // compteur
for (const note of notes) {
    if (note >= 10) {
        nbAdmins++; // incrémentation du compteur
    }
}

console.log("\n===== Nombre d'étudiant admis =====");
console.log("Nombre d'admis :", nbAdmins);

// 4. Recherche de la note la plus élévée
let max = notes[0]; // initialisation de max avec le premier element du tableau
for (const note of notes) {
    if (note > max) {
        // mettre à jour le maximum
        max = note;
    }
}

console.log("\n===== Affichage de la meilleure note =====");
console.log("Meilleure note : ", max);