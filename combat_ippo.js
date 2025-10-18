const ippo = {
  name: "Ippo",
  strength: 1300,
  defense: 900,
  stamina: 25000,
  speed: 180,
  techniques: [
    { name: "Smash", bonus: 0 },
    { name: "Uppercut", bonus: 30 },
    { name: "Gazelle Punch", bonus: 20 },
    { name: "Dempsey Roll", bonus: 50 }
  ]
};

const challenger = {
  name: "CHARLENGER",
  strength: 1250,
  defense: 900,
  stamina: 26000,
  speed: 190,
  techniques: [
    { name: "Jab", bonus: 0 },
    { name: "Uppercut", bonus: 20 },
    { name: "Crochet", bonus: 15 },
    { name: "Enchaînement", bonus: 30 }
  ]
};

function choisirTechnique(combattant) {
  const index = Math.floor(Math.random() * combattant.techniques.length);
  return combattant.techniques[index];
}

function calculerDegats(attaquant, defenseur, technique) {
  const forceTotale = attaquant.strength + technique.bonus;
  const degats = Math.max(0, forceTotale - defenseur.defense);
  return degats;
}

function estKO() {
  return Math.random() < 0.1;
}

let round = 1;
const maxRounds = 10;

console.log("=== COMBAT : IPPO vs CHARLENGER ===\n");

while (round <= maxRounds && ippo.stamina > 0 && challenger.stamina > 0) {
  console.log(`\n--- ROUND ${round} ---`);

  const premier = (challenger.speed >= ippo.speed) ? challenger : ippo;
  const deuxieme = (premier === challenger) ? ippo : challenger;

  const tech1 = choisirTechnique(premier);
  console.log(`${premier.name} utilise ${tech1.name}`);
  let degats1 = calculerDegats(premier, deuxieme, tech1);

  if (estKO()) {
    console.log(`COUP CRITIQUE ! ${deuxieme.name} est KO`);
    deuxieme.stamina = 0;
    break;
  }

  deuxieme.stamina -= degats1;
  console.log(`${deuxieme.name} perd ${degats1} points de stamina.`);

  if (deuxieme.stamina > 0) {
    const tech2 = choisirTechnique(deuxieme);
    console.log(`${deuxieme.name} contre avec ${tech2.name}`);
    let degats2 = calculerDegats(deuxieme, premier, tech2);

    if (estKO()) {
      console.log(`COUP CRITIQUE ! ${premier.name} est KO`);
      premier.stamina = 0;
      break;
    }

    premier.stamina -= degats2;
    console.log(`${premier.name} perd ${degats2} points de stamina.`);
  }

  console.log(`Stamina restante -> Ippo: ${ippo.stamina} | CHARLENGER: ${challenger.stamina}`);

  round++;
}

console.log("\n=== FIN DU COMBAT ===");
if (ippo.stamina <= 0 && challenger.stamina <= 0) {
  console.log("Match nul !");
} else if (ippo.stamina <= 0) {
  console.log("CHARLENGER a gagné !");
} else if (challenger.stamina <= 0) {
  console.log("Ippo a gagné !");
} else {
  console.log("Fin des 10 rounds !");
  console.log(ippo.stamina > challenger.stamina ? "Ippo l’emporte aux points." : "CHARLENGER l’emporte aux points.");
}
