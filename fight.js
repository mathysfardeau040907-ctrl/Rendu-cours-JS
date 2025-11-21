// Création des persos //

let perso1 = {
    nom: "Lion",
    pv: 100,
    attaque: 20,
    precision: 0.7, // 70% de chance de toucher //
};

let perso2 = {
    nom: "Gladiateur",
    pv: 100,
    attaque: 20,
    precision: 0.7, // 70% de chance de toucher //
};

// Vérifie si l'attaque touche //

function toucher(perso) {
    return Math.random() < perso.precision;
}

// L'attaquant attaque l'adversaire //

function attaquer(attaquant, adversaire) {
    console.log("\n" + attaquant.nom + " attaque");

    if (toucher(attaquant)) {
        console.log(" → Il touche");
        adversaire.pv -= attaquant.attaque;
        console.log(adversaire.nom + " perd " + attaquant.attaque + " PV");
    } else {
        console.log(" → Il rate son attaque");
    }

    console.log(adversaire.nom + " a " + adversaire.pv + " PV");
}

// Le perso1 attaque en premier //

let attaquant = perso1;
let adversaire = perso2;

while(true) {

    // La vie de l'attaquant est > 0 ? //

    if (attaquant.pv <= 0) {
        console.log("\n" + attaquant.nom + " est mort.");
        console.log("FIN DU COMBAT");
        break;
    }

    // Attaque //
    
    attaquer(attaquant, adversaire);

    // La vie de l'adversaire est > 0 ? //

    if (adversaire.pv <= 0) {
        console.log("\n" + adversaire.nom + " est mort");
        console.log("FIN DU COMBAT");
        break;
    }

    // Changer de perso //

    [attaquant, adversaire] = [adversaire, attaquant];
}
