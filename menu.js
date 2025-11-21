// Récupère le bouton qui a l'id "darkBotton" dans l'HTML pour lui ajouter des actions //

const botton = document.getElementById("darkBotton");

// Quand on clique sur le bouton, la fonction entre { } se lance //

botton.addEventListener("click", function () {

  // Le toggle sert d'interupeteur à la classe "dark" //

  document.body.classList.toggle("dark");
});

// Sélection des éléments //

let burgerBotton = document.getElementById("burgerBotton");
let sideMenu = document.getElementById("lateralMenu");

// Quand on clique sur le bouton //

burgerBotton.addEventListener("click", function() {

    // On alterne l'état du menu //

    sideMenu.classList.toggle("open");
});
