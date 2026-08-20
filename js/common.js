/**
 * 3STI - Cours & Outils Pédagogiques
 * Module JavaScript Commun (Thème, TOC, Highlight.js, Recherche, Navigation)
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initHighlightJs();
  initTableOfContents();
  initBackToTop();
  initGlobalSearch();
  initImageLightbox();
});

// 1. Gestion du Thème Clair / Sombre
function initTheme() {
  const savedTheme = localStorage.getItem('3sti-theme') || 
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  
  applyTheme(savedTheme);

  document.querySelectorAll('.theme-toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-bs-theme') || 'light';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(newTheme);
      localStorage.setItem('3sti-theme', newTheme);
    });
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-bs-theme', theme);
  
  // Mettre à jour l'icône du thème
  document.querySelectorAll('.theme-toggle-btn i').forEach(icon => {
    if (theme === 'dark') {
      icon.className = 'bi bi-sun-fill text-warning';
    } else {
      icon.className = 'bi bi-moon-stars-fill text-primary';
    }
  });
}

// 2. Initialisation de Highlight.js et Bouton de Copie
function initHighlightJs() {
  if (typeof hljs !== 'undefined') {
    document.querySelectorAll('pre code').forEach((block) => {
      block.removeAttribute('data-highlighted');
      hljs.highlightElement(block);
    });
  }
}

// Exposer globalement pour les composants dynamiques
window.highlightCodeBlocks = initHighlightJs;

// Gestion de la copie du code via délégation d'événements globale
document.addEventListener('click', (e) => {
  const copyBtn = e.target.closest('.btn-copy-code');
  if (!copyBtn) return;

  const wrapper = copyBtn.closest('.code-wrapper');
  if (!wrapper) return;

  const codeEl = wrapper.querySelector('pre code');
  if (!codeEl) return;

  navigator.clipboard.writeText(codeEl.innerText).then(() => {
    const origHtml = copyBtn.innerHTML;
    copyBtn.innerHTML = '<i class="bi bi-check2 text-success"></i> Copié !';
    setTimeout(() => {
      copyBtn.innerHTML = origHtml;
    }, 2000);
  }).catch(err => {
    console.error('Erreur copie :', err);
  });
});

// Ré-appliquer la coloration syntaxique lors du changement d'onglets Bootstrap
document.addEventListener('shown.bs.tab', () => {
  initHighlightJs();
});

// 3. Sommaire dynamique (Table of Contents)
function initTableOfContents() {
  const tocContainer = document.getElementById('toc-list');
  if (!tocContainer) return;

  // Sélectionner uniquement les titres de sections réelles et exclure les accordéons (QCM, exercices)
  const allHeadings = Array.from(document.querySelectorAll('.course-content h2, .course-content h3'));
  const headings = allHeadings.filter(h => {
    return !h.classList.contains('accordion-header') && 
           !h.classList.contains('no-toc') && 
           !h.closest('.accordion') && 
           !h.closest('.modal') &&
           !h.textContent.includes('{{');
  });

  if (headings.length === 0) return;

  tocContainer.innerHTML = '';

  headings.forEach((heading, index) => {
    if (!heading.id) {
      heading.id = 'section-' + index;
    }

    const link = document.createElement('a');
    link.href = '#' + heading.id;
    link.textContent = heading.textContent.trim();
    link.className = 'toc-link ' + (heading.tagName === 'H3' ? 'toc-sublink' : '');

    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById(heading.id);
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 85,
          behavior: 'smooth'
        });
      }
    });

    tocContainer.appendChild(link);
  });

  // Highlight actif au scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        document.querySelectorAll('.toc-link').forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { rootMargin: '-80px 0px -70% 0px', threshold: 0.1 });

  headings.forEach(h => observer.observe(h));
}

// 4. Bouton Retour en haut
function initBackToTop() {
  const backBtn = document.getElementById('btn-back-to-top');
  if (!backBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backBtn.classList.add('show');
    } else {
      backBtn.classList.remove('show');
    }
  });

  backBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// 5. Index & Recherche Globale
const COURSE_SEARCH_INDEX = [
  // IoT
  { title: "Cours : Objets Connectés (IoT) & Microcontrôleur ESP32", url: "01-iot.html#iot-concepts-fondamentaux", category: "IoT & Embarqué", keywords: "iot objets connectes esp32 wroom soc microcontroleur mcu capteurs actionneurs dht11 ldr hcsr04 ultrasons servomoteur sg90 micropython thonny arduino ide gpio adc 12bit pwm duty cycle wifi station sta access point ap dashboard web serveur http" },
  { title: "Outil : Simulateur Interactif ESP32 (6 Scénarios MicroPython & C++)", url: "01-iot.html#iot-simulateur-interactif", category: "IoT & Embarqué", keywords: "simulateur esp32 code micropython arduino cpp blink dht11 ldr pwm hcsr04 radar servo sg90 web server dashboard live visualiseur" },
  { title: "Exercices & TP : Objets Connectés & ESP32 (10 QCM, Calculs, 3 TP)", url: "01-iot-exercices.html#qcm-interactif-iot", category: "IoT & Embarqué", keywords: "exercices iot qcm 10 questions esp32 dht11 ldr hcsr04 calcul distance adc conversion 12bit station meteo web radar obstacle servo barriere" },

  // Systèmes d'Exploitation (SE)
  { title: "Cours : Systèmes d'Exploitation (SE) & Virtualisation", url: "01-se.html#se-definition-role", category: "Systèmes d'Exploitation", keywords: "systeme exploitation architecture noyau kernel shell bios uefi virtualisation vmware virtualbox malwares virus ransomware spyware firewall securite process mmu pagination swap" },
  { title: "Outil : Simulateur de Processus & Terminal CLI", url: "01-se.html#se-terminal-interactif", category: "Systèmes d'Exploitation", keywords: "terminal cli simulateur processus ps top free kill uname linux bash ubuntu se" },
  { title: "Exercices & TP : Systèmes d'Exploitation (20 QCM, Cas, 5 Ateliers)", url: "01-se-exercices.html#qcm-interactif-se", category: "Systèmes d'Exploitation", keywords: "exercices se qcm 20 questions virtualbox vm snapshot ransomware ufw chmod permissions linux cron" },
  
  // Réseaux
  { title: "Cours : Réseaux Informatiques & Adressage IPv4", url: "02-reseaux.html#ch1-notions-reseau", category: "Réseaux", keywords: "reseau pan lan man wan client serveur p2p ipv4 masque sous reseau passerelle dns mac rfc1918 switch routeur" },
  { title: "Outil : Calculateur de Sous-Réseau IPv4", url: "02-reseaux.html#calculateur-ip", category: "Réseaux", keywords: "calculateur outil sous reseau cidr binaire broadcast plage hotes ip" },
  { title: "Exercices & Ateliers : Réseaux (20 QCM, Calculs)", url: "02-reseaux-exercices.html#ex1-qcm20-reseau", category: "Réseaux", keywords: "exercices reseaux qcm 20 questions calculs ip ping tracert nslookup packet tracer serveur python" },
  
  // Web - 03.1 HTML5
  { title: "Cours : 03.1 Développement Web - HTML5", url: "03-web_html.html#html5-cours", category: "Web • HTML5", keywords: "html5 balises semantiques conteneurs div span medias audio video figure formulaires text email password select textarea table validation" },
  { title: "Exercices & Ateliers : 03.1 Web - HTML5 (QCM, Formulaires, Tableaux)", url: "03-web_html-exercices.html#ex-theorie-html5", category: "Web • HTML5", keywords: "exercices html5 qcm semantique formulaires inscription club audio video validation iframe tableau" },

  // Web - 03.2 CSS3
  { title: "Cours : 03.2 Développement Web - CSS3", url: "03-web_css.html#css-intro", category: "Web • CSS3", keywords: "css3 selecteurs cascade box model boite margin padding border position absolute relative fixed sticky flex display transitions keyframes animations" },
  { title: "Exercices & Ateliers : 03.2 Web - CSS3 (QCM, Box Model, Animations)", url: "03-web_css-exercices.html#ex-theorie-css3", category: "Web • CSS3", keywords: "exercices css3 qcm selecteurs calcul box model mise en page positionnement carte profil animation rotation" },

  // Web - 03.3 JavaScript
  { title: "Cours : 03.3 Développement Web - JavaScript", url: "03-web_js.html#js-intro", category: "Web • JavaScript", keywords: "javascript js variables let const types string math date array boucles for while conditions if switch fonctions dom getelementbyid innerhtml evenements onclick oninput" },
  { title: "Exercices & Ateliers : 03.3 Web - JavaScript (QCM, Algorithmes, DOM)", url: "03-web_js-exercices.html#ex-theorie-js", category: "Web • JavaScript", keywords: "exercices javascript qcm algorithmes table multiplication chaine palindrome moyenne dom saisie dynamique validation" },

  // Outil Web Playground
  { title: "Outil : Live Web Playground (HTML5 / CSS3 / JavaScript)", url: "03-web_html.html#web-playground", category: "Développement Web", keywords: "editeur playground live tester code web html css javascript rendu direct console editeur interactif" },
  
  // BDR & SQL
  { title: "Cours : Bases de Données & SQL (MySQL)", url: "04-bd.html#ch1-concepts-bdr", category: "Bases de Données", keywords: "base de donnees bdr relationnel sgbdr mysql table champ primary key foreign key check cascade ldd lmd select" },
  { title: "Outil : Console SQL Interactive", url: "04-bd.html#sql-console", category: "Bases de Données", keywords: "console terminal sql requetes executer alasql tables eleve note classe" },
  { title: "Exercices : 10 Exercices BDR & SQL Corrigés", url: "04-bd-exercices.html#exercices-bd-liste", category: "Bases de Données", keywords: "exercices bd sql 10 exercices corriges create table alter insert update delete select adherent vehicule" },
  
  // Programme
  { title: "Programme Officiel & Délimitations 3STI", url: "programme.html", category: "Programme", keywords: "programme officiel 3sti 4sti delimitation competences horaires coefficients" }
];

function initGlobalSearch() {
  const searchInput = document.getElementById('global-search-input');
  const resultsContainer = document.getElementById('search-results-list');
  if (!searchInput || !resultsContainer) return;

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    if (!query) {
      resultsContainer.innerHTML = '<div class="text-center text-muted py-4"><i class="bi bi-search me-2"></i> Tapez un mot-clé pour lancer la recherche (ex: IP, ESP32, SELECT, CSS)...</div>';
      return;
    }

    const filtered = COURSE_SEARCH_INDEX.filter(item => 
      item.title.toLowerCase().includes(query) || 
      item.keywords.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query)
    );

    if (filtered.length === 0) {
      resultsContainer.innerHTML = '<div class="text-center text-muted py-4"><i class="bi bi-emoji-frown me-2"></i> Aucun résultat trouvé pour "<b>' + escapeHtml(query) + '</b>".</div>';
      return;
    }

    resultsContainer.innerHTML = filtered.map(item => `
      <a href="${item.url}" class="search-result-item">
        <div class="d-flex justify-content-between align-items-center mb-1">
          <strong class="text-primary">${escapeHtml(item.title)}</strong>
          <span class="badge bg-secondary-subtle text-secondary">${escapeHtml(item.category)}</span>
        </div>
        <div class="small text-muted">${escapeHtml(item.keywords.substring(0, 80))}...</div>
      </a>
    `).join('');
  });
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (m) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[m]);
}

// 6. Modal Aperçu Capture d'Écran SE
const OS_PREVIEWS = {
  windows: {
    title: "Microsoft Windows 11",
    sub: "Système d'Exploitation pour Ordinateurs (PC / Portables / Postes de travail)",
    desc: "Interface moderne Fluent UI avec menu Démarrer centré, explorateur de fichiers par onglets et gestion multitâche x86/x64.",
    icon: '<i class="bi bi-windows text-primary"></i>',
    img: "img/01-se/se-windows.jpg"
  },
  linux: {
    title: "GNU/Linux (Ubuntu 22.04 LTS GNOME)",
    sub: "Système d'Exploitation Open Source pour Ordinateurs et Serveurs",
    desc: "Bureau GNOME avec dock latéral, terminal Bash et gestionnaire système htop. Stabilité et sécurité multi-utilisateurs.",
    icon: '<i class="bi bi-ubuntu text-danger"></i>',
    img: "img/01-se/se-linux.jpg"
  },
  macos: {
    title: "Apple macOS Sonoma",
    sub: "Système d'Exploitation Unix Propriétaire pour ordinateurs Mac (Apple Silicon)",
    desc: "Interface graphique soignée avec barre de menu supérieure, Dock dynamique, Finder et noyau hybride Darwin XNU.",
    icon: '<i class="bi bi-apple text-dark"></i>',
    img: "img/01-se/se-macos.jpg"
  },
  android: {
    title: "Google Android 14",
    sub: "Système d'Exploitation Mobile pour Smartphones et Tablettes",
    desc: "Interface tactile Material You avec widgets dynamiques, tiroir d'applications, sandbox applicatif SELinux et noyau Linux AOSP.",
    icon: '<i class="bi bi-android2 text-success"></i>',
    img: "img/01-se/se-android.svg"
  },
  ios: {
    title: "Apple iOS 17 / iPadOS",
    sub: "Système d'Exploitation Mobile Propriétaire pour iPhone et iPad",
    desc: "Interface gestuelle ultra-fluide avec Dynamic Island, widgets d'écran d'accueil, Secure Enclave et API Metal.",
    icon: '<i class="bi bi-apple text-secondary"></i>',
    img: "img/01-se/se-ios.svg"
  },
  watchos: {
    title: "Apple watchOS / Google WearOS",
    sub: "Système d'Exploitation Embarqué pour Montres Intelligentes (Wearables)",
    desc: "Cadran numérique Always-On, anneaux d'activité physique, suivi biométrique en temps réel (ECG, BPM) et micro-noyau économe en énergie.",
    icon: '<i class="bi bi-smartwatch text-info"></i>',
    img: "img/01-se/se-watchos.svg"
  },
  qnx: {
    title: "BlackBerry QNX Neutrino RTOS",
    sub: "Système d'Exploitation Embarqué Temps Réel (Automobile / Cockpit Numérique)",
    desc: "Micro-noyau déterministe temps réel (< 1 ms), certifié pour la sécurité critique (ISO 26262 ASIL D) dans plus de 215 millions de véhicules.",
    icon: '<i class="bi bi-car-front-fill text-warning"></i>',
    img: "img/01-se/se-qnx.svg"
  },
  freertos: {
    title: "FreeRTOS & ESP-IDF (ESP32)",
    sub: "Système d'Exploitation Temps Réel Ultra-Léger pour Microcontrôleurs IoT",
    desc: "Ordonnancement multitâche préemptif par priorités, files d'attente (Queues), sémaphores et gestion télémétrique des capteurs connectés.",
    icon: '<i class="bi bi-motherboard text-secondary"></i>',
    img: "img/01-se/se-freertos.svg"
  }
};

window.openOSModal = function(osKey) {
  const os = OS_PREVIEWS[osKey];
  if (!os) return;

  const modalEl = document.getElementById('modalOSPreview');
  if (!modalEl) return;

  const labelEl = document.getElementById('modalOSPreviewLabel');
  const subEl = document.getElementById('modalOSSub');
  const descEl = document.getElementById('modalOSDesc');
  const iconEl = document.getElementById('modalOSIcon');
  const imgEl = document.getElementById('modalOSImage');

  if (labelEl) labelEl.textContent = os.title;
  if (subEl) subEl.textContent = os.sub;
  if (descEl) descEl.textContent = os.desc;
  if (iconEl) iconEl.innerHTML = os.icon;
  if (imgEl) {
    imgEl.src = os.img;
    imgEl.alt = os.title;
  }

  const bsModal = bootstrap.Modal.getOrCreateInstance(modalEl);
  bsModal.show();
};

// 6. Gestion du Zoom d'images et Figures dans une Modale Lightbox
function initImageLightbox() {
  // Créer dynamiquement la modale Lightbox si elle n'existe pas
  let modalEl = document.getElementById('imageLightboxModal');
  if (!modalEl) {
    const modalHtml = `
      <div class="modal fade modal-lightbox" id="imageLightboxModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered modal-xl">
          <div class="modal-content">
            <div class="modal-header d-flex justify-content-between align-items-center">
              <div class="d-flex align-items-center gap-2 overflow-hidden me-2">
                <i class="bi bi-zoom-in text-info fs-5"></i>
                <h5 class="modal-title fs-6 fw-bold text-truncate" id="lightboxTitle">Aperçu de l'illustration</h5>
              </div>
              <div class="d-flex align-items-center gap-2 flex-shrink-0">
                <a id="lightboxDirectLink" href="#" target="_blank" class="btn btn-sm btn-outline-info rounded-pill px-3" title="Ouvrir le fichier original dans un nouvel onglet">
                  <i class="bi bi-box-arrow-up-right me-1"></i> Plein écran
                </a>
                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Fermer"></button>
              </div>
            </div>
            <div class="modal-body text-center">
              <img id="lightboxImg" src="" alt="Illustration agrandie" class="lightbox-img img-fluid">
            </div>
            <div class="modal-footer justify-content-center text-center">
              <div id="lightboxCaption" class="lightbox-caption mb-0"></div>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHtml);
    modalEl = document.getElementById('imageLightboxModal');
  }

  const titleEl = document.getElementById('lightboxTitle');
  const imgEl = document.getElementById('lightboxImg');
  const captionEl = document.getElementById('lightboxCaption');
  const directLinkEl = document.getElementById('lightboxDirectLink');
  
  if (!modalEl || !titleEl || !imgEl) return;

  // Sélectionner toutes les figures et images du contenu pédagogique
  const figures = document.querySelectorAll('.figure-custom, .course-content figure');
  
  figures.forEach(figure => {
    const img = figure.querySelector('img');
    if (!img) return;

    // Ajouter le badge indicateur "Agrandir"
    if (!figure.querySelector('.lightbox-zoom-hint')) {
      const hint = document.createElement('div');
      hint.className = 'lightbox-zoom-hint';
      hint.innerHTML = '<i class="bi bi-zoom-in me-1"></i> Agrandir';
      figure.appendChild(hint);
    }

    figure.addEventListener('click', (e) => {
      // Éviter si l'utilisateur clique sur un lien externe éventuel
      if (e.target.closest('a') && !e.target.closest('.figure-custom') && !e.target.closest('figure')) return;
      
      const figcaption = figure.querySelector('figcaption');
      const captionText = figcaption ? figcaption.innerHTML : (img.alt || '');
      const cleanTitle = img.alt || (figcaption ? figcaption.textContent.trim() : "Illustration agrandie");

      imgEl.src = img.src;
      imgEl.alt = cleanTitle;
      titleEl.textContent = cleanTitle;
      if (captionEl) captionEl.innerHTML = captionText;
      if (directLinkEl) directLinkEl.href = img.src;

      const bsModal = bootstrap.Modal.getOrCreateInstance(modalEl);
      bsModal.show();
    });
  });

  // Gérer également les images directes dans le contenu qui ne sont pas dans une figure
  document.querySelectorAll('.course-content img:not(.no-lightbox)').forEach(img => {
    if (img.closest('.figure-custom') || img.closest('figure') || img.closest('.modal')) return;
    
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => {
      const cleanTitle = img.alt || "Illustration agrandie";
      imgEl.src = img.src;
      imgEl.alt = cleanTitle;
      titleEl.textContent = cleanTitle;
      if (captionEl) captionEl.textContent = img.alt || '';
      if (directLinkEl) directLinkEl.href = img.src;

      const bsModal = bootstrap.Modal.getOrCreateInstance(modalEl);
      bsModal.show();
    });
  });
}
