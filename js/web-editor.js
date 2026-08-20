/**
 * Module Spécifique : Développement Web (03-web_html.html, 03-web_css.html, 03-web_js.html)
 * Gestion du Live Web Playground avec Coloration Syntaxique en Direct
 */

const { createApp, ref, computed, onMounted, nextTick } = Vue;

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
      }
    };

    const htmlCode = ref(templates.formulaire.html);
    const cssCode = ref(templates.formulaire.css);
    const jsCode = ref(templates.formulaire.js);

    // Détection de l'onglet actif au chargement si sur 03-web_css ou 03-web_js
    onMounted(() => {
      const path = window.location.pathname.toLowerCase();
      if (path.includes('web_css')) {
        activeTab.value = 'css';
      } else if (path.includes('web_js')) {
        activeTab.value = 'js';
      }
      setTimeout(runCode, 200);
    });

    // Échappement HTML de sécurité pour la coloration
    const escapeHtml = (str) => {
      return (str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    };

    // Calcul de la coloration syntaxique en direct via highlight.js
    const highlightedCode = computed(() => {
      let code = '';
      let lang = 'xml';

      if (activeTab.value === 'html') {
        code = htmlCode.value || '';
        lang = 'xml';
      } else if (activeTab.value === 'css') {
        code = cssCode.value || '';
        lang = 'css';
      } else if (activeTab.value === 'js') {
        code = jsCode.value || '';
        lang = 'javascript';
      }

      const trailingFix = code.endsWith('\n') ? ' ' : '';

      if (window.hljs) {
        try {
          return window.hljs.highlight(code, { language: lang, ignoreIllegals: true }).value + trailingFix;
        } catch (err) {
          // Utilisation du fallback en cas d'erreur ponctuelle
        }
      }
      return escapeHtml(code) + trailingFix;
    });

    // Synchronisation du défilement entre le textarea et la couche de coloration
    const syncScroll = (e) => {
      const pre = document.querySelector('.editor-highlight-layer');
      if (pre && e && e.target) {
        pre.scrollTop = e.target.scrollTop;
        pre.scrollLeft = e.target.scrollLeft;
      }
    };

    // Gestion de la touche Tabulation pour insérer 2 espaces au lieu de perdre le focus
    const handleKeyDown = (e) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        const textarea = e.target;
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const val = textarea.value;

        textarea.value = val.substring(0, start) + '  ' + val.substring(end);
        textarea.selectionStart = textarea.selectionEnd = start + 2;

        if (activeTab.value === 'html') htmlCode.value = textarea.value;
        else if (activeTab.value === 'css') cssCode.value = textarea.value;
        else if (activeTab.value === 'js') jsCode.value = textarea.value;

        runCode();
        nextTick(() => syncScroll({ target: textarea }));
      }
    };

    const handleCodeInput = (e) => {
      runCode();
      syncScroll(e);
    };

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

    return {
      activeTab,
      htmlCode,
      cssCode,
      jsCode,
      logs,
      highlightedCode,
      syncScroll,
      handleKeyDown,
      handleCodeInput,
      runCode,
      loadTemplate
    };
  }
}).mount('#web-app');
