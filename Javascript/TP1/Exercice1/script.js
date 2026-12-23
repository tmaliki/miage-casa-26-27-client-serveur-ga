// 1) Déclaration des variables
let prenom = "Maliki";
let nom = "TCHEROU";
let age = 34;
let ville = "Casablanca";

// 2) Déclaration de la constante
const nomEcole = "MIAGE Casa";

// 3) Affichage des informations
console.log(`Nom : ${nom}`);
console.log(`Prénom : ${prenom}`);
console.log(`Age : ${age}`);
console.log(`Ville : ${ville}`);
console.log(`Ecole : ${nomEcole}`);

// Affichage par phrase
console.log(`Je m'appelle ${prenom} ${nom}, j'ai ${age} ans, j'habite à ${ville} et j'étudie à ${nomEcole}.`);

console.log("Je m'appelle " +prenom+ " " +nom+ " j'ai " +age+ " ans, j'habite à " +ville+ " et j'étudie à " +nomEcole+ ".");

// 4) Modification de l'age
age = 35;

console.log("***** Après modification de l'age *****");
console.log(`Je m'appelle ${prenom} ${nom}, j'ai ${age} ans, j'habite à ${ville} et j'étudie à ${nomEcole}.`);
