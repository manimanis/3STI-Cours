/**
 * Module Spécifique : Systèmes d'exploitation & IoT (01-se.html)
 * Gestion du visualiseur de code ESP32 et du QCM 20 Questions
 */

const { createApp, ref, computed, nextTick, watch, onMounted } = Vue;

createApp({
  setup() {
    // 1. Visualiseur IoT ESP32
    const selectedScenario = ref('blink');
    const selectedLang = ref('micropython');

    const scenarios = {
      blink: {
        title: "Allumage & Clignotement d'une LED",
        pinout: "LED connectée à la broche GPIO 2 (avec résistance 220Ω) et GND.",
        micropython: `# Clignotement LED en MicroPython (ESP32)
from machine import Pin
import time

led = Pin(2, Pin.OUT)

print("Démarrage du clignotement...")
while True:
    led.value(1)       # Allumer la LED
    time.sleep(1)      # Attendre 1 seconde
    led.value(0)       # Éteindre la LED
    time.sleep(1)      # Attendre 1 seconde`,
        arduino: `// Clignotement LED en C++ Arduino (ESP32)
const int ledPin = 2;

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  digitalWrite(ledPin, HIGH);
  delay(1000);
  digitalWrite(ledPin, LOW);
  delay(1000);
}`
      },
      dht11: {
        title: "Lecture Capteur DHT11",
        pinout: "DATA du DHT sur GPIO 4, VCC à 3.3V, GND à GND.",
        micropython: `# Lecture DHT11 en MicroPython
from machine import Pin
import dht
import time

capteur = dht.DHT11(Pin(4))

while True:
    try:
        capteur.measure()
        print(f"Température: {capteur.temperature()}°C | Humidité: {capteur.humidity()}%")
    except OSError:
        print("Erreur de lecture DHT.")
    time.sleep(2)`,
        arduino: `// Lecture DHT11 en C++ Arduino
#include <DHT.h>
#define DHTPIN 4
#define DHTTYPE DHT11
DHT dht(DHTPIN, DHTTYPE);

void setup() {
  Serial.begin(115200);
  dht.begin();
}

void loop() {
  float hum = dht.readHumidity();
  float temp = dht.readTemperature();
  Serial.print("Temp: "); Serial.print(temp);
  Serial.print(" °C | Hum: "); Serial.print(hum); Serial.println(" %");
  delay(2000);
}`
      }
    };

    const currentCode = computed(() => {
      return scenarios[selectedScenario.value] ? scenarios[selectedScenario.value][selectedLang.value] : '';
    });

    const highlightCode = () => {
      nextTick(() => {
        if (typeof hljs !== 'undefined') {
          document.querySelectorAll('.iot-code-block code').forEach(el => {
            el.removeAttribute('data-highlighted');
            el.className = selectedLang.value === 'micropython' ? 'language-python' : 'language-cpp';
            hljs.highlightElement(el);
          });
        }
      });
    };

    watch([selectedScenario, selectedLang], highlightCode);
    onMounted(highlightCode);

    const selectScenario = (id) => { selectedScenario.value = id; };
    const selectLang = (lang) => { selectedLang.value = lang; };

    // 2. QCM Complet 20 Questions (Conforme à 01-se.md)
    const questions = ref([
      {
        question: "1. Quel est le rôle principal d'un système d'exploitation ?",
        options: [
          { text: "A. Compiler des programmes Python.", correct: false },
          { text: "B. Servir d'intermédiaire entre le matériel, les logiciels et l'utilisateur.", correct: true },
          { text: "C. Remplacer la mémoire vive de l'ordinateur.", correct: false },
          { text: "D. Fabriquer les composants électroniques.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "Le SE administre le matériel et offre les services nécessaires aux applications et aux utilisateurs."
      },
      {
        question: "2. Le composant central du SE chargé en permanence en mémoire vive s'appelle :",
        options: [
          { text: "A. Le Shell.", correct: false },
          { text: "B. Le BIOS.", correct: false },
          { text: "C. Le Noyau (Kernel).", correct: true },
          { text: "D. Le Pilote.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "Le Kernel gère les ressources critiques (processeur, mémoire, interruptions)."
      },
      {
        question: "3. Lequel des systèmes suivants est un système d'exploitation pour appareils mobiles ?",
        options: [
          { text: "A. Ubuntu Desktop.", correct: false },
          { text: "B. iOS.", correct: true },
          { text: "C. Windows Server.", correct: false },
          { text: "D. macOS.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "iOS est le système d'exploitation mobile d'Apple."
      },
      {
        question: "4. Lequel des systèmes suivants est un système d'exploitation embarqué (Embedded OS) ?",
        options: [
          { text: "A. QNX.", correct: true },
          { text: "B. Windows 11.", correct: false },
          { text: "C. Fedora Linux.", correct: false },
          { text: "D. MS-DOS.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "QNX est un système temps réel embarqué utilisé notamment dans l'automobile et l'industrie."
      },
      {
        question: "5. Parmi les systèmes d'exploitation suivants, lequel est Open Source (Libre) ?",
        options: [
          { text: "A. Microsoft Windows.", correct: false },
          { text: "B. Apple macOS.", correct: false },
          { text: "C. GNU/Linux.", correct: true },
          { text: "D. Apple iOS.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "GNU/Linux est distribué sous licence libre (GPL)."
      },
      {
        question: "6. Quel programme permet au système d'exploitation de communiquer avec une imprimante spécifique ?",
        options: [
          { text: "A. Le compilateur.", correct: false },
          { text: "B. Le pilote de périphérique (Driver).", correct: true },
          { text: "C. L'antivirus.", correct: false },
          { text: "D. Le bootloader.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "Le pilote (driver) traduit les requêtes génériques en ordres matériels."
      },
      {
        question: "7. Le micrologiciel initialisant les composants matériels au démarrage du PC est :",
        options: [
          { text: "A. Le BIOS / UEFI.", correct: true },
          { text: "B. Le Noyau Linux.", correct: false },
          { text: "C. Le Pare-feu.", correct: false },
          { text: "D. L'Explorateur de fichiers.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "Le BIOS/UEFI exécute le POST et charge le bootloader."
      },
      {
        question: "8. La mémoire virtuelle (Swap) est utilisée lorsque :",
        options: [
          { text: "A. Le disque dur est éteint.", correct: false },
          { text: "B. La mémoire vive (RAM) est saturée.", correct: true },
          { text: "C. Le processeur n'a plus de courant.", correct: false },
          { text: "D. L'écran est déconnecté.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "Le swap supplée la mémoire vive en copiant temporairement des pages sur le disque."
      },
      {
        question: "9. Quel type d'interface utilisateur repose uniquement sur la saisie de texte et de commandes ?",
        options: [
          { text: "A. GUI (Graphical User Interface).", correct: false },
          { text: "B. CLI (Command Line Interface).", correct: true },
          { text: "C. HDMI.", correct: false },
          { text: "D. USB.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "La CLI (terminal / invite) ne fonctionne qu'avec du texte."
      },
      {
        question: "10. Lequel des logiciels suivants est un hyperviseur permettant d'exécuter des machines virtuelles ?",
        options: [
          { text: "A. VMware Workstation.", correct: true },
          { text: "B. Microsoft Word.", correct: false },
          { text: "C. VLC Media Player.", correct: false },
          { text: "D. Google Chrome.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "VMware et VirtualBox sont des hyperviseurs de type 2."
      },
      {
        question: "11. Dans une machine virtuelle, comment appelle-t-on le système d'exploitation installé dans la VM ?",
        options: [
          { text: "A. Système hôte (Host OS).", correct: false },
          { text: "B. Système invité (Guest OS).", correct: true },
          { text: "C. Système maître (Master OS).", correct: false },
          { text: "D. Système BIOS.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "Le système invité s'exécute dans la machine virtuelle."
      },
      {
        question: "12. Quel est le rôle d'un pare-feu (Firewall) ?",
        options: [
          { text: "A. Nettoyer la poussière dans l'ordinateur.", correct: false },
          { text: "B. Filtrer et contrôler le trafic réseau entrant et sortant.", correct: true },
          { text: "C. Accélérer la vitesse du processeur.", correct: false },
          { text: "D. Supprimer les fichiers en double.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "Le pare-feu bloque les connexions non autorisées selon des règles."
      },
      {
        question: "13. Un malware qui bloque l'accès aux fichiers et demande de l'argent s'appelle :",
        options: [
          { text: "A. Un Spyware.", correct: false },
          { text: "B. Un Ransomware (Rançongiciel).", correct: true },
          { text: "C. Un Ver.", correct: false },
          { text: "D. Un Adware.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "Le rançongiciel chiffre les données et demande une rançon."
      },
      {
        question: "14. Quelle méthode de détection antivirus repose sur la recherche de comportements anormaux ?",
        options: [
          { text: "A. L'analyse par signature.", correct: false },
          { text: "B. L'analyse heuristique.", correct: true },
          { text: "C. La défragmentation.", correct: false },
          { text: "D. Le formatage.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "L'analyse heuristique détecte les menaces inconnues par leur comportement suspect."
      },
      {
        question: "15. Un système d'exploitation capable de faire tourner plusieurs programmes en même temps est dit :",
        options: [
          { text: "A. Monotâche.", correct: false },
          { text: "B. Multitâche.", correct: true },
          { text: "C. Monoutilisateur.", correct: false },
          { text: "D. Séquentiel.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "Le multitâche partage le temps processeur entre plusieurs processus."
      },
      {
        question: "16. Sous Linux, quel utilisateur possède tous les privilèges d'administration ?",
        options: [
          { text: "A. Guest.", correct: false },
          { text: "B. Root.", correct: true },
          { text: "C. Admin.", correct: false },
          { text: "D. Default.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "L'utilisateur 'root' est le super-administrateur sous Linux."
      },
      {
        question: "17. À quoi sert un 'Instantané' (Snapshot) dans un logiciel de virtualisation ?",
        options: [
          { text: "A. Prendre une photo de l'utilisateur avec la webcam.", correct: false },
          { text: "B. Sauvegarder l'état exact de la machine virtuelle à un instant donné.", correct: true },
          { text: "C. Éteindre définitivement la machine virtuelle.", correct: false },
          { text: "D. Augmenter la vitesse d'Internet.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "Le snapshot permet de restaurer l'état antérieur en cas de problème."
      },
      {
        question: "18. Quel chargeur d'amorçage (Bootloader) est couramment utilisé dans les distributions Linux ?",
        options: [
          { text: "A. GRUB.", correct: true },
          { text: "B. NTFS.", correct: false },
          { text: "C. FAT32.", correct: false },
          { text: "D. Apache.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "GRUB (Grand Unified Bootloader) est le bootloader standard Linux."
      },
      {
        question: "19. Lequel des systèmes de fichiers suivants est le système standard utilisé par Windows moderne ?",
        options: [
          { text: "A. ext4.", correct: false },
          { text: "B. NTFS.", correct: true },
          { text: "C. HFS+.", correct: false },
          { text: "D. APFS.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "NTFS est le système de fichiers par défaut de Windows."
      },
      {
        question: "20. Pourquoi est-il crucial d'appliquer régulièrement les mises à jour du système d'exploitation ?",
        options: [
          { text: "A. Pour corriger les failles de sécurité et améliorer la stabilité.", correct: true },
          { text: "B. Pour changer obligatoirement le fond d'écran.", correct: false },
          { text: "C. Pour effacer les disques durs.", correct: false },
          { text: "D. Pour désinstaller les périphériques.", correct: false }
        ],
        selected: null, validated: false,
        explanation: "Les mises à jour corrigent les vulnérabilités exploitables par les pirates."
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
      selectedScenario,
      selectedLang,
      scenarios,
      currentCode,
      selectScenario,
      selectLang,
      questions,
      selectOption,
      validateQuiz,
      score,
      isQuizValidated
    };
  }
}).mount('#se-iot-app');
