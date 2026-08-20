/**
 * Module Spécifique : Développement Web (03-web.html)
 * Gestion du Live Web Playground (HTML/CSS/JS) et du QCM
 */

const { createApp, ref, onMounted } = Vue;

createApp({
  setup() {
    const activeTab = ref('html');
    const logs = ref([]);

    // Modèles pré-enregistrés pour le playground
    const templates = {
      formulaire: {
        name: "Formulaire HTML5 & Validation JS",
        html: `<!-- Formulaire d'inscription interactif 3STI -->
<div class="card p-4 shadow-sm mx-auto" style="max-width: 450px;">
  <h4 class="text-primary text-center mb-3">Inscription Club Informatique</h4>
  
  <form id="monFormulaire" onsubmit="validerInscription(event)">
    <div class="mb-3">
      <label for="nom" class="form-label font-bold">Nom et Prénom :</label>
      <input type="text" id="nom" class="form-control" placeholder="Ex: Mohamed Ali" required>
    </div>
    
    <div class="mb-3">
      <label for="email" class="form-label">Adresse Email :</label>
      <input type="email" id="email" class="form-control" placeholder="nom@lycee.tn" required>
    </div>
    
    <div class="mb-3">
      <label for="classe" class="form-label">Niveau & Section :</label>
      <select id="classe" class="form-select">
        <option value="3STI-1">3ème Sciences de l'Informatique 1</option>
        <option value="3STI-2">3ème Sciences de l'Informatique 2</option>
        <option value="4SI">4ème Sciences de l'Informatique</option>
      </select>
    </div>

    <div class="mb-3">
      <label for="annee" class="form-label">Année de naissance :</label>
      <input type="number" id="annee" class="form-control" min="2000" max="2012" value="2008">
    </div>

    <button type="submit" class="btn btn-primary w-100">Valider l'inscription</button>
  </form>

  <div id="resultat" class="mt-3 alert alert-success d-none"></div>
</div>`,
        css: `/* Styles du formulaire */
body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: #f1f5f9;
  padding: 20px;
}

.card {
  border-radius: 12px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
}

.font-bold {
  font-weight: 600;
}`,
        js: `// Logique de validation en JavaScript
function validerInscription(e) {
  e.preventDefault();
  
  let nom = document.getElementById('nom').value.trim();
  let email = document.getElementById('email').value.trim();
  let classe = document.getElementById('classe').value;
  let annee = document.getElementById('annee').value;
  let resDiv = document.getElementById('resultat');

  if (nom.length < 3) {
    alert("Le nom doit contenir au moins 3 caractères !");
    return;
  }

  let anneeActuelle = new Date().getFullYear();
  let age = anneeActuelle - parseInt(annee);

  console.log("Inscription soumise pour :", nom, "| Âge calculé :", age, "ans");

  resDiv.className = "mt-3 alert alert-success d-block";
  resDiv.innerHTML = "<strong>Félicitations " + nom + " !</strong><br>Votre inscription en " + classe + " (" + age + " ans) a été enregistrée avec succès.";
}`
      },
      carte: {
        name: "Carte Profil CSS3 & Compteur Likes",
        html: `<div class="profile-card">
  <div class="avatar-box">
    <span class="avatar-icon">💻</span>
  </div>
  <h3>Élève 3ème STI</h3>
  <p class="role">Passionné de Code & IoT</p>
  
  <div class="stats-row">
    <div class="stat-item">
      <strong>4</strong>
      <span>Modules</span>
    </div>
    <div class="stat-item">
      <strong id="likeCount">12</strong>
      <span>Projets</span>
    </div>
  </div>

  <button class="btn-like" onclick="ajouterLike()">
    ❤️ Aimer le profil
  </button>
</div>`,
        css: `body {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 90vh;
  background: linear-gradient(135deg, #1e1b4b, #312e81);
  font-family: sans-serif;
  color: #fff;
}

.profile-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  padding: 30px;
  text-align: center;
  width: 300px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.3);
  transition: transform 0.3s ease;
}

.profile-card:hover {
  transform: translateY(-8px);
}

.avatar-box {
  width: 70px;
  height: 70px;
  background: #3b82f6;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  margin: 0 auto 15px auto;
}

.role {
  color: #93c5fd;
  font-size: 0.9rem;
  margin-bottom: 20px;
}

.stats-row {
  display: flex;
  justify-content: space-around;
  margin-bottom: 20px;
  padding: 10px 0;
  border-top: 1px solid rgba(255,255,255,0.1);
  border-bottom: 1px solid rgba(255,255,255,0.1);
}

.stat-item strong {
  display: block;
  font-size: 1.2rem;
}

.stat-item span {
  font-size: 0.8rem;
  color: #cbd5e1;
}

.btn-like {
  background: #ec4899;
  border: none;
  color: #fff;
  padding: 10px 20px;
  border-radius: 20px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-like:hover {
  background: #db2777;
  transform: scale(1.05);
}`,
        js: `let likes = 12;

function ajouterLike() {
  likes++;
  document.getElementById('likeCount').textContent = likes;
  console.log("Nouveau like enregistré ! Total =", likes);
}`
      }
    };

    const htmlCode = ref(templates.formulaire.html);
    const cssCode = ref(templates.formulaire.css);
    const jsCode = ref(templates.formulaire.js);

    const loadTemplate = (key) => {
      if (templates[key]) {
        htmlCode.value = templates[key].html;
        cssCode.value = templates[key].css;
        jsCode.value = templates[key].js;
        runCode();
      }
    };

    const runCode = () => {
      logs.value = [];
      const iframe = document.getElementById('preview-frame');
      if (!iframe) return;

      const fullSource = `
        <!DOCTYPE html>
        <html lang="fr">
        <head>
          <meta charset="UTF-8">
          <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
          <style>${cssCode.value}</style>
        </head>
        <body>
          ${htmlCode.value}
          <script>
            // Redirection des logs console vers le parent
            const _log = console.log;
            console.log = function(...args) {
              _log.apply(console, args);
              window.parent.postMessage({ type: '3STI_LOG', msg: args.map(a => typeof a === 'object' ? JSON.stringify(a) : a).join(' ') }, '*');
            };
            try {
              ${jsCode.value}
            } catch (err) {
              console.log("Erreur JS : " + err.message);
            }
          <\/script>
        </body>
        </html>
      `;

      iframe.srcdoc = fullSource;
    };

    // Écouteur pour intercepter les console.log de l'iframe
    window.addEventListener('message', (event) => {
      if (event.data && event.data.type === '3STI_LOG') {
        const now = new Date().toLocaleTimeString();
        logs.value.push(`[${now}] > ${event.data.msg}`);
      }
    });

    onMounted(() => {
      setTimeout(runCode, 200);
    });

    // 2. QCM Interactif Web
    const questions = ref([
      {
        question: "1. Quelle balise sémantique HTML5 est recommandée pour le pied de page d'un document ou d'une section ?",
        options: [
          { text: "<bottom>", correct: false },
          { text: "<end>", correct: false },
          { text: "<footer>", correct: true },
          { text: "<footnote>", correct: false }
        ],
        selected: null,
        validated: false,
        explanation: "La balise sémantique <footer> est la balise HTML5 officielle conçue pour contenir les informations de bas de page (droits d'auteur, liens légaux, contacts)."
      },
      {
        question: "2. En CSS, quelle propriété permet d'espacer l'intérieur d'un élément par rapport à sa bordure ?",
        options: [
          { text: "padding", correct: true },
          { text: "margin", correct: false },
          { text: "border-spacing", correct: false },
          { text: "outline", correct: false }
        ],
        selected: null,
        validated: false,
        explanation: "Le 'padding' (marge interne) contrôle l'espace entre le contenu et la bordure de la boîte. Le 'margin' (marge externe) gère l'espace extérieur."
      },
      {
        question: "3. En JavaScript, comment accède-t-on à un élément HTML ayant pour attribut id=\"titre\" ?",
        options: [
          { text: "document.selectId('titre')", correct: false },
          { text: "document.getId('#titre')", correct: false },
          { text: "window.fetchElement('titre')", correct: false },
          { text: "document.getElementById('titre')", correct: true }
        ],
        selected: null,
        validated: false,
        explanation: "document.getElementById('id') est la méthode standard du DOM pour cibler un élément unique par son identifiant."
      },
      {
        question: "4. Quel événement JavaScript se déclenche lorsque la valeur d'un champ de formulaire est modifiée et que le champ perd le focus ?",
        options: [
          { text: "onclick", correct: false },
          { text: "onchange", correct: true },
          { text: "onload", correct: false },
          { text: "onhover", correct: false }
        ],
        selected: null,
        validated: false,
        explanation: "L'événement 'onchange' se déclenche dès que l'utilisateur modifie la saisie dans un champ de formulaire (<input>, <select>, <textarea>) et valide son choix."
      }
    ]);

    const selectOption = (qIndex, oIndex) => {
      if (questions.value[qIndex].validated) return;
      questions.value[qIndex].selected = oIndex;
    };

    const validateQuiz = () => {
      let score = 0;
      questions.value.forEach(q => {
        q.validated = true;
        if (q.selected !== null && q.options[q.selected].correct) {
          score++;
        }
      });

      if (score === questions.value.length && typeof confetti !== 'undefined') {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    };

    const resetQuiz = () => {
      questions.value.forEach(q => {
        q.selected = null;
        q.validated = false;
      });
    };

    return {
      activeTab,
      htmlCode,
      cssCode,
      jsCode,
      logs,
      runCode,
      loadTemplate,
      questions,
      selectOption,
      validateQuiz,
      resetQuiz
    };
  }
}).mount('#web-app');
