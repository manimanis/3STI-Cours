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
  // 2. APPLICATION VUE.JS POUR LE QCM IOT (01-iot-exercices.html)
  // =========================================================================
  const iotAppContainer = document.getElementById('iot-app');
  if (iotAppContainer && window.Vue) {
    const { createApp } = window.Vue;

    createApp({
      data() {
        return {
          submitted: false,
          score: 0,
          userAnswers: new Array(10).fill(null),
          questions: [
            {
              domain: "Architecture SoC",
              question: "Quelle est la caractéristique principale qui distingue un microcontrôleur (MCU SoC ESP32) d'un microprocesseur classique (CPU de PC) ?",
              options: [
                "Le MCU n'a pas besoin d'alimentation électrique pour fonctionner.",
                "Le MCU intègre sur une seule puce le CPU, la RAM, la mémoire Flash et les contrôleurs d'E/S (GPIO, ADC, Wi-Fi).",
                "Le MCU ne peut exécuter que du code interprété en Python sans jamais compiler.",
                "Le MCU possède toujours une fréquence de calcul supérieure à 4.0 GHz."
              ],
              correct: 1,
              explanation: "Un SoC (System on Chip) regroupe processeur, mémoires SRAM/Flash et périphériques d'E/S (GPIO, ADC, Wi-Fi) sur un unique circuit intégré."
            },
            {
              domain: "Conversion ADC",
              question: "Sur l'ESP32, quelle est la résolution du convertisseur analogique-numérique (ADC) et la plage de valeurs entières générée ?",
              options: [
                "8 bits (valeurs de 0 à 255).",
                "10 bits (valeurs de 0 à 1023).",
                "12 bits (valeurs de 0 à 4095).",
                "16 bits (valeurs de 0 à 65535)."
              ],
              correct: 2,
              explanation: "L'ADC de l'ESP32 est de 12 bits, ce qui génère 2^12 = 4096 niveaux discrets (de 0 à 4095 pour une tension de 0 à 3.3V)."
            },
            {
              domain: "Sorties PWM",
              question: "Quelle est la fréquence standard du signal PWM requise pour piloter la position angulaire d'un servomoteur SG90 ?",
              options: [
                "1 Hz (période de 1 seconde).",
                "50 Hz (période de 20 ms).",
                "1000 Hz (période de 1 ms).",
                "40 000 Hz (période de 25 µs)."
              ],
              correct: 1,
              explanation: "Le servomoteur SG90 requiert un signal PWM à 50 Hz (période de 20 ms), avec des impulsions positives de 1.0 ms (0°) à 2.0 ms (180°)."
            },
            {
              domain: "Broches GPIO",
              question: "Pourquoi est-il strictement déconseillé d'utiliser les broches GPIO 6 à GPIO 11 sur une carte ESP32 DevKit V1 ?",
              options: [
                "Elles délivrent une tension dangereuse de 230V.",
                "Elles sont connectées en interne à la mémoire Flash SPI contenant le programme ; les utiliser fait planter le système.",
                "Elles ne fonctionnent qu'en mode radio Bluetooth.",
                "Elles sont réservées exclusivement aux claviers USB."
              ],
              correct: 1,
              explanation: "Les GPIO 6 à 11 sont reliées en interne au bus SPI de la mémoire Flash contenant le firmware."
            },
            {
              domain: "Capteur DHT11",
              question: "Quel protocole de communication est utilisé par le capteur de température et d'humidité DHT11 pour transmettre ses 40 bits de données ?",
              options: [
                "Le bus série asynchrone UART (TX/RX).",
                "Le protocole propriétaire One-Wire (un seul fil de données bidirectionnel).",
                "Le bus I2C (SDA/SCL) sur le port 80.",
                "Le protocole radio Bluetooth Low Energy (BLE)."
              ],
              correct: 1,
              explanation: "Le DHT11 utilise un protocole sur un fil unique (One-Wire) transmettant 40 bits consécutifs après une impulsion de réveil."
            },
            {
              domain: "Télémètre HC-SR04",
              question: "Dans le télémètre HC-SR04, si la durée de l'écho mesurée sur la broche ECHO est Δt = 2000 µs, quelle est la distance de l'obstacle (avec v = 0.0343 cm/µs) ?",
              options: [
                "d = 68.6 cm.",
                "d = 34.3 cm.",
                "d = 17.15 cm.",
                "d = 20.0 cm."
              ],
              correct: 1,
              explanation: "Formule : d = (Δt × 0.0343) / 2 = (2000 × 0.0343) / 2 = 68.6 / 2 = 34.3 cm."
            },
            {
              domain: "Résistances Pull-Up",
              question: "À quoi sert l'activation d'une résistance interne de Pull-Up sur une broche d'entrée connectée à un bouton-poussoir relié à la masse (GND) ?",
              options: [
                "À amplifier le courant pour faire briller une LED.",
                "À fixer un potentiel électrique stable (3.3V) au repos pour éviter que la broche ne reste 'flottante' (état indéfini).",
                "À réduire la vitesse du processeur pour économiser la batterie.",
                "À convertir automatiquement le signal analogique en PWM."
              ],
              correct: 1,
              explanation: "Une broche flottante capte les bruits électromagnétiques ambiants. La résistance de tirage (Pull-Up) maintient l'état logique stable à 1 au repos."
            },
            {
              domain: "Wi-Fi ESP32",
              question: "Quelle est la différence fondamentale entre le mode Wi-Fi Station (STA) et le mode Point d'Accès (AP) sur l'ESP32 ?",
              options: [
                "En mode STA l'ESP32 émet de la 4G, en mode AP il reçoit de la 5G.",
                "En mode STA l'ESP32 se connecte à un routeur Wi-Fi existant ; en mode AP il crée son propre réseau Wi-Fi autonome.",
                "Le mode STA est réservé au Bluetooth et le mode AP au câble Ethernet.",
                "Il n'y a aucune différence, les deux modes sont strictement identiques."
              ],
              correct: 1,
              explanation: "Station (STA) = client connecté au réseau local existant ; Access Point (AP) = point d'accès autonome créant son propre réseau."
            },
            {
              domain: "Serveur Web HTTP",
              question: "Sur quel port réseau TCP standard un serveur Web embarqué sur l'ESP32 écoute-t-il les requêtes HTTP des navigateurs clients ?",
              options: [
                "Port 21 (FTP).",
                "Port 22 (SSH).",
                "Port 80 (HTTP).",
                "Port 443 (HTTPS)."
              ],
              correct: 2,
              explanation: "Le protocole HTTP non chiffré écoute par convention sur le port TCP 80."
            },
            {
              domain: "Programmation",
              question: "En MicroPython sur Thonny, quel fichier exécutable spécial est automatiquement exécuté par l'ESP32 à chaque démarrage ou réinitialisation ?",
              options: [
                "boot.exe",
                "index.html",
                "main.py (ou boot.py)",
                "config.sys"
              ],
              correct: 2,
              explanation: "L'interpréteur MicroPython exécute d'abord `boot.py` au démarrage, puis lance le script principal de l'application `main.py`."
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
    }).mount('#iot-app');
  }

});
