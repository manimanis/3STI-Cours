/**
 * Module Spécifique : Réseaux Informatiques (02-reseaux.html)
 * Gestion du Calculateur IPv4 et du QCM 20 Questions
 */

const { createApp, ref, computed } = Vue;

createApp({
  setup() {
    // 1. Calculateur de Sous-Réseau IPv4
    const ipInput = ref('192.168.1.50');
    const cidrInput = ref(24);

    const toBin8 = (num) => (num >>> 0).toString(2).padStart(8, '0');

    const parseIp = (ipStr) => {
      const parts = ipStr.trim().split('.');
      if (parts.length !== 4) return null;
      const octets = parts.map(p => parseInt(p, 10));
      if (octets.some(o => isNaN(o) || o < 0 || o > 255)) return null;
      return octets;
    };

    const subnetInfo = computed(() => {
      const octets = parseIp(ipInput.value);
      const cidr = parseInt(cidrInput.value, 10);
      if (!octets || isNaN(cidr) || cidr < 1 || cidr > 32) {
        return { valid: false, error: "Adresse IPv4 ou masque CIDR invalide." };
      }

      const ip32 = ((octets[0] << 24) | (octets[1] << 16) | (octets[2] << 8) | octets[3]) >>> 0;
      const mask32 = cidr === 0 ? 0 : ((0xFFFFFFFF << (32 - cidr)) >>> 0);
      const maskOctets = [(mask32 >>> 24) & 255, (mask32 >>> 16) & 255, (mask32 >>> 8) & 255, mask32 & 255];

      const net32 = (ip32 & mask32) >>> 0;
      const netOctets = [(net32 >>> 24) & 255, (net32 >>> 16) & 255, (net32 >>> 8) & 255, net32 & 255];

      const bcast32 = (net32 | (~mask32 >>> 0)) >>> 0;
      const bcastOctets = [(bcast32 >>> 24) & 255, (bcast32 >>> 16) & 255, (bcast32 >>> 8) & 255, bcast32 & 255];

      let usableHosts = cidr < 31 ? Math.pow(2, 32 - cidr) - 2 : (cidr === 31 ? 2 : 1);

      return {
        valid: true,
        network: netOctets.join('.'),
        broadcast: bcastOctets.join('.'),
        mask: maskOctets.join('.'),
        usableHosts: usableHosts.toLocaleString('fr-FR'),
        ipBinary: octets.map(toBin8).join(' . '),
        maskBinary: maskOctets.map(toBin8).join(' . ')
      };
    });

    // 2. Les 4 Groupes de QCM Réseaux (5 Questions chacun)
    const groups = ref([
      {
        id: "ex1-qcm-typologie-topologie",
        title: "Exercice 1 : Typologie, Topologies & Architecture Réseau",
        domain: "Typologie & Modèles",
        description: "Évaluez votre compréhension des étendues de réseaux (LAN, WAN, PAN), des topologies physiques et du modèle Client/Serveur.",
        questions: [
          {
            domain: "Étendue Réseau",
            question: "1. Un réseau informatique reliant des ordinateurs à l'échelle d'une salle de classe est un :",
            options: ["WAN.", "MAN.", "LAN.", "PAN."],
            correct: 2,
            explanation: "Un LAN (Local Area Network) couvre une salle, un bâtiment ou un établissement scolaire."
          },
          {
            domain: "Adressage Physique",
            question: "2. L'adresse physique gravée sur la carte réseau est appelée :",
            options: ["Adresse MAC.", "Adresse IP.", "Adresse URL.", "Port TCP."],
            correct: 0,
            explanation: "L'adresse MAC (Media Access Control) est l'adresse physique unique codée sur 48 bits."
          },
          {
            domain: "Format IPv4",
            question: "3. Quelle est la taille d'une adresse IPv4 standard ?",
            options: ["16 bits.", "48 bits.", "128 bits.", "32 bits (4 octets)."],
            correct: 3,
            explanation: "Une adresse IPv4 est codée sur 32 bits, notée sous forme de 4 octets décimaux."
          },
          {
            domain: "Interconnexion",
            question: "4. Quel équipement d'interconnexion permet de relier un réseau local (LAN) à Internet ?",
            options: ["Un concentrateur (Hub).", "Un routeur (Passerelle).", "Un commutateur (Switch).", "Une imprimante réseau."],
            correct: 1,
            explanation: "Le routeur permet d'interconnecter des réseaux différents et d'acheminer les paquets IP."
          },
          {
            domain: "Attribution IP",
            question: "5. Quel protocole attribue automatiquement les adresses IP aux machines d'un réseau ?",
            options: ["DNS.", "HTTP.", "DHCP.", "FTP."],
            correct: 2,
            explanation: "Le serveur DHCP (Dynamic Host Configuration Protocol) délivre automatiquement les baux IP."
          }
        ],
        userAnswers: [null, null, null, null, null],
        submitted: false,
        score: 0
      },
      {
        id: "ex2-qcm-adressage-dns",
        title: "Exercice 2 : Adressage IPv4, Classes, Masques & Résolution DNS",
        domain: "IP & Résolution",
        description: "Testez vos compétences sur la résolution DNS, les plages IP privées et le calcul des adresses de diffusion.",
        questions: [
          {
            domain: "Résolution de Noms",
            question: "6. Quel serveur traduit un nom de domaine (ex. google.com) en adresse IP ?",
            options: ["Le serveur DNS.", "Le serveur DHCP.", "Le serveur Web Apache.", "Le serveur MySQL."],
            correct: 0,
            explanation: "Le DNS (Domain Name System) résout les noms de domaines alphabétiques en adresses IP."
          },
          {
            domain: "Classes d'Adresses",
            question: "7. Laquelle des adresses suivantes est une adresse IPv4 privée de classe C ?",
            options: ["8.8.8.8", "300.1.2.3", "127.0.0.1", "192.168.1.50"],
            correct: 3,
            explanation: "192.168.0.0 à 192.168.255.255 est la plage privée officielle de classe C (/16)."
          },
          {
            domain: "Architecture Client/Serveur",
            question: "8. Dans une architecture Client / Serveur :",
            options: ["Tous les ordinateurs ont exactement les mêmes rôles.", "Le serveur fournit des services et centralise les ressources pour les clients.", "Aucun câble réseau n'est nécessaire.", "Internet est obligatoire."],
            correct: 1,
            explanation: "Le serveur centralise les données et répond aux requêtes des postes clients."
          },
          {
            domain: "Diffusion Broadcast",
            question: "9. Quelle est l'adresse de diffusion (broadcast) pour le réseau 192.168.10.0/24 ?",
            options: ["192.168.10.0", "192.168.10.255", "192.168.10.1", "255.255.255.255"],
            correct: 1,
            explanation: "Avec un masque /24, tous les bits d'hôtes mis à 1 donnent 192.168.10.255."
          },
          {
            domain: "Topologie Étoile",
            question: "10. L'équipement central reliant tous les postes en topologie physique en étoile dans un LAN est :",
            options: ["Le modem 56k.", "Le disque dur.", "Le commutateur (Switch).", "La carte son."],
            correct: 2,
            explanation: "Le Switch est le nœud central de raccordement des postes en topologie en étoile."
          }
        ],
        userAnswers: [null, null, null, null, null],
        submitted: false,
        score: 0
      },
      {
        id: "ex3-qcm-equipements-mac",
        title: "Exercice 3 : Équipements d'Interconnexion, Adressage MAC & Câblage",
        domain: "Matériel & Connecteurs",
        description: "Vérifiez vos connaissances sur les trames Ethernet, la structure des adresses MAC et la connectique RJ45.",
        questions: [
          {
            domain: "Format MAC",
            question: "11. Quelle est la taille d'une adresse MAC ?",
            options: ["32 bits.", "64 bits.", "128 bits.", "48 bits (6 octets)."],
            correct: 3,
            explanation: "L'adresse MAC comporte 48 bits (6 octets) notés en 6 paires hexadécimales."
          },
          {
            domain: "Notation MAC",
            question: "12. Laquelle de ces notations représente une adresse MAC valide ?",
            options: ["00:1B:44:11:3A:B7", "192.168.1.1", "ZZ:FF:12:34:56:78", "www.edunet.tn"],
            correct: 0,
            explanation: "00:1B:44:11:3A:B7 est une adresse hexadécimale valide de 6 octets séparés par deux-points."
          },
          {
            domain: "Diagnostic Réseau",
            question: "13. Quelle commande permet de tester la connectivité réseau entre deux machines ?",
            options: ["dir ou ls", "format", "ping", "mkdir"],
            correct: 2,
            explanation: "La commande 'ping' envoie des requêtes ICMP Echo pour vérifier la joignabilité."
          },
          {
            domain: "Passerelle",
            question: "14. À quoi sert la passerelle par défaut (Default Gateway) ?",
            options: ["À acheminer les paquets vers les réseaux extérieurs au LAN.", "À éteindre le réseau.", "À stocker les mots de passe.", "À attribuer les adresses MAC."],
            correct: 0,
            explanation: "La passerelle (interface du routeur) relaie les paquets vers les réseaux distants et Internet."
          },
          {
            domain: "Connectique",
            question: "15. Quel est le connecteur standard utilisé à l'extrémité des câbles réseau en cuivre ?",
            options: ["HDMI.", "USB Type-C.", "VGA.", "RJ45."],
            correct: 3,
            explanation: "Le connecteur RJ45 est le standard universel des câbles à paires torsadées Ethernet."
          }
        ],
        userAnswers: [null, null, null, null, null],
        submitted: false,
        score: 0
      },
      {
        id: "ex4-qcm-securite-acl-ports",
        title: "Exercice 4 : Sécurité, Filtrage ACL, Ports & Fonctionnement Switch",
        domain: "Sécurité & Ports",
        description: "Testez vos connaissances sur le filtrage par listes de contrôle d'accès (ACL), les ports de service et la table MAC.",
        questions: [
          {
            domain: "Filtrage ACL",
            question: "16. Dans une liste de contrôle d'accès (ACL), la règle DENY signifie :",
            options: ["Autoriser le paquet à passer.", "Bloquer et rejeter le paquet.", "Dupliquer le paquet.", "Chiffrer le paquet."],
            correct: 1,
            explanation: "DENY bloque et détruit les paquets réseau correspondants aux critères de la règle."
          },
          {
            domain: "Ports de Services",
            question: "17. Quel port standard est utilisé par le protocole sécurisé HTTPS pour le web ?",
            options: ["21", "80", "443", "25"],
            correct: 2,
            explanation: "Le port 443 est réservé au trafic web chiffré HTTPS (80 pour HTTP, 21 pour FTP, 25 pour SMTP)."
          },
          {
            domain: "Réseaux Sans Fil",
            question: "18. Un réseau reliant deux téléphones via Bluetooth est classé comme un :",
            options: ["PAN.", "WAN.", "MAN.", "SAN."],
            correct: 0,
            explanation: "Bluetooth est une technologie sans fil de réseau personnel à courte portée (PAN - Personal Area Network)."
          },
          {
            domain: "Boucle Locale",
            question: "19. L'adresse IP 127.0.0.1 est appelée :",
            options: ["Adresse de broadcast.", "Adresse de passerelle.", "Adresse MAC.", "Adresse de boucle locale (Localhost / Loopback)."],
            correct: 3,
            explanation: "127.0.0.1 teste la boucle locale de la pile réseau de la machine hôte."
          },
          {
            domain: "Commutation",
            question: "20. Quel est le rôle du commutateur (Switch) par rapport au concentrateur (Hub) ?",
            options: ["Le switch diffuse les données à tout le monde aveuglément.", "Le switch dirige les trames uniquement vers le port destinataire grâce à sa table MAC.", "Le switch ralentit le réseau.", "Le switch remplace le serveur Web."],
            correct: 1,
            explanation: "Le switch filtre et achemine intelligemment les trames vers le destinataire selon sa table MAC."
          }
        ],
        userAnswers: [null, null, null, null, null],
        submitted: false,
        score: 0
      }
    ]);

    const selectAnswer = (gIdx, qIdx, optIdx) => {
      if (groups.value[gIdx].submitted) return;
      groups.value[gIdx].userAnswers[qIdx] = optIdx;
    };

    const getOptionClass = (gIdx, qIdx, optIdx) => {
      const g = groups.value[gIdx];
      const chosen = g.userAnswers[qIdx];
      const correct = g.questions[qIdx].correct;

      if (!g.submitted) {
        return chosen === optIdx ? 'btn-info text-dark fw-bold shadow-sm' : 'btn-outline-secondary';
      }
      if (optIdx === correct) {
        return 'btn-success text-white fw-bold shadow-sm';
      }
      if (chosen === optIdx && optIdx !== correct) {
        return 'btn-danger text-white fw-bold shadow-sm';
      }
      return 'btn-outline-secondary opacity-50';
    };

    const submitGroup = (gIdx) => {
      const g = groups.value[gIdx];
      let sc = 0;
      g.questions.forEach((q, idx) => {
        if (g.userAnswers[idx] === q.correct) sc++;
      });
      g.score = sc;
      g.submitted = true;
      if (sc >= 4 && typeof confetti !== 'undefined') {
        confetti({ particleCount: 80, spread: 70, origin: { y: 0.65 } });
      }
    };

    const resetGroup = (gIdx) => {
      const g = groups.value[gIdx];
      g.userAnswers = [null, null, null, null, null];
      g.submitted = false;
      g.score = 0;
    };

    const totalQuestions = computed(() => groups.value.reduce((acc, g) => acc + g.questions.length, 0));
    const totalScore = computed(() => groups.value.reduce((acc, g) => acc + (g.submitted ? g.score : 0), 0));
    const allSubmitted = computed(() => groups.value.every(g => g.submitted));
    const globalProgressPercentage = computed(() => totalQuestions.value > 0 ? Math.round((totalScore.value / totalQuestions.value) * 100) : 0);

    const resetAll = () => {
      groups.value.forEach((_, idx) => resetGroup(idx));
    };

    return {
      ipInput,
      cidrInput,
      subnetInfo,
      groups,
      selectAnswer,
      getOptionClass,
      submitGroup,
      resetGroup,
      totalQuestions,
      totalScore,
      allSubmitted,
      globalProgressPercentage,
      resetAll
    };
  }
}).mount('#reseaux-app');
