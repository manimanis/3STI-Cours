# Chapitre 1 : Objets Connectés & Systèmes Programmables (IoT)

---

## 1. Concepts Fondamentaux des Objets Connectés

Un **Objet Connecté** (*Internet of Things - IoT*) est un équipement physique embarquant une unité de traitement, des capteurs pour mesurer des grandeurs physiques réelles, des actionneurs pour agir sur son environnement, et une interface réseau (Wi-Fi, Bluetooth, Ethernet) pour échanger des données avec un serveur ou une application distante.

### 1.1. Architecture Matérielle
* **Capteurs (Entrées) :**
  - Tout-Ou-Rien (TOR) : Boutons-poussoirs, fins de course.
  - Analogiques continus : Photorésistance LDR, potentiomètre ($0\text{V} \rightarrow 3.3\text{V}$).
  - Numériques protocolaires : DHT11 / DHT22 (bus One-Wire).
  - Impulsionnels : Télémètre ultrasons HC-SR04 (durée d'écho $\Delta t$).
* **Microcontrôleur (MCU SoC) :** ESP32-WROOM-32 (Xtensa Dual-Core 32-bit à 240 MHz, 520 Ko SRAM, 4 Mo Flash SPI, Wi-Fi 802.11 b/g/n, Bluetooth BLE).
* **Actionneurs (Sorties) :**
  - Signalisation : LED (GPIO numérique), Buzzer d'alerte (GPIO / PWM).
  - Contrôle angulaire : Servomoteur SG90 (signal PWM à 50 Hz).
  - Commutation de puissance : Modules Relais (pilotage 230V).

---

## 2. Brochage & Interfaces de l'ESP32 DevKit V1 (30 Broches)

* **Entrées Analogiques (ADC 12-bit) :** GPIO 32 à GPIO 39. Résolution $2^{12} = 4096$ valeurs ($0 \rightarrow 4095$).
* **Sorties PWM :** Fréquence et rapport cyclique (*duty cycle*) configurables (ex: 50 Hz pour servomoteur SG90, 1 kHz pour LED).
* **Bus de Communication :**
  - **I2C :** `GPIO 21` (SDA) et `GPIO 22` (SCL).
  - **SPI :** `GPIO 23` (MOSI), `GPIO 19` (MISO), `GPIO 18` (SCK), `GPIO 5` (CS).
  - **UART :** `GPIO 1` (TX0) et `GPIO 3` (RX0).
  - **One-Wire :** `GPIO 4` (Capteur DHT11).
* **Broches Réservées :** Ne jamais utiliser les broches `GPIO 6 à 11` reliées à la mémoire Flash SPI interne.

---

## 3. Formules & Algorithmes Clés

### 3.1. Calcul de Distance (Télémètre HC-SR04)
$$d = \frac{\Delta t \times 0.0343}{2}$$
*(où $\Delta t$ est la durée de l'impulsion sur la broche ECHO en $\mu\text{s}$ et $d$ la distance en centimètres)*.

### 3.2. Conversion Tension ADC
$$V_{in} = \frac{\text{Valeur ADC}}{4095} \times 3.3\text{ V}$$

---

## 4. Programmation Matérielle (MicroPython & C++)

### 4.1. Lecture DHT11 en MicroPython
```python
from machine import Pin
import dht, time

capteur = dht.DHT11(Pin(4))
while True:
    capteur.measure()
    print(f"Température : {capteur.temperature()}°C | Humidité : {capteur.humidity()}%")
    time.sleep(2)
```

### 4.2. Barrière Automatique (Servomoteur SG90 en C++)
```cpp
#include <ESP32Servo.h>
Servo monServo;

void setup() {
  monServo.attach(13, 500, 2400); // GPIO 13, impulsion 500us à 2400us
}

void loop() {
  monServo.write(90); // Ouverture barrière à 90°
  delay(3000);
  monServo.write(0);  // Fermeture barrière à 0°
  delay(3000);
}
```

---

## 5. Communication Wi-Fi & Serveur Web HTTP Embarqué

* **Mode Station (STA) :** L'ESP32 se connecte au routeur local et obtient une adresse IP dynamique (ex: `192.168.1.50`).
* **Mode Point d'Accès (AP) :** L'ESP32 génère son propre réseau Wi-Fi autonome.
* **Serveur Web HTTP (Port 80) :** Répond aux requêtes `GET /` en servant du code HTML5 dynamique et traite les commandes d'actionneurs (`GET /led/on`, `GET /servo/open`).
