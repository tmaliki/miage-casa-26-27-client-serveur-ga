// 1. Déclaration du tableau d'objets
const produits = [
    {
        nom : "Cahier",
        prix: 12,
        stock: 8
    },
    {
        nom : "Stylo",
        prix: 5,
        stock: 15
    },
    {
        nom : "Sac",
        prix: 120,
        stock: 3
    }
];

console.log("===== INVENTAIRE INITIAL =====");
console.table(produits);
console.log("Le nom du premier produit :", produits[0].nom); // affichage du nom du premier produit

// 2. Création de la fonction afficherProduits
function afficherProduits(listProd) {
    console.log("\n===== LISTE DES PRODUITS =====");
    
    // Parcours du tableau
    for (const elt of listProd) {
        console.log(`Nom : ${elt.nom}`);
        console.log(`Prix : ${elt.prix} DH`);
        console.log(`Stock : ${elt.stock}`);
        console.log("-------------------------");
    }
}

// Test : Appel de la fonction
afficherProduits(produits);

// 3. Déclaration de la fonction calculerValeurStock
function calculerValeurStock(listPord) {
    // Initiation de l'accumulateur
    let valeurTotale = 0;

    // Parcours du tableau
    for (let i = 0 ; i < listPord.length; i++) {
        // Calcul de la valeur de chaque produit
        let valeurProduit = listPord[i].prix * listPord[i].stock;

        // Ajout à la valeur totale
        valeurTotale += valeurProduit;
    }

    // Retour de la valeur totale calculée
    return valeurTotale;
}

// Test : Appel de la fonction
const valeurTotale = calculerValeurStock(produits);
console.log("\n===== VALEUR TOTALE EN STOCK ======");
console.log("Valeur totale : ", valeurTotale, "DH");

// 4. Rechercher un produit
function rechercherProduit(listProd, nomRecherche) {
    // Parcours du tableau
    for (const elt of listProd) {
        // Comparaison des noms
        if (elt.nom === nomRecherche) {
            // Retourner le produit trouvé
            return elt;
        }
    }

    // Hors de la boucle : Aucun produit trouvé
    return undefined;
}

// Recherche un produit (insensible à la casse)
function rechercherProduit2(listProd, nomRecherche) {
    // Parcours du tableau
    for (const elt of listProd) {
        // Comparaison des noms
        if (elt.nom.toLowerCase() === nomRecherche.toLowerCase()) {
            // Retourner le produit trouvé
            return elt;
        }
    }

    // Hors de la boucle : Aucun produit trouvé
    return undefined;
}

// Rechercher un produit existant
// const nomProdRecherche = prompt("Saisissez le nom du produit à recherhcer : ");

// console.log("\n===== RECHERCHER UN PRODUIT ======");
// const recherche = rechercherProduit(produits, nomProdRecherche);
// console.log("Resultat de Recherche : ", recherche);

// 5. Vendre un produit
function vendreProduit(listProd, nomProd, qte) {
    // Vérification de la quantité
    if (!Number.isInteger(qte) || qte <= 0) {
        console.log("Vente refusée : quantité invalide.");
        return;
    }

    // Recherche du produit
    let produit = rechercherProduit2(listProd, nomProd);

    // Vérification si le produit existe
    if (produit === undefined) {
        console.log("Vente refusée : produit introuvable.");
        return;
    }

    // Vérifier la disoponibilité du stock
    if (produit.stock < qte) {
        console.log("Vente refusée : stock insuffisant");
        return;
    }

    // Diminution du stock
    // produit.stock = produit.stock - qte;
    produit.stock -= qte;

    // Confirmation de la vente
    console.log(`Vente confirmé : ${qte} ${produit.nom}`);

    console.log("Stock restant : ", produit.stock);
}

// Test dynamique
const prodAVendre = prompt("Veuillez saisir le produit à vendre : ");
const qteVoulu = parseInt(prompt("Veuillez saisir la quantité demandée : "));

console.log("\n===== VENTE DYNAMIQUE =====");
vendreProduit(produits, prodAVendre, qteVoulu);

console.log("\n===== INVENTAIRE FINAL =====");
console.table(produits);

console.log("\n===== VALEUR FINALE DU STOCK APRES LES TESTS =====");
const valeurFinale = calculerValeurStock(produits);
console.log("Valeur totale : ", valeurFinale, "DH");
