// 1. Déclaration du tableau
let courses = ["pain", "lait", "riz"];

// 2. Nombre d'éléments (taille du tableau) / Affichage de chaque produit avec for..of
console.log("Nombre d'éléments : ", courses.length);

console.log("\n===== Liste initiale =====");
console.log(courses); // sous forme d'objet
console.table(courses); // dans un tableau

// Affichage des éléments avec for classique
console.log("\n===== Affichage des produits avec for =====");
for (let i = 0; i < taille; i++) {
    console.log(courses[i]);
}

// Affichage des éléments avec for..of
console.log("\n===== Affichage des produits avec for..of =====");
for (const element of courses) { // element = courses[i]
    console.log(element);
}

// 3. Ajout du produit "sucre" dans le tableau
courses.push("sucre"); // ajout d'un élément à la fin du tableau
// courses.unshift("Couscous"); // ajout d'un élément au début du tableau

console.log("\n===== Affichage après ajout du produit sucre =====");
console.table(courses);

// Retirons le premier produit
let produitSupprime = courses.shift(); // shift : permet de supprimer le 1er element d'un tableau

console.log("\n===== Affichage après suppression du premier produit =====");
console.log("Produit supprimé : ", produitSupprime);
console.table(courses);

// 4. Vérification la présence d'un élément (riz)
let recherche = courses.includes("riz"); // includes : permet de vérifier la présence d'un élément dans un tableau

console.log("\n===== Vérification de la présence de l'élement riz  =====");
console.log("Le riz est présent : ", recherche);

// 5. Affiche du tableau final et sa longueur
console.log("\n===== Affichage du tanleau final et sa longueur =====");
console.log("Taille du tableau : ", courses.length);
console.table(courses);