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

    // 2. QCM Complet 20 Questions (Conforme à 02-réseaux.md)
    const questions = ref([
      {
        question: "1. Un réseau informatique reliant des ordinateurs à l'échelle d'une salle de classe est un :",
        options: [
          { text: "A. WAN.", correct: false },
          { text: "B. LAN.", correct: true },
          { text: "C. MAN.", correct: false },
          { text: "D. PAN.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "Un LAN (Local Area Network) couvre une salle, un bâtiment ou un lycée."
      },
      {
        question: "2. L'adresse physique gravée sur la carte réseau est appelée :",
        options: [
          { text: "A. Adresse IP.", correct: false },
          { text: "B. Adresse URL.", correct: false },
          { text: "C. Adresse MAC.", correct: true },
          { text: "D. Port TCP.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "L'adresse MAC (Media Access Control) est l'adresse physique unique sur 48 bits."
      },
      {
        question: "3. Quelle est la taille d'une adresse IPv4 standard ?",
        options: [
          { text: "A. 16 bits.", correct: false },
          { text: "B. 32 bits (4 octets).", correct: true },
          { text: "C. 48 bits (6 octets).", correct: false },
          { text: "D. 128 bits.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "Une adresse IPv4 est codée sur 32 bits, notée sous forme de 4 octets décimaux."
      },
      {
        question: "4. Quel équipement d'interconnexion permet de relier un réseau local (LAN) à Internet ?",
        options: [
          { text: "A. Un concentrateur (Hub).", correct: false },
          { text: "B. Un commutateur (Switch).", correct: false },
          { text: "C. Un routeur (Passerelle).", correct: true },
          { text: "D. Une imprimante réseau.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "Le routeur permet d'interconnecter des réseaux différents et d'acheminer les paquets IP."
      },
      {
        question: "5. Quel protocole attribue automatiquement les adresses IP aux machines d'un réseau ?",
        options: [
          { text: "A. DNS.", correct: false },
          { text: "B. HTTP.", correct: false },
          { text: "C. DHCP.", correct: true },
          { text: "D. FTP.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "Le serveur DHCP (Dynamic Host Configuration Protocol) délivre automatiquement les baux IP."
      },
      {
        question: "6. Quel serveur traduit un nom de domaine (ex. google.com) en adresse IP ?",
        options: [
          { text: "A. Le serveur DNS.", correct: true },
          { text: "B. Le serveur DHCP.", correct: false },
          { text: "C. Le serveur Web Apache.", correct: false },
          { text: "D. Le serveur MySQL.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "Le DNS (Domain Name System) résout les noms de domaines en adresses IP."
      },
      {
        question: "7. Laquelle des adresses suivantes est une adresse IPv4 privée de classe C ?",
        options: [
          { text: "A. 8.8.8.8", correct: false },
          { text: "B. 192.168.1.50", correct: true },
          { text: "C. 300.1.2.3", correct: false },
          { text: "D. 127.0.0.1", correct: false }
        ],
        selected: null, validated: false,
        explanation: "192.168.0.0 à 192.168.255.255 est la plage privée de classe C."
      },
      {
        question: "8. Dans une architecture Client / Serveur :",
        options: [
          { text: "A. Tous les ordinateurs ont exactement les mêmes rôles.", correct: false },
          { text: "B. Le serveur fournit des services et centralise les ressources pour les clients.", correct: true },
          { text: "C. Aucun câble réseau n'est nécessaire.", correct: false },
          { text: "D. Internet est obligatoire.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "Le serveur centralise les données et répond aux requêtes des postes clients."
      },
      {
        question: "9. Quelle est l'adresse de diffusion (broadcast) pour le réseau 192.168.10.0/24 ?",
        options: [
          { text: "A. 192.168.10.0", correct: false },
          { text: "B. 192.168.10.1", correct: false },
          { text: "C. 192.168.10.255", correct: true },
          { text: "D. 255.255.255.255", correct: false }
        ],
        selected: null, validated: false,
        explanation: "Avec un masque /24, tous les bits d'hôtes mis à 1 donnent 192.168.10.255."
      },
      {
        question: "10. L'équipement central reliant tous les postes en topologie physique en étoile dans un LAN est :",
        options: [
          { text: "A. Le commutateur (Switch).", correct: true },
          { text: "B. Le modem 56k.", correct: false },
          { text: "C. Le disque dur.", correct: false },
          { text: "D. La carte son.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "Le Switch est le nœud central de raccordement des postes en étoile."
      },
      {
        question: "11. Quelle est la taille d'une adresse MAC ?",
        options: [
          { text: "A. 32 bits.", correct: false },
          { text: "B. 48 bits (6 octets).", correct: true },
          { text: "C. 64 bits.", correct: false },
          { text: "D. 128 bits.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "L'adresse MAC comporte 48 bits notés en 6 paires hexadécimales."
      },
      {
        question: "12. Laquelle de ces notations représente une adresse MAC valide ?",
        options: [
          { text: "A. 192.168.1.1", correct: false },
          { text: "B. 00:1B:44:11:3A:B7", correct: true },
          { text: "C. ZZ:FF:12:34:56:78", correct: false },
          { text: "D. www.edunet.tn", correct: false }
        ],
        selected: null, validated: false,
        explanation: "00:1B:44:11:3A:B7 est une adresse hexadécimale valide de 6 octets."
      },
      {
        question: "13. Quelle commande permet de tester la connectivité réseau entre deux machines ?",
        options: [
          { text: "A. dir ou ls", correct: false },
          { text: "B. ping", correct: true },
          { text: "C. format", correct: false },
          { text: "D. mkdir", correct: false }
        ],
        selected: null, validated: false,
        explanation: "La commande 'ping' envoie des requêtes ICMP Echo pour vérifier la joignabilité."
      },
      {
        question: "14. À quoi sert la passerelle par défaut (Default Gateway) ?",
        options: [
          { text: "A. À éteindre le réseau.", correct: false },
          { text: "B. À acheminer les paquets vers les réseaux extérieurs au LAN.", correct: true },
          { text: "C. À stocker les mots de passe.", correct: false },
          { text: "D. À attribuer les adresses MAC.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "La passerelle (interface du routeur) relaie les paquets vers l'extérieur."
      },
      {
        question: "15. Quel est le connecteur standard utilisé à l'extrémité des câbles réseau en cuivre ?",
        options: [
          { text: "A. HDMI.", correct: false },
          { text: "B. USB Type-C.", correct: false },
          { text: "C. RJ45.", correct: true },
          { text: "D. VGA.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "Le connecteur RJ45 est le standard des câbles à paires torsadées Ethernet."
      },
      {
        question: "16. Dans une liste de contrôle d'accès (ACL), la règle DENY signifie :",
        options: [
          { text: "A. Autoriser le paquet à passer.", correct: false },
          { text: "B. Bloquer et rejeter le paquet.", correct: true },
          { text: "C. Dupliquer le paquet.", correct: false },
          { text: "D. Chiffrer le paquet.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "DENY bloque le passage des paquets correspondants."
      },
      {
        question: "17. Quel port standard est utilisé par le protocole sécurisé HTTPS pour le web ?",
        options: [
          { text: "A. 21", correct: false },
          { text: "B. 80", correct: false },
          { text: "C. 443", correct: true },
          { text: "D. 25", correct: false }
        ],
        selected: null, validated: false,
        explanation: "Le port 443 est réservé au trafic web sécurisé HTTPS (80 pour HTTP)."
      },
      {
        question: "18. Un réseau reliant deux téléphones via Bluetooth est classé comme un :",
        options: [
          { text: "A. WAN.", correct: false },
          { text: "B. MAN.", correct: false },
          { text: "C. PAN.", correct: true },
          { text: "D. SAN.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "Bluetooth est une technologie de réseau personnel (PAN)."
      },
      {
        question: "19. L'adresse IP 127.0.0.1 est appelée :",
        options: [
          { text: "A. Adresse de broadcast.", correct: false },
          { text: "B. Adresse de boucle locale (Localhost / Loopback).", correct: true },
          { text: "C. Adresse de passerelle.", correct: false },
          { text: "D. Adresse MAC.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "127.0.0.1 teste la boucle locale de la pile réseau de la machine."
      },
      {
        question: "20. Quel est le rôle du commutateur (Switch) par rapport au concentrateur (Hub) ?",
        options: [
          { text: "A. Le switch diffuse les données à tout le monde aveuglément.", correct: false },
          { text: "B. Le switch dirige les trames uniquement vers le port destinataire grâce à sa table MAC.", correct: true },
          { text: "C. Le switch ralentit le réseau.", correct: false },
          { text: "D. Le switch remplace le serveur Web.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "Le switch filtre et achemine intelligemment les trames vers le destinataire selon sa table MAC."
      }
    ]);

    const selectOption = (qIndex, oIndex) => {
      if (questions.value[qIndex].validated) return;
      questions.value[qIndex].selected = oIndex;
    };

    const validateQuiz = () => {
      let sc = 0;
      questions.value.forEach(q => {
        q.validated = true;
        if (q.selected !== null && q.options[q.selected].correct) {
          sc++;
        }
      });
      if (sc === questions.value.length && typeof confetti !== 'undefined') {
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      }
    };

    const score = computed(() => {
      return questions.value.filter(q => q.validated && q.selected !== null && q.options[q.selected].correct).length;
    });

    const isQuizValidated = computed(() => questions.value.some(q => q.validated));

    return {
      ipInput,
      cidrInput,
      subnetInfo,
      questions,
      selectOption,
      validateQuiz,
      score,
      isQuizValidated
    };
  }
}).mount('#reseaux-app');
