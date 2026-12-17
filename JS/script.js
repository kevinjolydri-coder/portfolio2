// ===== Éléments de la page =====
const listeLi = document.querySelectorAll("main li");
const compteur = document.querySelector("#compteur");
const premiereImage = document.querySelector(".liste-competences img");

// ===== Chaque compétence s'allume / s'éteint au clic =====
for (let i = 0; i < listeLi.length; i++) {
    listeLi[i].addEventListener("click", function () {
        listeLi[i].classList.toggle("actif");

        // On compte les compétences allumées et on affiche le résultat
        const nombre = document.querySelectorAll(".actif").length;
        // Pluriel à partir de 2 (0 et 1 au singulier en français)
        const pluriel = nombre > 1 ? "s" : "";
        compteur.textContent = nombre + " compétence" + pluriel + " sélectionnée" + pluriel;
    });
}

// ===== La première icône grossit au survol =====
premiereImage.addEventListener("mouseover", function () {
    premiereImage.style.width = "48px";
});

premiereImage.addEventListener("mouseout", function () {
    premiereImage.style.width = "24px";
});
