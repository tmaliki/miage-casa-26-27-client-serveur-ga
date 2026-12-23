// 1) déclaration des variables
let prixUnitaire = 75;
let quantite = 3; // 5
let tauxRemise = 10;

// 2) Montant brut
const montantBrut = prixUnitaire * quantite;

// 3) Calculons la remise / Montant net
const remise = montantBrut * tauxRemise / 100;
const montantNet = montantBrut - remise;

// 4) Affichons les résultats
console.log(`Montant brut : ${montantBrut} DH`);
console.log(`Remise : ${remise} DH`);
console.log(`Montant net : ${montantNet} DH`);

// Affichage des montant en devise

// Création du format monétaire
const devise = new Intl.NumberFormat("fr-MA", {
    style: "currency",
    currency: "MAD",
    minimumFractionDigits: 2, // Nombre minimum de chiffres après la virgule
    maximumFractionDigits: 2 // Nombre maximum de chiffres après la virgule
});

console.log(`Montant brut : ${devise.format(montantBrut)}`);
console.log(`Remise : ${devise.format(remise)}`);
console.log(`Montant net : ${devise.format(montantNet)}`);