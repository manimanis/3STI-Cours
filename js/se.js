/**
 * js/se.js - Logique interactive pour le Chapitre 2 : Systèmes d'Exploitation (SE)
 * - Modal détaillé des Systèmes d'Exploitation (Windows, Linux, macOS, Android, iOS, FreeRTOS)
 * - Simulateur de Processus & Terminal CLI
 * - Application Vue.js pour les Exercices & QCM SE (20 Questions officielles)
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
  // 3. INITIALISATION DU MOTEUR QCM SE (4 EXERCICES DISTINCTS DE 5 QUESTIONS)
  // =========================================================================
  if (window.initQCMEngine) {
    window.initQCMEngine('se-app', {
      groups: [
        {
          id: "ex1-qcm-fondamentaux",
          title: "Exercice 1 : Rôle, Définitions & Architecture du SE",
          domain: "Fondamentaux & Noyau",
          description: "Évaluez votre maîtrise des concepts de base, du rôle du noyau (Kernel) et de la typologie des systèmes d'exploitation.",
          questions: [
            {
              domain: "Rôle du SE",
              question: "1. Quel est le rôle principal d'un système d'exploitation ?",
              options: [
                "Compiler des programmes Python.",
                "Remplacer la mémoire vive de l'ordinateur.",
                "Servir d'intermédiaire entre le matériel, les logiciels et l'utilisateur.",
                "Fabriquer les composants électroniques."
              ],
              correct: 2,
              explanation: "Le SE assure l'interface fondamentale d'abstraction entre le matériel physique, les applications logicielles et l'utilisateur."
            },
            {
              domain: "Architecture SE",
              question: "2. Le composant central du SE chargé en permanence en mémoire vive s'appelle :",
              options: [
                "Le Shell.",
                "Le Pilote.",
                "Le BIOS.",
                "Le Noyau (Kernel)."
              ],
              correct: 3,
              explanation: "Le noyau (Kernel) réside en permanence en RAM et gère le processeur, la mémoire vive et les accès aux ressources critiques en Ring 0."
            },
            {
              domain: "Typologie SE",
              question: "3. Lequel des systèmes suivants est un système d'exploitation pour appareils mobiles ?",
              options: [
                "iOS.",
                "Ubuntu Desktop.",
                "Windows Server.",
                "macOS."
              ],
              correct: 0,
              explanation: "Apple iOS est un système d'exploitation spécialement optimisé pour les smartphones iPhone et tablettes iPad."
            },
            {
              domain: "SE Embarqués",
              question: "4. Lequel des systèmes suivants est un système d'exploitation embarqué (Embedded OS) ?",
              options: [
                "Windows 11.",
                "QNX.",
                "Fedora Linux.",
                "MS-DOS."
              ],
              correct: 1,
              explanation: "QNX est un micro-noyau temps réel embarqué utilisé dans les systèmes critiques tels que l'automobile et les robots industriels."
            },
            {
              domain: "Licences SE",
              question: "5. Parmi les systèmes d'exploitation suivants, lequel est Open Source (Libre) ?",
              options: [
                "Microsoft Windows.",
                "Apple macOS.",
                "GNU/Linux.",
                "Apple iOS."
              ],
              correct: 2,
              explanation: "GNU/Linux est distribué sous licences libres (ex: GPL) garantissant l'accès complet, la modification et la redistribution du code source."
            }
          ]
        },
        {
          id: "ex2-qcm-materiel-boot",
          title: "Exercice 2 : Gestion du Matériel, Pilotes & Séquence de Boot",
          domain: "Pilotes, Boot & Mémoire",
          description: "Testez vos connaissances sur l'amorçage de l'ordinateur (BIOS/UEFI), les pilotes de périphériques et la mémoire virtuelle (Swap).",
          questions: [
            {
              domain: "Périphériques",
              question: "6. Quel programme permet au système d'exploitation de communiquer avec une imprimante spécifique ?",
              options: [
                "Le compilateur.",
                "L'antivirus.",
                "Le bootloader.",
                "Le pilote de périphérique (Driver)."
              ],
              correct: 3,
              explanation: "Le pilote (driver) traduit les requêtes d'impression génériques du SE en instructions physiques compréhensibles par le matériel."
            },
            {
              domain: "Boot Process",
              question: "7. Le micrologiciel initialisant les composants matériels au démarrage du PC est :",
              options: [
                "Le BIOS / UEFI.",
                "Le Noyau Linux.",
                "Le Pare-feu.",
                "L'Explorateur de fichiers."
              ],
              correct: 0,
              explanation: "Le micrologiciel BIOS ou UEFI réside sur la carte mère et effectue le test POST avant de passer la main au chargeur d'amorçage."
            },
            {
              domain: "Mémoire Virtuelle",
              question: "8. La mémoire virtuelle (Swap) est utilisée lorsque :",
              options: [
                "Le disque dur est éteint.",
                "La mémoire vive (RAM) est saturée.",
                "Le processeur n'a plus de courant.",
                "L'écran est déconnecté."
              ],
              correct: 1,
              explanation: "Lorsque la RAM physique est saturée, le SE transfère des pages de mémoire inactives vers le fichier d'échange (swap) sur le disque de stockage."
            },
            {
              domain: "Interfaces UI",
              question: "9. Quel type d'interface utilisateur repose uniquement sur la saisie de texte et de commandes ?",
              options: [
                "GUI (Graphical User Interface).",
                "HDMI.",
                "CLI (Command Line Interface).",
                "USB."
              ],
              correct: 2,
              explanation: "La CLI (Command Line Interface) est l'interpréteur de commandes en mode texte (terminal Bash, invite CMD, PowerShell)."
            },
            {
              domain: "Virtualisation",
              question: "10. Lequel des logiciels suivants est un hyperviseur permettant d'exécuter des machines virtuelles ?",
              options: [
                "Microsoft Word.",
                "VLC Media Player.",
                "Google Chrome.",
                "VMware Workstation."
              ],
              correct: 3,
              explanation: "VMware Workstation et Oracle VirtualBox sont des hyperviseurs de Type 2 (Hôte) permettant de créer et d'exécuter des machines virtuelles."
            }
          ]
        },
        {
          id: "ex3-qcm-virtualisation-processus",
          title: "Exercice 3 : Virtualisation, Processus & Sécurité Réseau",
          domain: "VM, Pare-feu & Tâches",
          description: "Vérifiez vos acquis sur les machines virtuelles, le rôle du pare-feu et l'exécution multitâche des processus.",
          questions: [
            {
              domain: "Virtualisation",
              question: "11. Dans une machine virtuelle, comment appelle-t-on le système d'exploitation installé dans la VM ?",
              options: [
                "Système invité (Guest OS).",
                "Système hôte (Host OS).",
                "Système maître (Master OS).",
                "Système BIOS."
              ],
              correct: 0,
              explanation: "Le système installé à l'intérieur de la machine virtuelle est le système invité (Guest OS), tandis que l'OS physique principal est l'hôte (Host OS)."
            },
            {
              domain: "Sécurité Réseau",
              question: "12. Quel est le rôle d'un pare-feu (Firewall) ?",
              options: [
                "Nettoyer la poussière dans l'ordinateur.",
                "Filtrer et contrôler le trafic réseau entrant et sortant.",
                "Accélérer la vitesse du processeur.",
                "Supprimer les fichiers en double."
              ],
              correct: 1,
              explanation: "Le pare-feu surveille et filtre les flux de paquets réseau selon des règles strictes basées sur les ports, protocoles et adresses IP."
            },
            {
              domain: "Sécurité & Malwares",
              question: "13. Un malware qui bloque l'accès aux fichiers et demande de l'argent s'appelle :",
              options: [
                "Un Spyware.",
                "Un Ver.",
                "Un Ransomware (Rançongiciel).",
                "Un Adware."
              ],
              correct: 2,
              explanation: "Le rançongiciel (Ransomware) chiffre les données de la victime et extorque un paiement en cryptomonnaie pour fournir la clé."
            },
            {
              domain: "Protection Antivirus",
              question: "14. Quelle méthode de détection antivirus repose sur la recherche de comportements anormaux ?",
              options: [
                "L'analyse par signature.",
                "La défragmentation.",
                "Le formatage.",
                "L'analyse heuristique."
              ],
              correct: 3,
              explanation: "L'analyse heuristique et comportementale identifie les menaces inconnues ou 'zéro-day' en observant les activités anormales des programmes."
            },
            {
              domain: "Typologie SE",
              question: "15. Un système d'exploitation capable de faire tourner plusieurs programmes en même temps est dit :",
              options: [
                "Multitâche.",
                "Monotâche.",
                "Monoutilisateur.",
                "Séquentiel."
              ],
              correct: 0,
              explanation: "Un SE multitâche partage les cycles processeur entre plusieurs processus simultanés via un ordonnanceur (scheduler)."
            }
          ]
        },
        {
          id: "ex4-qcm-securite-maintenance",
          title: "Exercice 4 : Sécurité, Privilèges, Fichiers & Maintenance",
          domain: "Droits, FS & Mises à Jour",
          description: "Testez votre compréhension de la gestion des privilèges root, des snapshots de VM, des systèmes de fichiers et des mises à jour.",
          questions: [
            {
              domain: "Droits & Privilèges",
              question: "16. Sous Linux, quel utilisateur possède tous les privilèges d'administration ?",
              options: [
                "Guest.",
                "Root.",
                "Admin.",
                "Default."
              ],
              correct: 1,
              explanation: "Le super-utilisateur 'root' (UID 0) possède tous les droits de lecture, écriture et modification du système sous Linux."
            },
            {
              domain: "Virtualisation",
              question: "17. À quoi sert un 'Instantané' (Snapshot) dans un logiciel de virtualisation ?",
              options: [
                "Prendre une photo de l'utilisateur avec la webcam.",
                "Éteindre définitivement la machine virtuelle.",
                "Sauvegarder l'état exact de la machine virtuelle à un instant donné.",
                "Augmenter la vitesse d'Internet."
              ],
              correct: 2,
              explanation: "Le Snapshot capture l'état complet (mémoire, disques, configuration) d'une VM, permettant une restauration instantanée en cas de problème."
            },
            {
              domain: "Boot Process",
              question: "18. Quel chargeur d'amorçage (Bootloader) est couramment utilisé dans les distributions Linux ?",
              options: [
                "NTFS.",
                "FAT32.",
                "Apache.",
                "GRUB."
              ],
              correct: 3,
              explanation: "GRUB (GRand Unified Bootloader) est le chargeur d'amorçage le plus populaire dans l'écosystème GNU/Linux."
            },
            {
              domain: "Systèmes de Fichiers",
              question: "19. Lequel des systèmes de fichiers suivants est le système standard utilisé par Windows moderne ?",
              options: [
                "NTFS.",
                "ext4.",
                "HFS+.",
                "APFS."
              ],
              correct: 0,
              explanation: "NTFS (New Technology File System) est le système de fichiers journalisé standard utilisé par Windows 10, 11 et Windows Server."
            },
            {
              domain: "Maintenance & Sécurité",
              question: "20. Pourquoi est-il crucial d'appliquer régulièrement les mises à jour du système d'exploitation ?",
              options: [
                "Pour changer obligatoirement le fond d'écran.",
                "Pour corriger les failles de sécurité et améliorer la stabilité.",
                "Pour effacer les disques durs.",
                "Pour désinstaller les périphériques."
              ],
              correct: 1,
              explanation: "Les mises à jour de sécurité (patches) corrigent les vulnérabilités découvertes et renforcent la stabilité et la performance du SE."
            }
          ]
        }
      ],
      associations: [
        {
          id: "assoc-se-concepts",
          title: "Association A : Concepts et Définitions",
          badge: "Concepts SE",
          icon: "bi bi-puzzle-fill text-primary",
          description: "Reliez chaque composant ou notion de la Colonne A à sa définition correspondante dans la Colonne B :",
          leftHeader: "Colonne A (Composant / Notion)",
          rightHeader: "Colonne B (Définition)",
          items: [
            { id: "1", text: "1. Noyau (Kernel)", correctKey: "c", explanation: "Le noyau est le cœur du SE gérant directement le processeur, la RAM et les périphériques." },
            { id: "2", text: "2. Pilote (Driver)", correctKey: "a", explanation: "Le pilote logiciel traduit les commandes génériques du SE en instructions pour le matériel spécifique." },
            { id: "3", text: "3. Mémoire virtuelle", correctKey: "b", explanation: "Espace d'échange (swap/fichier de pagination) sur disque pour suppléer la RAM saturée." },
            { id: "4", text: "4. Pare-feu (Firewall)", correctKey: "d", explanation: "Filtre et surveille le trafic réseau selon des règles d'autorisation strictes." },
            { id: "5", text: "5. Hyperviseur", correctKey: "e", explanation: "Plateforme logicielle permettant de créer et d'exécuter des machines virtuelles isolées." }
          ],
          targets: [
            { key: "a", text: "Programme assurant la traduction entre le SE et un matériel spécifique." },
            { key: "b", text: "Espace disque utilisé pour suppléer une mémoire vive saturée." },
            { key: "c", text: "Cœur du SE assurant la gestion directe des ressources matérielles." },
            { key: "d", text: "Logiciel de surveillance et de filtrage des flux réseau." },
            { key: "e", text: "Logiciel permettant de créer et d'exécuter des machines virtuelles." }
          ]
        },
        {
          id: "assoc-se-categories",
          title: "Association B : Systèmes d'Exploitation et Catégories",
          badge: "Typologie SE",
          icon: "bi bi-tags-fill text-info",
          description: "Reliez chaque système d'exploitation à sa catégorie ou caractéristique principale :",
          leftHeader: "Colonne A (Système d'exploitation)",
          rightHeader: "Colonne B (Catégorie / Caractéristique)",
          items: [
            { id: "1", text: "1. Ubuntu Linux", correctKey: "c", explanation: "Ubuntu est une distribution GNU/Linux libre et open source largement utilisée sur PC et serveurs." },
            { id: "2", text: "2. WatchOS", correctKey: "d", explanation: "WatchOS est le système embarqué propriétaire développé par Apple pour montres connectées." },
            { id: "3", text: "3. iOS", correctKey: "a", explanation: "iOS est le système d'exploitation propriétaire développé par Apple pour les iPhone." },
            { id: "4", text: "4. Windows 11", correctKey: "b", explanation: "Windows 11 est le système d'exploitation grand public propriétaire développé par Microsoft pour PC." },
            { id: "5", text: "5. QNX", correctKey: "e", explanation: "QNX est un SE temps réel à micro-noyau pour les systèmes critiques (automobile, industrie)." }
          ],
          targets: [
            { key: "a", text: "SE pour smartphone développé par Apple (Propriétaire)." },
            { key: "b", text: "SE pour ordinateurs personnels développé par Microsoft (Propriétaire)." },
            { key: "c", text: "SE libre et open source pour PC et serveurs." },
            { key: "d", text: "SE embarqué dédié aux montres connectées." },
            { key: "e", text: "SE temps réel embarqué dans les systèmes critiques (automobile, industrie)." }
          ]
        }
      ]
    });
  }

});
