// 1. Déclaration de variable
// parseFloat : pour formatter une chaine en nombre réel
const note = parseFloat(prompt("Entrez une note entre 0 et 20) : "));

// Vérificaton
if (note < 0 || note > 20) {
    console.log("Note invalide.");
    alert("Veuillez entrer une note valide.");
} else if (note >= 16 && note <= 20) {
    console.log("Excellent");
    alert("Votre appréciation : Excellent");
} else if (note >= 14 && note < 16) {
    console.log("Bien");
    alert("Votre appréciation : Bien");
} else if (note >= 12 && note < 14) {
    console.log("Assez bien");
    alert("Votre appréciation : Assez bien");  
} else if (note >= 10 && note < 12) {
    console.log("Passable");
    alert("Votre appréciation : Passable");
} else {
    console.log("Insuffisant");
    alert("Votre appréciation : Insuffisant");
}