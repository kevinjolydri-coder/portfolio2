// ===== On récupère les éléments de la page =====
const main = document.querySelector("main");
const listeli = document.querySelectorAll("main li");
const listeImages = document.querySelectorAll("img");
const image1 = listeImages[0];
const compteur = document.querySelector("#compteur");

// ===== Exercice de départ (désactivé avec //) =====
// main.addEventListener('click', function () {
//     for (let i = 0; i < listeli.length; i++) {
//         listeli[i].style.backgroundColor = 'green';
//     }
// });

// ===== Exercice B : chaque li s'allume / s'éteint au clic =====
for (let i = 0; i < listeli.length; i++) {
    listeli[i].addEventListener('click', function () {
        listeli[i].classList.toggle('actif');

        // NOUVEAU : on compte les li allumés
        const nombre = document.querySelectorAll('.actif').length;

        // NOUVEAU : on écrit le résultat dans le paragraphe
        compteur.textContent = nombre + " compétence(s) sélectionnée(s)";
    });
}
// ===== Exercice C : la première icône grossit au survol =====
image1.addEventListener('mouseover', function () {
    image1.style.width = '48px';
});

image1.addEventListener('mouseout', function () {
    image1.style.width = '24px';
});