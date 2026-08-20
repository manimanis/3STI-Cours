/**
 * js/iot.js - Logique interactive pour le Chapitre IoT
 * - Simulateur ESP32 6 scénarios (MicroPython & C++ Arduino)
 * - Application Vue.js pour les Exercices & QCM IoT
 */

document.addEventListener('DOMContentLoaded', () => {

  // =========================================================================
  // 1. SIMULATEUR INTERACTIF ESP32 (6 Scénarios)
  // =========================================================================
  const simContainer = document.getElementById('esp32-live-simulator');
  if (simContainer) {
    let currentScenario = 1;
    let currentLang = 'python'; // 'python' ou 'cpp'

    const btnPython = document.getElementById('btn-lang-python');
    const btnCpp = document.getElementById('btn-lang-cpp');
    const scenarioBtns = document.querySelectorAll('#sim-scenario-selector button');
    const controlsContainer = document.getElementById('sim-interactive-controls');
    const serialMonitor = document.getElementById('sim-serial-monitor');
    const codeContent = document.getElementById('sim-code-content');
    const codeLabel = document.getElementById('sim-code-label');
    const copyBtn = document.getElementById('btn-copy-code');
    const statusLed = document.getElementById('sim-status-led');

    // Scénarios avec code source et contrôles interactifs
    const scenarios = {
      1: {
        title: "1. LED & Bouton-Poussoir (GPIO Numérique)",
        renderControls: () => `
          <h6 class="fw-bold mb-3"><i class="bi bi-toggle-on text-primary me-1"></i> Contrôles Physiques</h6>
          <div class="d-flex align-items-center justify-content-between p-2 mb-2 bg-body rounded border">
            <span>Bouton-Poussoir (GPIO 14) :</span>
            <button id="btn-push" class="btn btn-sm btn-outline-secondary fw-bold px-3">Relâché (0)</button>
          </div>
          <div class="d-flex align-items-center justify-content-between p-2 bg-body rounded border">
            <span>État LED Bleue (GPIO 2) :</span>
            <span id="led-indicator" class="badge bg-secondary p-2 rounded-circle" style="width:16px;height:16px;"></span>
          </div>
        `,
        attachEvents: () => {
          const btn = document.getElementById('btn-push');
          const led = document.getElementById('led-indicator');
          let pressed = false;
          btn.addEventListener('click', () => {
            pressed = !pressed;
            if (pressed) {
              btn.className = 'btn btn-sm btn-success fw-bold px-3';
              btn.textContent = 'Appuyé (1)';
              led.className = 'badge bg-primary p-2 rounded-circle shadow';
              logSerial('[GPIO 14] Bouton Pressé -> [GPIO 2] LED ON (3.3V)');
            } else {
              btn.className = 'btn btn-sm btn-outline-secondary fw-bold px-3';
              btn.textContent = 'Relâché (0)';
              led.className = 'badge bg-secondary p-2 rounded-circle';
              logSerial('[GPIO 14] Bouton Relâché -> [GPIO 2] LED OFF (0V)');
            }
          });
        },
        codePython: `from machine import Pin
import time

btn = Pin(14, Pin.IN, Pin.PULL_DOWN)  # Bouton sur GPIO 14
led = Pin(2, Pin.OUT)                 # LED sur GPIO 2

while True:
    if btn.value() == 1:
        led.value(1)   # Allume la LED
        print("Bouton APPUI -> LED ON")
    else:
        led.value(0)   # Éteint la LED
    time.sleep(0.05)`,
        codeCpp: `const int PIN_BTN = 14;
const int PIN_LED = 2;

void setup() {
  Serial.begin(115200);
  pinMode(PIN_BTN, INPUT_PULLDOWN);
  pinMode(PIN_LED, OUTPUT);
}

void loop() {
  int etat = digitalRead(PIN_BTN);
  digitalWrite(PIN_LED, etat);
  if (etat == HIGH) {
    Serial.println("Bouton APPUI -> LED ON");
  }
  delay(50);
}`
      },
      2: {
        title: "2. Capteur DHT11 Température & Humidité",
        renderControls: () => `
          <h6 class="fw-bold mb-3"><i class="bi bi-thermometer-half text-danger me-1"></i> Simulateur Température/Humidité</h6>
          <div class="mb-3">
            <label class="small text-muted d-flex justify-content-between">
              <span>Température (&deg;C) :</span>
              <strong id="val-temp">24 &deg;C</strong>
            </label>
            <input type="range" class="form-range" id="slider-temp" min="0" max="50" value="24">
          </div>
          <div class="mb-2">
            <label class="small text-muted d-flex justify-content-between">
              <span>Humidité (% RH) :</span>
              <strong id="val-hum">55 %</strong>
            </label>
            <input type="range" class="form-range" id="slider-hum" min="20" max="90" value="55">
          </div>
        `,
        attachEvents: () => {
          const sTemp = document.getElementById('slider-temp');
          const sHum = document.getElementById('slider-hum');
          const vTemp = document.getElementById('val-temp');
          const vHum = document.getElementById('val-hum');
          const update = () => {
            vTemp.innerHTML = `${sTemp.value} &deg;C`;
            vHum.textContent = `${sHum.value} %`;
            logSerial(`[DHT11 GPIO 4] Trame One-Wire -> Température: ${sTemp.value}°C | Humidité: ${sHum.value}%`);
          };
          sTemp.addEventListener('input', update);
          sHum.addEventListener('input', update);
        },
        codePython: `from machine import Pin
import dht
import time

sensor = dht.DHT11(Pin(4))

while True:
    try:
        sensor.measure()
        t = sensor.temperature()
        h = sensor.humidity()
        print(f"DHT11 -> Temp: {t}°C | Hum: {h}%")
    except OSError:
        print("Erreur de communication DHT11")
    time.sleep(2)`,
        codeCpp: `#include "DHT.h"
#define DHTPIN 4
#define DHTTYPE DHT11

DHT dht(DHTPIN, DHTTYPE);

void setup() {
  Serial.begin(115200);
  dht.begin();
}

void loop() {
  float h = dht.readHumidity();
  float t = dht.readTemperature();
  if (!isnan(h) && !isnan(t)) {
    Serial.printf("DHT11 -> Temp: %.1f °C | Hum: %.1f %%\n", t, h);
  }
  delay(2000);
}`
      },
      3: {
        title: "3. Photorésistance LDR & Gradateur PWM",
        renderControls: () => `
          <h6 class="fw-bold mb-3"><i class="bi bi-sun-fill text-warning me-1"></i> Luminosité Ambiante (LDR ADC 12-bit)</h6>
          <div class="mb-3">
            <label class="small text-muted d-flex justify-content-between">
              <span>Lumière ambiante :</span>
              <strong id="val-ldr">2048 (1.65V)</strong>
            </label>
            <input type="range" class="form-range" id="slider-ldr" min="0" max="4095" value="2048">
          </div>
          <div class="d-flex align-items-center justify-content-between p-2 bg-body rounded border">
            <span>Rapport Cyclique PWM LED (GPIO 25) :</span>
            <span id="pwm-badge" class="badge bg-warning text-dark fw-bold">50% (Duty: 512)</span>
          </div>
        `,
        attachEvents: () => {
          const s = document.getElementById('slider-ldr');
          const v = document.getElementById('val-ldr');
          const badge = document.getElementById('pwm-badge');
          s.addEventListener('input', () => {
            const raw = parseInt(s.value);
            const volt = ((raw / 4095) * 3.3).toFixed(2);
            v.textContent = `${raw} (${volt}V)`;
            const duty = 1023 - Math.floor(raw / 4);
            const pct = Math.round((duty / 1023) * 100);
            badge.textContent = `${pct}% (Duty: ${duty})`;
            logSerial(`[ADC1_CH6 GPIO 34] LDR: ${raw} (${volt}V) -> PWM GPIO 25 Duty: ${duty} (${pct}%)`);
          });
        },
        codePython: `from machine import Pin, ADC, PWM
import time

ldr = ADC(Pin(34))
ldr.atten(ADC.ATTN_11DB) # 0 - 3.3V
led_pwm = PWM(Pin(25), freq=1000)

while True:
    val = ldr.read() # 0 à 4095
    duty = 1023 - int(val / 4) # Variateur crépusculaire
    led_pwm.duty(max(0, min(1023, duty)))
    print(f"ADC LDR: {val} -> PWM: {duty}")
    time.sleep(0.2)`,
        codeCpp: `const int PIN_LDR = 34;
const int PIN_LED = 25;

void setup() {
  Serial.begin(115200);
  ledcAttach(PIN_LED, 1000, 12); // ESP32 core v3
}

void loop() {
  int adc = analogRead(PIN_LDR); // 0-4095
  int duty = 4095 - adc;        // Inversion pour veilleuse
  ledcWrite(PIN_LED, duty);
  Serial.printf("LDR: %d -> PWM: %d\n", adc, duty);
  delay(200);
}`
      },
      4: {
        title: "4. Télémètre Ultrasons HC-SR04 & Radar",
        renderControls: () => `
          <h6 class="fw-bold mb-3"><i class="bi bi-broadcast text-info me-1"></i> Télémètre HC-SR04 (Distance)</h6>
          <div class="mb-3">
            <label class="small text-muted d-flex justify-content-between">
              <span>Position de l'obstacle :</span>
              <strong id="val-dist">20.0 cm</strong>
            </label>
            <input type="range" class="form-range" id="slider-dist" min="2" max="200" value="20">
          </div>
          <div class="d-flex align-items-center justify-content-between p-2 bg-body rounded border">
            <span>Alerte Buzzer (GPIO 19) :</span>
            <span id="buzzer-state" class="badge bg-danger">BIP RAPIDE (&lt; 30cm)</span>
          </div>
        `,
        attachEvents: () => {
          const s = document.getElementById('slider-dist');
          const v = document.getElementById('val-dist');
          const b = document.getElementById('buzzer-state');
          s.addEventListener('input', () => {
            const d = parseFloat(s.value);
            const duration = Math.round((d * 2) / 0.0343);
            v.textContent = `${d.toFixed(1)} cm (${duration} µs)`;
            if (d < 15) {
              b.className = 'badge bg-danger fw-bold';
              b.textContent = 'DANGER CRITIQUE (Bip continu)';
            } else if (d < 50) {
              b.className = 'badge bg-warning text-dark fw-bold';
              b.textContent = 'ATTENTION (Bip intermittent)';
            } else {
              b.className = 'badge bg-success fw-bold';
              b.textContent = 'VOIE LIBRE (Silencieux)';
            }
            logSerial(`[HC-SR04] Trig (GPIO 5) -> Echo (GPIO 18) Δt: ${duration} µs -> Distance: ${d.toFixed(1)} cm`);
          });
        },
        codePython: `from machine import Pin, time_pulse_us
import time

trig = Pin(5, Pin.OUT)
echo = Pin(18, Pin.IN)

def get_distance():
    trig.value(0)
    time.sleep_us(2)
    trig.value(1)
    time.sleep_us(10)
    trig.value(0)
    t = time_pulse_us(echo, 1, 30000)
    return (t * 0.0343) / 2 if t > 0 else -1

while True:
    d = get_distance()
    print(f"Distance: {d:.1f} cm")
    time.sleep(0.5)`,
        codeCpp: `const int TRIG = 5;
const int ECHO = 18;

void setup() {
  Serial.begin(115200);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
}

void loop() {
  digitalWrite(TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  
  long t = pulseIn(ECHO, HIGH, 30000);
  float d = (t * 0.0343) / 2;
  Serial.printf("Distance: %.1f cm\n", d);
  delay(500);
}`
      },
      5: {
        title: "5. Servomoteur SG90 (Contrôle Angulaire 0-180°)",
        renderControls: () => `
          <h6 class="fw-bold mb-3"><i class="bi bi-gear-wide-connected text-success me-1"></i> Servomoteur SG90 (PWM 50Hz)</h6>
          <div class="mb-3">
            <label class="small text-muted d-flex justify-content-between">
              <span>Angle du bras :</span>
              <strong id="val-angle">90&deg; (Neutre)</strong>
            </label>
            <input type="range" class="form-range" id="slider-angle" min="0" max="180" value="90">
          </div>
          <div class="d-flex align-items-center justify-content-between p-2 bg-body rounded border">
            <span>Largeur d'impulsion :</span>
            <span id="pulse-width" class="badge bg-primary">1.50 ms (Duty ~77)</span>
          </div>
        `,
        attachEvents: () => {
          const s = document.getElementById('slider-angle');
          const v = document.getElementById('val-angle');
          const p = document.getElementById('pulse-width');
          s.addEventListener('input', () => {
            const a = parseInt(s.value);
            const pulse = (0.5 + (a / 180) * 2.0).toFixed(2);
            v.innerHTML = `${a}&deg;`;
            p.textContent = `${pulse} ms (Fréq: 50Hz)`;
            logSerial(`[PWM GPIO 13] Servo SG90 -> Angle: ${a}° | Impulsion: ${pulse} ms`);
          });
        },
        codePython: `from machine import Pin, PWM
import time

servo = PWM(Pin(13), freq=50) # Période 20ms

def set_angle(angle):
    # 0° -> ~26 duty | 180° -> ~128 duty
    duty = int(26 + (angle / 180) * 102)
    servo.duty(duty)

for pos in [0, 45, 90, 135, 180, 90, 0]:
    set_angle(pos)
    print(f"Servo positionné à {pos}°")
    time.sleep(1)`,
        codeCpp: `#include <ESP32Servo.h>

Servo myServo;
const int PIN_SERVO = 13;

void setup() {
  Serial.begin(115200);
  myServo.attach(PIN_SERVO, 500, 2400);
}

void loop() {
  for (int pos = 0; pos <= 180; pos += 45) {
    myServo.write(pos);
    Serial.printf("Servo position: %d deg\n", pos);
    delay(1000);
  }
}`
      },
      6: {
        title: "6. Serveur Web HTTP Embarqué & Dashboard",
        renderControls: () => `
          <h6 class="fw-bold mb-3"><i class="bi bi-globe text-primary me-1"></i> Dashboard Web Client (http://192.168.1.50)</h6>
          <div class="p-3 bg-dark text-white rounded mb-2 text-center">
            <div class="small text-info mb-1">STATION MÉTÉO ESP32 (PORT 80)</div>
            <div class="h5 mb-1 text-warning">23.5 &deg;C &bull; 62 % RH</div>
            <div class="badge bg-success mb-2">Wi-Fi Connecté (STA)</div>
            <div class="d-flex justify-content-center gap-2 mt-2">
              <button id="btn-web-on" class="btn btn-sm btn-success fw-bold">POST /led/on</button>
              <button id="btn-web-off" class="btn btn-sm btn-danger fw-bold">POST /led/off</button>
            </div>
          </div>
        `,
        attachEvents: () => {
          document.getElementById('btn-web-on').addEventListener('click', () => {
            logSerial('[HTTP SERVER] GET /led/on HTTP/1.1 200 OK -> [GPIO 2] LED ALLUMÉE');
          });
          document.getElementById('btn-web-off').addEventListener('click', () => {
            logSerial('[HTTP SERVER] GET /led/off HTTP/1.1 200 OK -> [GPIO 2] LED ÉTEINTE');
          });
        },
        codePython: `import socket
from machine import Pin

led = Pin(2, Pin.OUT)
s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
s.bind(('', 80)) # Écoute sur le port 80
s.listen(5)

while True:
    conn, addr = s.accept()
    request = conn.recv(1024).decode('utf-8')
    if '/led/on' in request:
        led.value(1)
    elif '/led/off' in request:
        led.value(0)
    
    html = """HTTP/1.1 200 OK\\nContent-Type: text/html\\n\\n
    &lt;h1&gt;ESP32 Web Server&lt;/h1&gt;
    &lt;a href="/led/on"&gt;&lt;button&gt;Allumer&lt;/button&gt;&lt;/a&gt;
    &lt;a href="/led/off"&gt;&lt;button&gt;Eteindre&lt;/button&gt;&lt;/a&gt;"""
    conn.send(html)
    conn.close()`,
        codeCpp: `#include <WiFi.h>
#include <WebServer.h>

WebServer server(80);
const int PIN_LED = 2;

void handleRoot() {
  String html = "<h1>ESP32 Web Server</h1>";
  html += "<a href='/on'><button>ON</button></a> ";
  html += "<a href='/off'><button>OFF</button></a>";
  server.send(200, "text/html", html);
}

void setup() {
  pinMode(PIN_LED, OUTPUT);
  WiFi.begin("SSID_LYCEE", "PASSWORD");
  while (WiFi.status() != WL_CONNECTED) delay(500);
  
  server.on("/", handleRoot);
  server.on("/on", []() { digitalWrite(PIN_LED, HIGH); server.send(200, "text/plain", "LED ON"); });
  server.on("/off", []() { digitalWrite(PIN_LED, LOW); server.send(200, "text/plain", "LED OFF"); });
  server.begin();
}

void loop() {
  server.handleClient();
}`
      }
    };

    function logSerial(msg) {
      const line = document.createElement('div');
      const time = new Date().toLocaleTimeString();
      line.innerHTML = `<span class="text-secondary">[${time}]</span> ${msg}`;
      serialMonitor.appendChild(line);
      serialMonitor.scrollTop = serialMonitor.scrollHeight;
    }

    function renderScenario(id) {
      currentScenario = id;
      const sc = scenarios[id];
      controlsContainer.innerHTML = sc.renderControls();
      sc.attachEvents();

      // Mettre à jour le code affiché
      if (currentLang === 'python') {
        codeContent.textContent = sc.codePython;
        codeContent.className = 'language-python';
        codeLabel.textContent = `${sc.title} — Code MicroPython :`;
      } else {
        codeContent.textContent = sc.codeCpp;
        codeContent.className = 'language-cpp';
        codeLabel.textContent = `${sc.title} — Code Arduino C++ :`;
      }
      if (window.hljs) {
        hljs.highlightElement(codeContent);
      }
      statusLed.className = 'badge bg-success p-2 rounded-circle animate-pulse';
    }

    // Gestion de la sélection des scénarios
    scenarioBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        scenarioBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderScenario(parseInt(btn.getAttribute('data-scenario')));
      });
    });

    // Commutation MicroPython / C++
    btnPython.addEventListener('click', () => {
      btnPython.classList.add('active');
      btnCpp.classList.remove('active');
      currentLang = 'python';
      renderScenario(currentScenario);
    });

    btnCpp.addEventListener('click', () => {
      btnCpp.classList.add('active');
      btnPython.classList.remove('active');
      currentLang = 'cpp';
      renderScenario(currentScenario);
    });

    // Bouton copier le code
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(codeContent.textContent).then(() => {
        copyBtn.innerHTML = '<i class="bi bi-check2"></i> Copié !';
        setTimeout(() => copyBtn.innerHTML = '<i class="bi bi-clipboard"></i> Copier', 2000);
      });
    });

    // Initialisation
    renderScenario(1);
  }

  // =========================================================================
  // 2. INITIALISATION DU MOTEUR QCM IOT (4 EXERCICES DISTINCTS DE 5 QUESTIONS)
  // =========================================================================
  if (window.initQCMEngine) {
    window.initQCMEngine('iot-app', {
      groups: [
        {
          id: "ex1-qcm-fondamentaux-iot",
          title: "Exercice 1 : Concepts Fondamentaux & Architecture IoT",
          domain: "Définitions & MCU",
          description: "Évaluez votre maîtrise des 4 piliers de l'IoT, du rôle du microcontrôleur et des caractéristiques de l'ESP32.",
          questions: [
            {
              domain: "Définition IoT",
              question: "1. Que signifie l'acronyme IoT ?",
              options: ["Internet of Transmission", "Internal Operating Technology", "Internet of Things", "Interface of Telecommunication"],
              correct: 2,
              explanation: "IoT signifie 'Internet of Things' (Internet des Objets)."
            },
            {
              domain: "Architecture Matérielle",
              question: "2. Quel composant électronique assure le rôle de 'cerveau' dans un objet connecté ?",
              options: ["Le capteur", "L'actionneur", "Le connecteur RJ45", "Le microcontrôleur"],
              correct: 3,
              explanation: "Le microcontrôleur (MCU SoC) exécute le programme et coordonne l'acquisition et l'action."
            },
            {
              domain: "Microcontrôleur ESP32",
              question: "3. Quelle est la particularité principale de la carte microcontrôleur ESP32 ?",
              options: ["Elle intègre nativement des modules de communication Wi-Fi et Bluetooth.", "Elle fonctionne sans alimentation électrique.", "Elle remplace un disque dur d'ordinateur de bureau.", "Elle ne peut exécuter que du code binaire sans langage de haut niveau."],
              correct: 0,
              explanation: "L'ESP32 intègre nativement les couches radio Wi-Fi 802.11 b/g/n et Bluetooth BLE."
            },
            {
              domain: "Capteurs (Entrées)",
              question: "4. Lequel des composants suivants est un capteur (entrée) ?",
              options: ["Un servomoteur", "Une photorésistance (LDR)", "Un buzzer", "Une LED"],
              correct: 1,
              explanation: "La photorésistance (LDR) capte le flux lumineux et génère une variation de résistance mesurable."
            },
            {
              domain: "Actionneurs (Sorties)",
              question: "5. Lequel des composants suivants est un actionneur (sortie) ?",
              options: ["Le DHT11", "Le capteur d'obstacle infrarouge", "Le moteur pas à pas", "Le capteur à ultrasons HC-SR04"],
              correct: 2,
              explanation: "Le moteur pas à pas transforme les impulsions électriques en rotation mécanique (actionneur)."
            }
          ]
        },
        {
          id: "ex2-qcm-capteurs-adc",
          title: "Exercice 2 : Capteurs, Signaux Analogiques & Numérisation ADC",
          domain: "Capteurs & Signaux",
          description: "Testez vos connaissances sur les capteurs (LDR, Ultrasons HC-SR04, DHT22) et la conversion ADC 12 bits.",
          questions: [
            {
              domain: "Signaux Analogiques",
              question: "6. Quel type de signal délivre une photorésistance (LDR) branchée en pont diviseur de tension ?",
              options: ["Un paquet HTTP.", "Une fréquence audio.", "Une trame Ethernet.", "Un signal analogique (tension continue variable)."],
              correct: 3,
              explanation: "Le pont diviseur génère une tension analogique continue comprise entre 0V et 3.3V."
            },
            {
              domain: "Convertisseur ADC",
              question: "7. À quoi sert le convertisseur ADC (Analog-to-Digital Converter) de l'ESP32 ?",
              options: ["À convertir une tension analogique en une valeur numérique entière.", "À alimenter le moteur en 220 V.", "À éteindre la carte en cas de surchauffe.", "À crypter les données Wi-Fi."],
              correct: 0,
              explanation: "L'ADC 12 bits numérise la tension d'entrée continue en un entier de 0 à 4095."
            },
            {
              domain: "Modulation PWM",
              question: "8. La modulation de largeur d'impulsion (PWM) est principalement utilisée pour :",
              options: ["Mesurer la température ambiante.", "Faire varier l'intensité lumineuse d'une LED ou l'angle d'un servomoteur.", "Formater une carte mémoire.", "Augmenter la portée du Wi-Fi."],
              correct: 1,
              explanation: "La PWM simule une tension variable en ajustant le rapport cyclique (duty cycle)."
            },
            {
              domain: "Capteur Ultrasons",
              question: "9. Sur le capteur ultrason HC-SR04, à quoi sert la broche Trig ?",
              options: ["À recevoir l'écho réfléchi par l'obstacle.", "À alimenter le capteur en 12 V.", "À émettre une impulsion sonore ultrasonique.", "À réinitialiser l'ESP32."],
              correct: 2,
              explanation: "Une impulsion de 10 µs sur Trig déclenche l'émission du train d'ondes ultrasoniques à 40 kHz."
            },
            {
              domain: "Capteur DHT22",
              question: "10. Quelle grandeur mesure le capteur DHT22 ?",
              options: ["La pression atmosphérique et le niveau sonore.", "La distance d'un obstacle.", "La vitesse du vent.", "La température et l'humidité relative."],
              correct: 3,
              explanation: "Le DHT22 mesure la température (°C) et le taux d'humidité relative (%) de l'air ambiant."
            }
          ]
        },
        {
          id: "ex3-qcm-actionneurs-micropython",
          title: "Exercice 3 : Actionneurs, Servomoteurs & Programmation MicroPython",
          domain: "Actionneurs & Python",
          description: "Vérifiez vos compétences sur le pilotage des moteurs (SG90, 28BYJ-48) et le code MicroPython.",
          questions: [
            {
              domain: "Servomoteur",
              question: "11. Quel servomoteur miniature standard permet un positionnement précis de 0° à 180° ?",
              options: ["SG90", "ESP32", "DHT11", "ULN2003"],
              correct: 0,
              explanation: "Le micro-servomoteur TowerPro SG90 pivote précisément de 0° à 180° grâce à des impulsions PWM à 50 Hz."
            },
            {
              domain: "Pilote Moteur",
              question: "12. Quel composant additionnel est généralement utilisé pour piloter un moteur pas à pas avec l'ESP32 ?",
              options: ["Une résistance de 220 ohms.", "Un circuit de puissance / pilote (ex. ULN2003).", "Un condensateur de filtrage seul.", "Un câble HDMI."],
              correct: 1,
              explanation: "Le driver ULN2003 amplifie le courant pour alimenter les bobines du moteur 28BYJ-48 sans griller l'ESP32."
            },
            {
              domain: "MicroPython",
              question: "13. Sous MicroPython, quel fichier s'exécute automatiquement en boucle après le démarrage ?",
              options: ["index.html", "config.sys", "main.py", "setup.exe"],
              correct: 2,
              explanation: "Après l'exécution de `boot.py`, MicroPython lance automatiquement `main.py` en continu."
            },
            {
              domain: "Syntaxe MicroPython",
              question: "14. En MicroPython, quelle instruction configure la broche 2 en sortie numérique pour une LED ?",
              options: ["Pin(2, Pin.IN)", "ADC(Pin(2))", "PWM(Pin(2))", "Pin(2, Pin.OUT)"],
              correct: 3,
              explanation: "`Pin(2, Pin.OUT)` déclare la broche GPIO 2 en sortie tout-ou-rien (0V / 3.3V)."
            },
            {
              domain: "Modes Wi-Fi",
              question: "15. Lorsque l'ESP32 fonctionne en mode 'Station' (STA), il :",
              options: ["Se connecte à un réseau Wi-Fi existant comme un client.", "Génère son propre réseau Wi-Fi comme une box.", "Désactive toutes ses interfaces de communication.", "Ne peut plus exécuter de code Python."],
              correct: 0,
              explanation: "En mode STA (Station), l'ESP32 rejoint le réseau local du routeur et obtient une adresse IP locale."
            }
          ]
        },
        {
          id: "ex4-qcm-reseau-physique",
          title: "Exercice 4 : Réseaux Sans Fil, Physique du Son & Tensions Logiques",
          domain: "Physique, PAN & Wi-Fi",
          description: "Testez vos acquis sur la vitesse du son, les réseaux sans fil (Bluetooth/Wi-Fi) et le module réseau MicroPython.",
          questions: [
            {
              domain: "Physique du Son",
              question: "16. Dans le calcul de distance par ultrasons, la vitesse du son dans l'air considérée est d'environ :",
              options: ["300 000 km/s", "340 m/s (0,034 cm/µs)", "1500 m/s", "10 m/s"],
              correct: 1,
              explanation: "La vitesse du son dans l'air à 20°C est d'environ 340 m/s, soit 0.034 cm par microseconde."
            },
            {
              domain: "Calcul de Distance",
              question: "17. Pourquoi divise-t-on le temps mesuré par 2 lors du calcul de distance avec le capteur HC-SR04 ?",
              options: ["Car le capteur possède 2 transducteurs.", "Pour convertir les secondes en minutes.", "Car l'onde sonore effectue un trajet aller-retour.", "C'est une constante mathématique arbitraire."],
              correct: 2,
              explanation: "L'onde parcourt la distance capteur-obstacle à l'aller ET au retour (trajet double)."
            },
            {
              domain: "Réseaux Sans Fil",
              question: "18. Lequel de ces réseaux sans fil correspond à un réseau personnel (PAN) pour objets connectés ?",
              options: ["WAN", "Ethernet filaire", "MAN", "Bluetooth"],
              correct: 3,
              explanation: "Le Bluetooth (BLE) est un protocole de réseau personnel sans fil (PAN) à courte portée."
            },
            {
              domain: "Tension Logique",
              question: "19. Quelle est la tension nominale de fonctionnement des broches logiques de l'ESP32 ?",
              options: ["3,3 V", "1,5 V", "12 V", "220 V"],
              correct: 0,
              explanation: "L'ESP32 fonctionne sous une logique 3.3V (niveau haut = 3.3V, niveau bas = 0V)."
            },
            {
              domain: "Module Réseau",
              question: "20. Quel module MicroPython permet de gérer les connexions Wi-Fi sur l'ESP32 ?",
              options: ["math", "network", "time", "machine"],
              correct: 1,
              explanation: "Le module `network` (avec `network.WLAN(network.STA_IF)`) gère la pile Wi-Fi de l'ESP32."
            }
          ]
        }
      ],
      associations: [
        {
          id: "assoc-iot-composants",
          title: "Association A : Composants et Rôles Physiques",
          badge: "Composants IoT",
          icon: "bi bi-cpu-fill text-success",
          description: "Reliez chaque composant IoT à sa fonction exacte :",
          leftHeader: "Colonne A (Composant)",
          rightHeader: "Colonne B (Rôle / Grandeur)",
          items: [
            { id: "1", text: "1. Photorésistance (LDR)", correctKey: "c", explanation: "La photorésistance voit sa résistance diminuer lorsque l'éclairage ambiant augmente." },
            { id: "2", text: "2. HC-SR04 (Ultrason)", correctKey: "d", explanation: "Le module ultrason émet des impulsions sonores inaudibles pour calculer la distance d'un obstacle." },
            { id: "3", text: "3. Servomoteur (SG90)", correctKey: "b", explanation: "Le servomoteur positionne son axe mécanique selon un angle précis de 0° à 180° par modulation PWM." },
            { id: "4", text: "4. DHT11 / DHT22", correctKey: "e", explanation: "Le capteur numérique DHT mesure simultanément la température et l'humidité de l'air." },
            { id: "5", text: "5. Buzzer Piézoélectrique", correctKey: "a", explanation: "Le buzzer génère une onde sonore d'alarme sous l'effet d'une oscillation électrique." }
          ],
          targets: [
            { key: "a", text: "Génère un son d'alarme sous l'effet d'une oscillation électrique." },
            { key: "b", text: "Positionne un axe mécanique selon un angle précis de 0° à 180°." },
            { key: "c", text: "Mesure l'intensité de l'éclairage ambiant." },
            { key: "d", text: "Évalue l'éloignement d'un obstacle via des ondes sonores inaudibles." },
            { key: "e", text: "Mesure simultanément la température et l'humidité de l'air." }
          ]
        },
        {
          id: "assoc-iot-micropython",
          title: "Association B : Modules et Fonctions MicroPython",
          badge: "MicroPython",
          icon: "bi bi-code-square text-primary",
          description: "Reliez chaque module ou classe MicroPython à sa description :",
          leftHeader: "Colonne A (Module / Classe)",
          rightHeader: "Colonne B (Description de la fonctionnalité)",
          items: [
            { id: "1", text: "1. machine.Pin", correctKey: "c", explanation: "Configure et lit/écrit l'état binaire (0 ou 1 / 3.3V) d'une broche GPIO." },
            { id: "2", text: "2. machine.ADC", correctKey: "d", explanation: "Convertit une tension analogique d'un capteur en valeur numérique (0-4095)." },
            { id: "3", text: "3. machine.PWM", correctKey: "a", explanation: "Génère un signal carré avec rapport cyclique ajustable (luminosité LED, servomoteur)." },
            { id: "4", text: "4. time.sleep", correctKey: "b", explanation: "Gère la pause temporelle dans l'exécution du code en secondes." },
            { id: "5", text: "5. network.WLAN", correctKey: "e", explanation: "Configure et connecte l'ESP32 au réseau Wi-Fi local." }
          ],
          targets: [
            { key: "a", text: "Génère un signal carré avec rapport cyclique ajustable (luminosité, servo)." },
            { key: "b", text: "Gère la pause temporelle en millisecondes ou secondes." },
            { key: "c", text: "Configure et lit/écrit l'état binaire d'une broche GPIO." },
            { key: "d", text: "Convertit une tension analogique d'un capteur en valeur numérique (0-4095)." },
            { key: "e", text: "Configure et connecte l'ESP32 au réseau Wi-Fi local." }
          ]
        }
      ]
    });
  }

});

