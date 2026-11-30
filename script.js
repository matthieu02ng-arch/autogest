const bouton = document.querySelector("#essai");
const message = document.querySelector("#message")
const champ = document.querySelector("#email")

function afficherMessage(texte, couleur) {
  message.textContent = texte;
  message.style.color = couleur;
}

bouton.addEventListener("click", function () {
  if (champ.value ==="") {
    afficherMessage("Merci d'indiquer votre e-mail.", "gray");
  } else if (!champ.value.includes("@")) {
    afficherMessage("Cette adresse e-mail n'est pas valide.", "red");
  } else if (!champ.value.includes(".")) {
    afficherMessage("Il manque le nom de domaine (ex : .fr)", "orange");
  } else {
    afficherMessage("Merci ! Votre essai gratuit commence", "green");
    bouton.textContent = "C'est parti !";
  }  
});

const bascule = document.querySelector("#bascule");
const prixEssentiel = document.querySelector("#prix-essentiel");
const prixPro = document.querySelector("#prix-pro");

const mensuelEssentiel = 35;
    const mensuelPro = 49;
    const moisPayes = 9;

let annuel = false;
function afficherMensuel() {
  prixEssentiel.textContent = mensuelEssentiel + "€ / mois";
  prixPro.textContent = mensuelPro + "€ / mois";
  bascule.textContent = "Voir les prix annuels";
}

function afficherAnnuel() {
  prixEssentiel.textContent = mensuelEssentiel * moisPayes + "€ / an";
  prixPro.textContent = mensuelPro * moisPayes + "€ / an";
  bascule.textContent = "Voir les prix mensuels";
}

afficherMensuel(); 

bascule.addEventListener("click",function () {
  if (annuel === false) {
    afficherAnnuel();     
    annuel = true;
  } else {
    afficherMensuel();
    annuel = false;
  }      
});

const liste = document.querySelector("#liste-rdv");
const compteur = document.querySelector("#compteur");
const zoneTotal = document.querySelector("#total");
const zoneLundi = document.querySelector("#compteur-lundi");

const sauvegarde = localStorage.getItem("rendezVous");  
let rendezVous;

if (sauvegarde) {
  rendezVous = JSON.parse(sauvegarde);
} else {
  rendezVous = [
    { jour: "Lundi", heure: "9h", voiture: "Clio", prestation: "Vidange", prix: 80 },
    { jour: "Lundi", heure: "14h", voiture: "308", prestation: "Pneus", prix: 320 },
    { jour: "Mardi", heure: "10h", voiture: "Golf", prestation: "Freins", prix: 250 }
  ];
}

function sauvegarder() {
  localStorage.setItem("rendezVous", JSON.stringify(rendezVous));
  }

function afficherRendezVous() {
  liste.textContent = "";
  let total = 0;
  let nbLundi = 0;
  
  
  
  for (const rdv of rendezVous) {
    const ligne = document.createElement("li");
    ligne.textContent = rdv.jour + " " + rdv.heure + " " + rdv.prestation + " " + rdv.voiture + " : " + rdv.prix + " €";
    
const boutonSupprimer = document.createElement("button");
boutonSupprimer.textContent = "X";
boutonSupprimer.className = "supprimer";
    
boutonSupprimer.addEventListener("click", function () {
  const position = rendezVous.indexOf(rdv);
  rendezVous.splice(position, 1);
  sauvegarder();
  afficherRendezVous();
}) 
    
    ligne.append(boutonSupprimer);
    liste.append(ligne);
    
    total = total + rdv.prix;
    if (rdv.jour.toLowerCase() === "lundi") {
      nbLundi = nbLundi + 1;
    }
  }
  
  compteur.textContent = rendezVous.length + " rendez-vous cette semaine";
  zoneTotal.textContent = "Chiffre d'affaires de la semaine : " + total + " €";
  zoneLundi.textContent = nbLundi + " rendez-vous le lundi";
}

afficherRendezVous();

const boutonAjouter = document.querySelector("#ajouter-rdv");

boutonAjouter.addEventListener("click", function () {
  const nouveau = {
    jour: document.querySelector("#rdv-jour").value,
    heure: document.querySelector("#rdv-heure").value,
    voiture: document.querySelector("#rdv-voiture").value,
    prestation: document.querySelector("#rdv-prestation").value,
    prix: Number(document.querySelector("#rdv-prix").value),
  };
    
    rendezVous.push(nouveau);
    sauvegarder();
    afficherRendezVous();
    document.querySelector("#rdv-jour").value ="";
    document.querySelector("#rdv-heure").value ="";
    document.querySelector("#rdv-voiture").value ="";
    document.querySelector("#rdv-prestation").value ="";
    Number(document.querySelector("#rdv-prix").value ="");
});

const boutonEffacer = document.querySelector("#effacer-tout");
boutonEffacer.addEventListener("click", function () {
  rendezVous = [];
  sauvegarder();
  afficherRendezVous();
});

const zoneMeteo = document.querySelector("#meteo");
const champVille = document.querySelector("#ville");
const boutonMeteo = document.querySelector("#chercher-meteo");

async function afficherMeteo() {
 const ville = champVille.value;
 zoneMeteo.textContent = "Recherche en cours...";


 // 1. Trouver les coordonnées de la ville
 const adresseGeo = "https://geocoding-api.open-meteo.com/v1/search?name=" + ville + "&count=1&language=fr";
 console.log(adresseGeo)      //  <-  la question posée

 const reponseGeo = await fetch(adresseGeo);
 const donneesGeo = await reponseGeo.json();
 console.log(donneesGeo);

 if (!donneesGeo.results) {
  zoneMeteo.textContent = "Ville introuvable.";
  return;
}

const lieu = donneesGeo.results[0];


// 2. Demander la météo à ces coordonnées
const adresseMeteo = "https://api.open-meteo.com/v1/forecast?latitude=" + lieu.latitude + "&longitude=" + lieu.longitude + "&current=temperature_2m,wind_speed_10m";
const reponseMeteo = await fetch(adresseMeteo);
const donneesMeteo = await reponseMeteo.json();


// 3. Afficher le résultat
const temperature = donneesMeteo.current.temperature_2m;
const vitesseVent = donneesMeteo.current.wind_speed_10m;
zoneMeteo.textContent = "Il fait actuellement " + temperature + " °C à " + lieu.name + ", avec un vent de " + vitesseVent + " km/h";
}

boutonMeteo.addEventListener("click", afficherMeteo);
