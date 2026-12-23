// 1. Déclaration de la variable ageParticipant
// let ageParticipant = 23;
const ageParticipant = parseInt(prompt("Veuillez saisir votre age :"));
console.log(typeof ageParticipant);

// 2. Vérification
if (ageParticipant < 0) {
    // Cas 1 : Age négatif
    console.log("Age invalide");
} else if (ageParticipant >= 18) {
    // Cas 2 : Un adulte
    console.log("Accès autorisé");
} else {
    // Cas 3 : Un mineur
    console.log("Accès refusé");
}