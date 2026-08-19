/**
 * js/se.js - Logique interactive pour le Chapitre 2 : Systèmes d'Exploitation (SE)
 * - Modal détaillé des Systèmes d'Exploitation (Windows, Linux, macOS, Android, iOS, FreeRTOS)
 * - Simulateur de Processus & Terminal CLI
 * - Application Vue.js pour les Exercices & QCM SE
 */

document.addEventListener('DOMContentLoaded', () => {

  // =========================================================================
  // 1. MODAL DÉTAILLÉ DES SYSTÈMES D'EXPLOITATION
  // =========================================================================
  const osData = {
    windows: {
      title: "Microsoft Windows",
      badge: "Propriétaire &bull; Grand Public / Entreprise",
      badgeClass: "bg-primary",
      desc: "Système d'exploitation commercial développé par Microsoft, dominant le marché des ordinateurs de bureau et portables.",
      noyau: "Hybride (Windows NT Kernel)",
      fs: "NTFS (New Technology File System), ReFS, FAT32/exFAT",
      licence: "Commerciale / Propriétaire",
      caract: [
        "Interface graphique moderne (Fluent Design) avec Explorateur de fichiers.",
        "Gestion poussée des pilotes de périphériques et rétrocompatibilité applicative (Win32/x64).",
        "Outils d'administration intégrés : PowerShell, Registre Windows, Gestionnaire des tâches.",
        "Sécurité renforcée avec Windows Defender, BitLocker et isolation basée sur la virtualisation (VBS)."
      ],
      cmd: "dir, cls, tasklist, taskkill, ipconfig, netstat, sfc /scannow, shutdown"
    },
    linux: {
      title: "GNU / Linux (Distributions Ubuntu, Debian, RedHat)",
      badge: "Open-Source &bull; Serveurs / Cloud / Développeurs",
      badgeClass: "bg-success",
      desc: "Famille de systèmes d'exploitation libres et open-source basés sur le noyau monolithique Linux créé par Linus Torvalds en 1991.",
      noyau: "Monolithique modulaire (Noyau Linux avec chargement dynamique de modules LKM)",
      fs: "ext4, Btrfs, XFS, ZFS",
      licence: "Libre & Open-Source (GNU GPL v2)",
      caract: [
        "Modèle multi-utilisateurs et multi-tâches préemptif extrêmement robuste.",
        "Structure arborescente unique partant de la racine <code>/</code> (/etc, /home, /var, /usr, /dev).",
        "Gestion granulaire des permissions et droits d'accès (rwx pour Propriétaire, Groupe, Autres).",
        "Puissance des interpréteurs de commandes CLI (Bash, Zsh) et gestionnaires de paquets (apt, dnf)."
      ],
      cmd: "ls -la, ps aux, top, kill -9, chmod, chown, grep, ifconfig / ip a, sudo apt update"
    },
    macos: {
      title: "Apple macOS (macOS Sonoma / Sequoia)",
      badge: "Propriétaire &bull; Stations Créatives Apple",
      badgeClass: "bg-dark",
      desc: "Système d'exploitation conçu par Apple pour ses ordinateurs Mac, optimisé exclusivement pour le matériel propriétaire Apple Silicon (SoC M1/M2/M3/M4).",
      noyau: "Hybride XNU (Mach + FreeBSD / BSD POSIX)",
      fs: "APFS (Apple File System) avec chiffrement natif et instantanés (Snapshots)",
      licence: "Propriétaire (avec composants open-source Darwin/WebKit)",
      caract: [
        "Architecture certifiée UNIX 03 assurant une compatibilité totale avec les standards POSIX.",
        "Interface utilisateur Aqua intuitive et fluide avec intégration poussée de l'écosystème Apple.",
        "Sécurité renforcée par Secure Boot, FileVault, Gatekeeper et bac à sable applicatif (Sandboxing).",
        "Optimisation exceptionnelle des performances par watt grâce à l'architecture ARM unifiée."
      ],
      cmd: "ls, top, ps -ef, open, brew, diskutil, defaults write, system_profiler"
    },
    android: {
      title: "Google Android",
      badge: "Open-Source / Mobile &bull; Smartphones & Tablettes",
      badgeClass: "bg-success",
      desc: "Système d'exploitation mobile le plus répandu au monde, basé sur une version modifiée du noyau Linux et développé par l'Open Handset Alliance (Google).",
      noyau: "Noyau Linux adapté pour appareils mobiles (gestion d'énergie aggressive)",
      fs: "ext4, F2FS (Flash-Friendly File System)",
      licence: "Open-Source (AOSP sous licence Apache 2.0) + Services propriétaires Google (GMS)",
      caract: [
        "Exécution des applications dans l'environnement d'exécution ART (Android Runtime / compilation AOT/JIT).",
        "Isolation stricte de chaque application dans un bac à sable (Sandbox) avec UID utilisateur distinct.",
        "Gestion efficace de la batterie et mise en veille des processus en arrière-plan (Doze Mode).",
        "Support tactile capacitif multi-touch, géolocalisation GPS, capteurs biométriques et NFC."
      ],
      cmd: "adb devices, adb shell, logcat, pm list packages, dumpsys battery"
    },
    ios: {
      title: "Apple iOS / iPadOS",
      badge: "Propriétaire Mobile &bull; iPhone & iPad",
      badgeClass: "bg-info text-dark",
      desc: "Système d'exploitation mobile propriétaire développé par Apple pour les gammes iPhone et iPad, réputé pour sa fluidité et sa sécurité.",
      noyau: "Noyau hybride XNU dérivé de Darwin (optimisé pour processeurs Apple A-Series)",
      fs: "APFS (Apple File System) chiffré par clé matérielle",
      licence: "Propriétaire",
      caract: [
        "Écosystème hautement sécurisé : signature cryptographique obligatoire de toutes les applications.",
        "Protection des données utilisateur via l'enclave sécurisée (Secure Enclave) et chiffrement matériel.",
        "Interface tactile réactive avec gestion fine des gestes multitouches et rendu graphique Metal.",
        "Mises à jour logicielles simultanées et directes assurées sur plusieurs générations d'appareils."
      ],
      cmd: "Console de debug Xcode, ideviceinfo, libimobiledevice"
    },
    freertos: {
      title: "FreeRTOS & Systèmes Temps Réel (RTOS)",
      badge: "Open-Source &bull; Systèmes Embarqués & IoT",
      badgeClass: "bg-warning text-dark",
      desc: "Système d'exploitation temps réel (RTOS) ultra-léger conçu pour les microcontrôleurs à ressources contraintes (ESP32, STM32, ARM Cortex-M).",
      noyau: "Micro-noyau temps réel préemptif déterministe",
      fs: "SPIFFS, LittleFS, FAT (en mémoire Flash SPI)",
      licence: "Open-Source (Licence MIT)",
      caract: [
        "Ordonnancement temps réel préemptif par priorité garantissant un temps de réponse déterministe borné (&lt; quelques microsecondes).",
        "Empreinte mémoire extrêmement réduite : noyau de seulement 4 à 9 Ko de mémoire Flash.",
        "Primitives de synchronisation inter-tâches rapides : Sémaphores, Mutex, Files de messages (Queues).",
        "Intégré en standard dans le SDK ESP-IDF officiel pour gérer les deux c&oelig;urs du processeur ESP32."
      ],
      cmd: "xTaskCreate(), vTaskDelay(), xQueueSend(), xSemaphoreTake()"
    }
  };

  // Gestion des clics sur les cartes OS pour ouvrir le modal
  const osCards = document.querySelectorAll('.os-card');
  const osModalEl = document.getElementById('osDetailModal');
  let osModal = null;
  if (osModalEl && window.bootstrap) {
    osModal = new bootstrap.Modal(osModalEl);
  }

  osCards.forEach(card => {
    card.addEventListener('click', () => {
      const osKey = card.getAttribute('data-os');
      const data = osData[osKey];
      if (data && osModal) {
        document.getElementById('osModalTitle').textContent = data.title;
        const badgeEl = document.getElementById('osModalBadge');
        badgeEl.className = `badge ${data.badgeClass} fw-bold px-3 py-1`;
        badgeEl.innerHTML = data.badge;
        document.getElementById('osModalDesc').textContent = data.desc;
        document.getElementById('osModalNoyau').innerHTML = `<strong>Type de noyau :</strong> ${data.noyau}`;
        document.getElementById('osModalFs').innerHTML = `<strong>Systèmes de fichiers :</strong> ${data.fs}`;
        document.getElementById('osModalLicence').innerHTML = `<strong>Modèle de licence :</strong> ${data.licence}`;

        const listEl = document.getElementById('osModalCaract');
        listEl.innerHTML = data.caract.map(c => `<li>${c}</li>`).join('');

        document.getElementById('osModalCmd').textContent = data.cmd;
        osModal.show();
      }
    });
  });

  // =========================================================================
  // 2. SIMULATEUR INTERACTIF SE (Gestionnaire de Processus & Terminal CLI)
  // =========================================================================
  const cliInput = document.getElementById('se-cli-input');
  const cliOutput = document.getElementById('se-cli-output');
  if (cliInput && cliOutput) {
    const processes = [
      { pid: 1, name: "systemd", cpu: "0.1%", mem: "18.4 MB", state: "En veille (S)" },
      { pid: 142, name: "nginx_server", cpu: "1.2%", mem: "45.0 MB", state: "En cours (R)" },
      { pid: 310, name: "mysqld", cpu: "0.8%", mem: "180.2 MB", state: "En cours (R)" },
      { pid: 512, name: "python_app", cpu: "3.4%", mem: "64.1 MB", state: "En cours (R)" },
      { pid: 890, name: "bash_terminal", cpu: "0.0%", mem: "5.8 MB", state: "En cours (R)" }
    ];

    cliInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const cmd = cliInput.value.trim();
        cliInput.value = '';
        if (!cmd) return;

        const line = document.createElement('div');
        line.innerHTML = `<span class="text-success fw-bold">user@3sti-vm:~$</span> ${cmd}`;
        cliOutput.appendChild(line);

        const resp = document.createElement('div');
        resp.className = 'mb-2 text-white';

        const parts = cmd.split(' ');
        const mainCmd = parts[0].toLowerCase();

        switch (mainCmd) {
          case 'help':
            resp.innerHTML = `Commandes disponibles :<br>
            - <span class="text-warning">ps</span> : Affiche les processus en cours d'exécution.<br>
            - <span class="text-warning">top</span> : Tableau de bord CPU / Mémoire.<br>
            - <span class="text-warning">kill &lt;PID&gt;</span> : Termine un processus.<br>
            - <span class="text-warning">free</span> : État de la mémoire RAM et Swap.<br>
            - <span class="text-warning">uname -a</span> : Informations sur le noyau du SE.<br>
            - <span class="text-warning">clear</span> : Efface l'écran du terminal.`;
            break;
          case 'clear':
            cliOutput.innerHTML = '';
            return;
          case 'ps':
            let table = `<table class="table table-dark table-sm table-borderless small my-1">
              <thead><tr class="text-muted"><th>PID</th><th>NOM</th><th>CPU</th><th>RAM</th><th>ÉTAT</th></tr></thead><tbody>`;
            processes.forEach(p => {
              table += `<tr><td>${p.pid}</td><td class="text-info">${p.name}</td><td>${p.cpu}</td><td>${p.mem}</td><td>${p.state}</td></tr>`;
            });
            table += `</tbody></table>`;
            resp.innerHTML = table;
            break;
          case 'top':
            resp.innerHTML = `Tasks: 5 total, 4 running, 1 sleeping<br>
            %Cpu(s): 5.5 us, 1.2 sy, 0.0 ni, 93.3 id<br>
            MiB Mem : 2048.0 total, 1240.5 free, 512.4 used, 295.1 buff/cache`;
            break;
          case 'free':
            resp.innerHTML = `              total        used        free      shared  buff/cache   available<br>
Mem:        2097152      524288     1269760       12288      303104     1572864<br>
Swap:       1048576           0     1048576`;
            break;
          case 'uname':
            resp.innerHTML = `Linux 3sti-vm 6.8.0-45-generic #45-Ubuntu SMP PREEMPT_DYNAMIC x86_64 GNU/Linux`;
            break;
          case 'kill':
            const targetPid = parseInt(parts[1]);
            const pIdx = processes.findIndex(p => p.pid === targetPid);
            if (pIdx !== -1) {
              const killed = processes.splice(pIdx, 1)[0];
              resp.innerHTML = `<span class="text-danger">[Signal SIGKILL 9 envoyé]</span> Processus ${killed.name} (PID: ${killed.pid}) arrêté avec succès.`;
            } else {
              resp.innerHTML = `<span class="text-danger">kill: Erreur : PID '${parts[1]}' introuvable.</span>`;
            }
            break;
          default:
            resp.innerHTML = `<span class="text-danger">Commande non reconnue : '${cmd}'. Tapez 'help' pour voir les commandes disponibles.</span>`;
        }

        cliOutput.appendChild(resp);
        cliOutput.scrollTop = cliOutput.scrollHeight;
      }
    });
  }

  // =========================================================================
  // 3. APPLICATION VUE.JS POUR LE QCM SE (01-se-exercices.html)
  // =========================================================================
  const seAppContainer = document.getElementById('se-app');
  if (seAppContainer && window.Vue) {
    const { createApp } = window.Vue;

    createApp({
      data() {
        return {
          submitted: false,
          score: 0,
          userAnswers: new Array(10).fill(null),
          questions: [
            {
              domain: "Rôle du SE",
              question: "Quel est le rôle fondamental d'un Système d'Exploitation (SE) au sein d'un ordinateur ?",
              options: [
                "Créer des pages web et concevoir des bases de données SQL.",
                "Servir d'intermédiaire d'abstraction entre les composants matériels (CPU, RAM, Disque) et les logiciels applicatifs de l'utilisateur.",
                "Remplacer les puces physiques de la carte mère par du code logiciel.",
                "Accélérer le débit de la connexion Internet en compressant les câbles."
              ],
              correct: 1,
              explanation: "Le SE fournit une couche d'abstraction matérielle (HAL) et gère l'allocation équitable et sécurisée des ressources."
            },
            {
              domain: "Architecture Noyau",
              question: "Quelle est la différence essentielle entre le Mode Utilisateur (User Mode) et le Mode Noyau (Kernel Mode) d'un processeur ?",
              options: [
                "Le mode utilisateur est réservé aux jeux vidéo et le mode noyau aux calculs mathématiques.",
                "En mode noyau, le code dispose d'un accès illimité au matériel et à la mémoire physique ; en mode utilisateur, l'accès est restreint et sécurisé pour éviter les crashs.",
                "Le mode noyau ne fonctionne que si la souris est débranchée.",
                "Le mode utilisateur n'utilise jamais de mémoire RAM."
              ],
              correct: 1,
              explanation: "La séparation matériellement assistée (Ring 0 / Ring 3) isole les processus applicatifs du code critique du noyau pour préserver la stabilité."
            },
            {
              domain: "Typologie des SE",
              question: "Parmi les caractéristiques suivantes, laquelle définit un Système d'Exploitation Temps Réel (RTOS) comme FreeRTOS ou QNX ?",
              options: [
                "Il possède les plus beaux graphismes pour les films 3D.",
                "Il garantit des temps de réponse et de traitement déterministes et strictement bornés dans le temps pour les tâches critiques.",
                "Il ne s'exécute que sur des serveurs Cloud disposant de 1 To de RAM.",
                "Il ne fonctionne qu'avec des écrans tactiles 120 Hz."
              ],
              correct: 1,
              explanation: "Le déterminisme temporel (respect strict des échéances sans latence imprévisible) est la définition d'un système temps réel (RTOS)."
            },
            {
              domain: "Mémoire Virtuelle",
              question: "À quoi sert le mécanisme de Pagination et de Mémoire Virtuelle géré par le SE conjointement avec la puce MMU du processeur ?",
              options: [
                "À effacer automatiquement tous les fichiers temporaires à l'extinction du PC.",
                "À allouer à chaque processus un espace d'adressage virtuel contigu isolé et à déborder sur le disque (Swap / Fichier d'échange) si la RAM est saturée.",
                "À remplacer le BIOS par un disque dur mécanique.",
                "À crypter les courriels envoyés via le réseau local."
              ],
              correct: 1,
              explanation: "La mémoire virtuelle isole les mémoires des processus et permet d'exécuter des programmes dont la taille dépasse la RAM physique disponible via le fichier d'échange (Swap)."
            },
            {
              domain: "Séquence de Boot",
              question: "Quel est l'ordre chronologique exact des étapes lors de la séquence de démarrage (Boot) d'un ordinateur ?",
              options: [
                "Session utilisateur -> Chargeur de démarrage -> POST -> Noyau SE.",
                "Mise sous tension -> Auto-test POST (Firmware UEFI/BIOS) -> Chargeur d'amorçage (Bootloader) -> Chargement du Noyau SE -> Initialisation des services.",
                "Chargement du Noyau -> Montage des disques -> Mise sous tension -> POST.",
                "Ouverture de session -> Pilotes de périphériques -> UEFI -> Extinction."
              ],
              correct: 1,
              explanation: "Le POST matériel initialise les composants, passe la main au Bootloader qui charge le noyau du SE en RAM avant d'initialiser les services utilisateurs."
            },
            {
              domain: "Systèmes de Fichiers",
              question: "Quel est le rôle d'un Système de Fichiers (File System) comme NTFS ou ext4 dans un SE ?",
              options: [
                "Refroidir le disque SSD lors des transferts volumineux.",
                "Organiser, structurer, indexer et sécuriser le stockage logique des fichiers et répertoires sur le support physique.",
                "Calculer l'itinéraire GPS sur une carte routière.",
                "Augmenter la résolution de l'écran."
              ],
              correct: 1,
              explanation: "Le système de fichiers gère l'arborescence, les métadonnées (droits, dates, tailles) et la table d'allocation des blocs de données sur le disque."
            },
            {
              domain: "Virtualisation",
              question: "Quelle est la distinction principale entre un Hyperviseur de Type 1 (Bare-Metal) et un Hyperviseur de Type 2 (Hosted) ?",
              options: [
                "Le Type 1 s'installe directement sur le matériel physique nu sans SE hôte ; le Type 2 s'exécute comme une application au-dessus d'un SE hôte préexistant.",
                "Le Type 1 est uniquement compatible avec macOS, le Type 2 avec Android.",
                "Le Type 1 nécessite obligatoirement une carte graphique de jeu vidéo.",
                "Il n'y a aucune différence, les deux fonctionnent de manière identique."
              ],
              correct: 0,
              explanation: "Les hyperviseurs Type 1 (ESXi, Proxmox) s'exécutent directement sur le matériel (hautes performances serveur) ; les Type 2 (VirtualBox, VMware Workstation) tournent sur un OS existant."
            },
            {
              domain: "Sauvegarde & Snapshots",
              question: "Qu'est-ce qu'un 'Snapshot' (Instantané) dans le contexte des machines virtuelles ?",
              options: [
                "Une simple capture d'écran graphique envoyée par courriel.",
                "Une sauvegarde instantanée de l'état complet (disque, RAM, configuration) d'une VM à un instant $T$, permettant un retour arrière immédiat.",
                "Une méthode pour supprimer définitivement une machine virtuelle.",
                "Un mot de passe administrateur temporaire."
              ],
              correct: 1,
              explanation: "Le snapshot fige l'état de la VM et permet de tester des modifications ou mises à jour risquées avec la garantie de pouvoir restaurer l'état exact en un clic."
            },
            {
              domain: "Sécurité & Malwares",
              question: "Comment qualifie-t-on un logiciel malveillant qui chiffre les fichiers de l'utilisateur et exige une rançon financière pour fournir la clé de déchiffrement ?",
              options: [
                "Un Ver informatique (Worm).",
                "Un Cheval de Troie (Trojan).",
                "Un Rançongiciel (Ransomware).",
                "Un Logiciel espion (Spyware)."
              ],
              correct: 2,
              explanation: "Le ransomware chiffre les données de la victime (ex: Wannacry, Locky) et exige une rançon pour débloquer les fichiers."
            },
            {
              domain: "Règle 3-2-1",
              question: "En sécurité informatique, que préconise la règle de sauvegarde professionnelle '3-2-1' ?",
              options: [
                "3 mots de passe différents, 2 ordinateurs portables, 1 écran.",
                "3 copies des données, sur 2 supports de stockage de types différents, dont 1 copie conservée hors site (cloud ou site distant).",
                "Sauvegarder 3 fois par jour pendant 2 semaines sur 1 seule clé USB.",
                "3 antivirus différents installés sur 2 disques durs."
              ],
              correct: 1,
              explanation: "La règle 3-2-1 : 3 copies des données, 2 supports technologiques distincts (ex: NAS + Disque externe), 1 copie hors-site (Cloud / coffre distant) pour parer aux incendies ou vols."
            }
          ]
        };
      },
      methods: {
        selectAnswer(qIdx, optIdx) {
          if (!this.submitted) {
            this.userAnswers[qIdx] = optIdx;
          }
        },
        getOptionClass(qIdx, optIdx) {
          if (!this.submitted) {
            return this.userAnswers[qIdx] === optIdx ? 'btn-primary text-white fw-bold' : 'btn-outline-secondary';
          }
          const correct = this.questions[qIdx].correct;
          const chosen = this.userAnswers[qIdx];
          if (optIdx === correct) {
            return 'btn-success text-white fw-bold';
          }
          if (chosen === optIdx && optIdx !== correct) {
            return 'btn-danger text-white fw-bold';
          }
          return 'btn-outline-secondary opacity-50';
        },
        submitQcm() {
          let s = 0;
          this.questions.forEach((q, idx) => {
            if (this.userAnswers[idx] === q.correct) {
              s++;
            }
          });
          this.score = s;
          this.submitted = true;

          // Confettis en cas de bon score (>= 7/10)
          if (s >= 7 && window.confetti) {
            window.confetti({
              particleCount: 100,
              spread: 70,
              origin: { y: 0.6 }
            });
          }
        },
        resetQcm() {
          this.submitted = false;
          this.score = 0;
          this.userAnswers = new Array(this.questions.length).fill(null);
        }
      }
    }).mount('#se-app');
  }

});
