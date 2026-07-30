/* ═══════════════════════════════════════════════════════════
   La Boussole du projet — script.js v3
   Règles éliminatoires Q1, Q2, Q3 + 4 niveaux corrects
═══════════════════════════════════════════════════════════ */

const questions = [
  { partie: "Partie 1 – Les personnes", texte: "Plusieurs futurs utilisateurs (habitants, salariés, usagers…) ont-ils exprimé un intérêt pour le projet ?", eliminatoire: true },
  { partie: "Partie 1 – Les personnes", texte: "Une ou plusieurs personnes sont-elles prêtes à s'impliquer (formation de référent de site, gestion du site…) dans le fonctionnement du futur site ?", eliminatoire: true },
  { partie: "Partie 1 – Les personnes", texte: "Le bailleur, le syndic, la collectivité ou la direction de l'établissement soutient-il·elle le projet ?", pilier: true },
  { partie: "Partie 1 – Les personnes", texte: "Des partenaires ont-ils été identifiés pour accompagner le projet ? (gardien, espaces verts, association, collectivité…)" },
  { partie: "Partie 1 – Les personnes", texte: "Le lieu du projet bénéficie-t-il déjà d'une dynamique collective ? (collectif d'habitants, entraide, association de quartier, jardin partagé…)" },
  { partie: "Partie 2 – Le projet prend forme", texte: "Les futurs utilisateurs connaissent-ils les principes du compostage ?" },
  { partie: "Partie 2 – Le projet prend forme", texte: "Les objectifs du projet sont-ils clairement définis ? (réduire les déchets, produire du compost, créer du lien…)" },
  { partie: "Partie 2 – Le projet prend forme", texte: "Un emplacement adapté au futur site a-t-il déjà été identifié ?" },
  { partie: "Partie 2 – Le projet prend forme", texte: "Les principales modalités de fonctionnement ont-elles été réfléchies ? (approvisionnement en broyat, suivi du site, utilisation du compost…)" },
  { partie: "Partie 2 – Le projet prend forme", texte: "Les prochaines étapes du projet sont-elles identifiées ?" },
  { partie: "Partie 2 – Le projet prend forme", texte: "Une solution d'approvisionnement en broyat a-t-elle été identifiée ?" },
];

/* ── Niveaux (basés sur indice %) ───────────────────────────
   Règle éliminatoire :
   - Q1 et Q2 doivent être = 2 (Oui) pour accéder au niveau "Projet prêt"
   - Q3 doit être >= 1 (En partie ou Oui) pour accéder au niveau "Projet prêt"
   - Score >= 85 % pour "Projet prêt"
──────────────────────────────────────────────────────────── */
function calculerNiveau(score, reponses) {
  const indice = Math.round((score / 22) * 100);

  const q1ok = reponses[0] === 2;
  const q2ok = reponses[1] === 2;
  const q3ok = reponses[2] >= 1;
  const scoreOk = indice >= 85;

  if (scoreOk && q1ok && q2ok && q3ok) {
    return { label: "Projet prêt à poursuivre", emoji: "🌳", icone: "🌳", angle: 75,  couleur: "#2C5F2D", bg: "#E8F5E9", indice };
  } else if (indice >= 66) {
    return { label: "Projet en construction",   emoji: "🌿", icone: "🌿", angle: 25,  couleur: "#5A9A3D", bg: "#F0F9F0", indice };
  } else if (indice >= 36) {
    return { label: "Bases à consolider",        emoji: "🌱", icone: "🌱", angle: -25, couleur: "#E67E22", bg: "#FEF3E2", indice };
  } else {
    return { label: "Projet à initier",          emoji: "🧭", icone: "🧭", angle: -75, couleur: "#C0392B", bg: "#FDEDEC", indice };
  }
}

let indexQuestion = 0;
let reponses      = new Array(questions.length).fill(null);
let infoProjet    = {};

function show(id) {
  ["accueil","infos","questionnaire","resultats"].forEach(s => {
    document.getElementById(s).style.display = (s === id) ? "block" : "none";
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function afficherQuestion(index) {
  const q = questions[index];
  document.getElementById("partieLabel").textContent = q.texte.includes("Partie") ? q.partie : q.partie;
  document.getElementById("partieLabel").textContent = q.partie;
  document.getElementById("titreQuestion").textContent = q.texte;
  document.getElementById("numeroQuestion").textContent = `Question ${index + 1} / ${questions.length}`;

  const pct = Math.round(((index + 1) / questions.length) * 100);
  document.getElementById("progression").style.width = pct + "%";
  document.getElementById("pctProgression").textContent = pct + " %";

  // Badge éliminatoire
  const badge = document.getElementById("badgeEliminatoire");
  if (badge) {
    badge.style.display = q.eliminatoire ? "inline-block" : "none";
  }
  const badgePilier = document.getElementById("badgePilier");
  if (badgePilier) {
    badgePilier.style.display = q.pilier ? "inline-block" : "none";
  }

  // Réinitialiser visuels
  document.querySelectorAll(".choix").forEach(el => el.classList.remove("selected"));
  document.querySelectorAll("input[name='reponse']").forEach(r => r.checked = false);

  // Rétablir réponse précédente
  if (reponses[index] !== null) {
    const radio = document.querySelector(`input[name='reponse'][value='${reponses[index]}']`);
    if (radio) { radio.checked = true; radio.closest(".choix").classList.add("selected"); }
  }

  document.getElementById("precedent").style.visibility = index === 0 ? "hidden" : "visible";
  document.getElementById("suivant").textContent = index === questions.length - 1 ? "Voir mes résultats ✓" : "Suivant →";
}

function mettreAJourBoussole(niveau) {
  const aiguille = document.getElementById("aiguille");
  const niveauEl = document.getElementById("niveauProjet");
  const indiceEl = document.getElementById("indiceProjet");
  const desc     = document.getElementById("descNiveau");

  aiguille.style.transform = `translateX(-50%) rotate(${niveau.angle}deg)`;
  niveauEl.textContent = niveau.emoji + " " + niveau.label;
  niveauEl.style.color = niveau.couleur;
  indiceEl.textContent = "Indice de maturité : " + niveau.indice + " %";

  // Description du niveau
  const descriptions = {
    "Projet à initier":          "Le projet est encore au stade des premières réflexions. Des éléments fondamentaux restent à mettre en place avant d'envisager un lancement.",
    "Bases à consolider":        "Les fondations commencent à être présentes mais plusieurs éléments doivent être renforcés, notamment la mobilisation humaine.",
    "Projet en construction":    "Le projet est bien engagé ! Quelques éléments restent à consolider avant le lancement. Vous êtes sur la bonne voie.",
    "Projet prêt à poursuivre":  "Le projet dispose des principaux éléments nécessaires : utilisateurs motivés, référent·e·s identifié·e·s et soutien structurel. Vous pouvez poursuivre la mise en œuvre !"
  };
  if (desc) desc.textContent = descriptions[niveau.label] || "";
}

function calculerResultats() {
  const score = reponses.reduce((s, v) => s + (v !== null ? v : 0), 0);
  const niveau = calculerNiveau(score, reponses);

  // Avertissement éliminatoire
  const avertEl = document.getElementById("avertissementEliminatoire");
  if (avertEl) {
    const q1nok = reponses[0] < 2;
    const q2nok = reponses[1] < 2;
    const q3nok = reponses[2] < 1;
    let msgs = [];
    if (q1nok) msgs.push("La question 1 (intérêt des futurs utilisateurs) est un prérequis indispensable.");
    if (q2nok) msgs.push("La question 2 (référent·e prêt·e à s'impliquer) est un prérequis indispensable.");
    if (q3nok && niveau.indice >= 85) msgs.push("La question 3 (soutien du bailleur/syndic/collectivité) doit être au moins partiellement validée pour atteindre le niveau « Projet prêt ».");
    if (msgs.length > 0) {
      avertEl.style.display = "block";
      avertEl.innerHTML = "<strong>⚠️ Points d'attention :</strong><ul>" + msgs.map(m => `<li>${m}</li>`).join("") + "</ul>";
    } else {
      avertEl.style.display = "none";
    }
  }

  setTimeout(() => mettreAJourBoussole(niveau), 200);

  // Résultats détaillés
  ["pointsForts","conseils","priorites"].forEach(id => {
    document.getElementById(id).innerHTML = "";
  });

  reponses.forEach((val, i) => {
    const c = commentaires[i];
    const div = document.createElement("div");
    let classe = "", texte = "";

    if (val === 2) {
      texte = `<strong>✅ Q${i+1}</strong> — ${c.oui}`;
      classe = "itemResultat itemForce";
    } else if (val === 1) {
      texte = `<strong>🟡 Q${i+1}</strong> — ${c.enPartie}`;
      classe = "itemResultat itemConseil";
    } else {
      texte = `<strong>🔴 Q${i+1}</strong> — ${c.non}`;
      classe = "itemResultat itemAction";
    }
    div.className = classe;
    div.innerHTML = texte;

    if (val === 2) document.getElementById("pointsForts").appendChild(div);
    else if (val === 1) document.getElementById("conseils").appendChild(div);
    else document.getElementById("priorites").appendChild(div);
  });

  ["pointsForts","conseils","priorites"].forEach(id => {
    const el = document.getElementById(id);
    if (!el.innerHTML.trim()) {
      el.innerHTML = `<p style="color:#999;font-size:.85rem;font-style:italic">Aucun élément dans cette catégorie.</p>`;
    }
  });

  window._resultats = { score, indice: niveau.indice, niveau, reponses: [...reponses], infoProjet };
  show("resultats");
}

window.onload = function () {
  document.getElementById("date").value = new Date().toISOString().split("T")[0];

  document.getElementById("btnCommencer").addEventListener("click", () => show("infos"));
  document.getElementById("btnRetourAccueil").addEventListener("click", () => show("accueil"));

  document.getElementById("btnQuestions").addEventListener("click", () => {
    infoProjet = {
      nomProjet:  document.getElementById("nomProjet").value.trim(),
      commune:    document.getElementById("commune").value,
      adresse:    document.getElementById("adresseProjet").value,
      foyers:     document.getElementById("foyers").value,
      structure:  document.getElementById("structure").value,
      porteur:    document.getElementById("porteur").value,
      telephone:  document.getElementById("telephone").value,
      mail:       document.getElementById("mail").value,
      date:       document.getElementById("date").value,
      typeProjet: document.getElementById("typeProjet").value,
    };
    if (!infoProjet.nomProjet) {
      alert("Merci d'indiquer un nom de projet.");
      return;
    }
    indexQuestion = 0;
    reponses = new Array(questions.length).fill(null);
    show("questionnaire");
    afficherQuestion(0);
  });

  document.querySelectorAll(".choix").forEach(label => {
    label.addEventListener("click", () => {
      document.querySelectorAll(".choix").forEach(l => l.classList.remove("selected"));
      label.classList.add("selected");
    });
  });

  document.getElementById("precedent").addEventListener("click", () => {
    if (indexQuestion > 0) { indexQuestion--; afficherQuestion(indexQuestion); }
  });

  document.getElementById("suivant").addEventListener("click", () => {
    const checked = document.querySelector("input[name='reponse']:checked");
    if (!checked) { alert("Merci de sélectionner une réponse avant de continuer."); return; }
    reponses[indexQuestion] = parseInt(checked.value);
    if (indexQuestion < questions.length - 1) { indexQuestion++; afficherQuestion(indexQuestion); }
    else calculerResultats();
  });

  document.getElementById("telechargerPDF").addEventListener("click", () => {
    if (window._resultats) genererPDF(window._resultats);
  });

  document.getElementById("recommencer").addEventListener("click", () => {
    reponses = new Array(questions.length).fill(null);
    indexQuestion = 0;
    show("accueil");
  });
};
