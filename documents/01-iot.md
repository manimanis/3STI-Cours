Voici un cours complet, structuré et conforme au programme officiel de **Systèmes & Technologies de l'Informatique (STI)** pour la section **3ème Sciences de l'Informatique**, consacré aux **Objets Connectés (IoT - Internet des Objets)**. Il est suivi de **5 exercices théoriques** (incluant un QCM de 20 questions) et de **10 ateliers pratiques** progressifs et détaillés.

---

# PARTIE 1 : COURS DÉTAILLÉ SUR LES OBJETS CONNECTÉS (IoT)

---

## Chapitre 1 : Concepts Fondamentaux de l'IoT

### 1. Qu'est-ce qu'un Objet Connecté / l'IoT ?

L'**Internet des Objets** (*Internet of Things - IoT*) désigne un réseau d'équipements physiques (« objets ») dotés de capteurs, d'actionneurs, d'une unité de traitement et d'une connectivité réseau (Wi-Fi, Bluetooth, etc.). Ces objets sont capables de :

1. **Capter** des données physiques de leur environnement (température, lumière, obstacle).
2. **Traiter** localement ces données à l'aide d'un programme informatique.
3. **Agir** sur le monde physique via des actionneurs (allumer une LED, déplacer un moteur, émettre un son).
4. **Communiquer** et échanger des données au sein d'un réseau local (LAN/PAN) ou à distance sur Internet.

```
+-------------------------------------------------------------------------+
|                  ARCHITECTURE GLOBALE D'UN SYSTÈME IoT                  |
+-------------------------------------------------------------------------+

  [ ENVIRONNEMENT PHYSIQUE ]
       |                  ^
       | (Grandeur phys.) | (Action mécanique, lumineuse, sonore)
       v                  |
 +------------+     +-------------+
 |  CAPTEURS  |     | ACTIONNEURS |
 |  (Entrées) |     |  (Sorties)  |
 +------------+     +-------------+
       |                  ^
       v                  |
 +--------------------------------+
 |      UNITÉ DE TRAITEMENT       | <---> [ MODULE DE COMMUNICATION ]
 |  (Microcontrôleur : ESP32)     |       (Wi-Fi / Bluetooth - Réseau Local)
 +--------------------------------+

```

---

## Chapitre 2 : Architecture Matérielle d'un Objet Connecté

Un système embarqué connecté s'articule autour de 4 composants matériels essentiels :

### 1. L'Unité de Traitement : Le Microcontrôleur (Carte ESP32)

* **Microcontrôleur :** Circuit intégré compact regroupant sur une seule puce le processeur (CPU), la mémoire vive (RAM), la mémoire morte/Flash (ROM), et des interfaces d'entrées/sorties (GPIO).
* **Caractéristiques de la carte ESP32 (carte de référence) :**
* Processeur 32 bits double cœur.
* Connectivité sans fil intégrée : **Wi-Fi** (802.11 b/g/n) et **Bluetooth** (BLE / v4.2).
* Broches **GPIO** (*General Purpose Input/Output*) configurables en entrée numérique/analogique ou en sortie numérique/PWM.
* Convertisseur Analogique-Numérique (**ADC** - 12 bits) pour lire des capteurs analogiques.
* Générateur de signaux modulés en largeur d'impulsion (**PWM**).



---

### 2. Les Entrées : Les Capteurs (*Sensors*)

Un capteur transforme une grandeur physique en un signal électrique interprétable par le microcontrôleur :

| Capteur recommandé | Grandeur physique mesurée | Type de signal | Fonctionnement / Principe |
| --- | --- | --- | --- |
| **DHT11 / DHT22** | Température ($^\circ\text{C}$) & Humidité ($\%$) | Numérique (série sur 1 broche) | Mesure la température ambiante et le taux d'humidité de l'air. |
| **LDR (Photorésistance)** | Éclairement lumineux (Lux) | Analogique (tension variable) | Sa résistance électrique diminue lorsque la luminosité augmente (lecture via l'ADC). |
| **HC-SR04 (Ultrason)** | Distance / Obstacle ($\text{cm}$) | Numérique (impulsion temporelle) | Émet une onde ultrasonique (`Trig`) et mesure le temps de retour de l'écho (`Echo`). |
| **Capteur Infrarouge** | Présence / Obstacle | Numérique binaire (0 ou 1) | Émet un faisceau IR et détecte sa réflexion sur un obstacle proche. |

---

### 3. Les Sorties : Les Actionneurs (*Actuators*)

Un actionneur transforme un signal électrique de commande en une action physique :

| Actionneur recommandé | Action produite | Type de commande | Utilisation type |
| --- | --- | --- | --- |
| **LED (Diode Électroluminescente)** | Émission de lumière | Binaire (HIGH/LOW) ou PWM (variation) | Voyant d'état, éclairage intelligent. |
| **Buzzer (Piézoélectrique)** | Émission sonore / Alarme | Fréquence / Signal binaire | Avertisseur sonore, alarme anti-intrusion. |
| **Servomoteur (ex. SG90)** | Déplacement angulaire précis ($0^\circ$ à $180^\circ$) | Signal PWM (période de 20 ms) | Ouverture de barrière, bras robotisé, verrou. |
| **Moteur Pas à Pas** | Rotation continue ou pas par pas très précis | Séquence d'impulsions (via pilote ULN2003) | Positionnement précis, imprimantes 3D, volets. |

---

## Chapitre 3 : Programmation et Téléversement

### 1. Langages de Programmation : MicroPython vs Arduino C++

* **MicroPython :** Implémentation allégée du langage Python 3 optimisée pour microcontrôleurs (syntaxe simple, développement rapide sous l'environnement **Thonny IDE**).
* **Arduino C++ :** Langage basé sur le C/C++ structuré autour de deux fonctions principales : `setup()` (initialisation) et `loop()` (boucle infinie).

### 2. Le Cycle de Développement sous MicroPython

1. **Écriture du code** sur l'ordinateur.
2. **Connexion de l'ESP32** via câble USB (port série COM / ttyUSB).
3. **Téléversement et exécution :**
* `boot.py` : Script exécuté une seule fois à la mise sous tension.
* `main.py` : Script principal exécuté automatiquement en boucle.



---

## Chapitre 4 : Communication Réseau et Échange de Données

L'ESP32 peut fonctionner selon deux modes réseau :

1. **Mode Station (STA) :** L'ESP32 se connecte à un point d'accès Wi-Fi existant (ex. le routeur de la maison ou du lycée) et obtient une adresse IP locale.
2. **Mode Point d'Accès (AP) :** L'ESP32 crée son propre réseau Wi-Fi auquel d'autres équipements (smartphones, PC) peuvent se connecter directement.

* **Serveur Web Embarqué :** L'ESP32 héberge une page HTML légère permettant :
* D'afficher les mesures des capteurs (télémesure).
* De recevoir des ordres de l'utilisateur pour commander les actionneurs (télécommande).



---

# PARTIE 2 : EXERCICES THÉORIQUES

---

## Exercice 1 : QCM d'évaluation (20 Questions)

*Pour chaque question, cochez la bonne réponse.*

1. **Que signifie l'acronyme IoT ?**
* [ ] A. Internet of Transmission
* [ ] B. Internet of Things
* [ ] C. Internal Operating Technology
* [ ] D. Interface of Telecommunication


2. **Quel composant électronique assure le rôle de "cerveau" dans un objet connecté ?**
* [ ] A. Le capteur
* [ ] B. Le microcontrôleur
* [ ] C. L'actionneur
* [ ] D. Le connecteur RJ45


3. **Quelle est la particularité principale de la carte microcontrôleur ESP32 ?**
* [ ] A. Elle fonctionne sans alimentation électrique.
* [ ] B. Elle intègre nativement des modules de communication Wi-Fi et Bluetooth.
* [ ] C. Elle remplace un disque dur d'ordinateur de bureau.
* [ ] D. Elle ne peut exécuter que du code binaire sans langage de haut niveau.


4. **Lequel des composants suivants est un capteur (entrée) ?**
* [ ] A. Un servomoteur
* [ ] B. Une photorésistance (LDR)
* [ ] C. Un buzzer
* [ ] D. Une LED


5. **Lequel des composants suivants est un actionneur (sortie) ?**
* [ ] A. Le DHT11
* [ ] B. Le capteur d'obstacle infrarouge
* [ ] C. Le moteur pas à pas
* [ ] D. Le capteur à ultrasons HC-SR04


6. **Quel type de signal délivre une photorésistance (LDR) branchée en pont diviseur de tension ?**
* [ ] A. Un signal analogique (tension continue variable).
* [ ] B. Un paquet HTTP.
* [ ] C. Une fréquence audio.
* [ ] D. Une trame Ethernet.


7. **À quoi sert le convertisseur ADC (*Analog-to-Digital Converter*) de l'ESP32 ?**
* [ ] A. À alimenter le moteur en 220 V.
* [ ] B. À convertir une tension analogique en une valeur numérique entière.
* [ ] C. À éteindre la carte en cas de surchauffe.
* [ ] D. À crypter les données Wi-Fi.


8. **La modulation de largeur d'impulsion (PWM) est principalement utilisée pour :**
* [ ] A. Mesurer la température ambiante.
* [ ] B. Faire varier l'intensité lumineuse d'une LED ou l'angle d'un servomoteur.
* [ ] C. Formater une carte mémoire.
* [ ] D. Augmenter la portée du Wi-Fi.


9. **Sur le capteur ultrason HC-SR04, à quoi sert la broche `Trig` ?**
* [ ] A. À recevoir l'écho réfléchi par l'obstacle.
* [ ] B. À émettre une impulsion sonore ultrasonique.
* [ ] C. À alimenter le capteur en 12 V.
* [ ] D. À réinitialiser l'ESP32.


10. **Quelle grandeur mesure le capteur DHT22 ?**
* [ ] A. La pression atmosphérique et le niveau sonore.
* [ ] B. La température et l'humidité relative.
* [ ] C. La distance d'un obstacle.
* [ ] D. La vitesse du vent.


11. **Quel servomoteur miniature standard permet un positionnement précis de 0° à 180° ?**
* [ ] A. SG90
* [ ] B. ESP32
* [ ] C. DHT11
* [ ] D. ULN2003


12. **Quel composant additionnel est généralement utilisé pour piloter un moteur pas à pas avec l'ESP32 ?**
* [ ] A. Une résistance de 220 ohms.
* [ ] B. Un circuit de puissance / pilote (ex. ULN2003).
* [ ] C. Un condensateur de filtrage seul.
* [ ] D. Un câble HDMI.


13. **Sous MicroPython, quel fichier s'exécute automatiquement en boucle après le démarrage ?**
* [ ] A. `index.html`
* [ ] B. `config.sys`
* [ ] C. `main.py`
* [ ] D. `setup.exe`


14. **En MicroPython, quelle instruction configure la broche 2 en sortie numérique pour une LED ?**
* [ ] A. `Pin(2, Pin.IN)`
* [ ] B. `Pin(2, Pin.OUT)`
* [ ] C. `ADC(Pin(2))`
* [ ] D. `PWM(Pin(2))`


15. **Lorsque l'ESP32 fonctionne en mode "Station" (STA), il :**
* [ ] A. Génère son propre réseau Wi-Fi comme une box.
* [ ] B. Se connecte à un réseau Wi-Fi existant comme un client.
* [ ] C. Désactive toutes ses interfaces de communication.
* [ ] D. Ne peut plus exécuter de code Python.


16. **Dans le calcul de distance par ultrasons, la vitesse du son dans l'air considérée est d'environ :**
* [ ] A. $300\,000\text{ km/s}$
* [ ] B. $340\text{ m/s}$ ($0{,}034\text{ cm/\mu s}$)
* [ ] C. $1500\text{ m/s}$
* [ ] D. $10\text{ m/s}$


17. **Pourquoi divise-t-on le temps mesuré par 2 lors du calcul de distance avec le capteur HC-SR04 ?**
* [ ] A. Car le capteur possède 2 transducteurs.
* [ ] B. Car l'onde sonore effectue un trajet aller-retour.
* [ ] C. Pour convertir les secondes en minutes.
* [ ] D. C'est une constante mathématique arbitraire.


18. **Lequel de ces réseaux sans fil correspond à un réseau personnel (PAN) pour objets connectés ?**
* [ ] A. WAN
* [ ] B. Bluetooth
* [ ] C. Ethernet filaire
* [ ] D. MAN


19. **Quelle est la tension nominale de fonctionnement des broches logiques de l'ESP32 ?**
* [ ] A. 1,5 V
* [ ] B. 3,3 V
* [ ] C. 12 V
* [ ] D. 220 V


20. **Quel module MicroPython permet de gérer les connexions Wi-Fi sur l'ESP32 ?**
* [ ] A. `math`
* [ ] B. `time`
* [ ] C. `network`
* [ ] D. `machine`



---

### Corrigé du QCM

1: **B** | 2: **B** | 3: **B** | 4: **B** | 5: **C** | 6: **A** | 7: **B** | 8: **B** | 9: **B** | 10: **B** | 11: **A** | 12: **B** | 13: **C** | 14: **B** | 15: **B** | 16: **B** | 17: **B** | 18: **B** | 19: **B** | 20: **C**

---

## Exercice 2 : Exercices d'association ("Relier par une flèche")

### Association A : Composants et Rôles Physiques

Reliez chaque composant IoT à sa fonction exacte :

| Colonne A (Composant) |  | Colonne B (Rôle / Grandeur) |
| --- | --- | --- |
| **1. Photorésistance (LDR)** | • | **a.** Génère un son d'alarme sous l'effet d'une oscillation électrique. |
| **2. HC-SR04** | • | **b.** Positionne un axe mécanique selon un angle précis de 0 à 180°. |
| **3. Servomoteur** | • | **c.** Mesure l'intensité de l'éclairage ambiant. |
| **4. DHT11** | • | **d.** Évalue l'éloignement d'un obstacle via des ondes sonores inaudibles. |
| **5. Buzzer** | • | **e.** Mesure simultanément la température et l'humidité de l'air. |

*Réponse attendue :* **1 $\rightarrow$ c, 2 $\rightarrow$ d, 3 $\rightarrow$ b, 4 $\rightarrow$ e, 5 $\rightarrow$ a**.

---

### Association B : Concepts Logiciels MicroPython

Reliez chaque fonction/classe MicroPython à son usage :

| Colonne A (Élément de code) |  | Colonne B (Usage) |
| --- | --- | --- |
| **1. `machine.Pin**` | • | **a.** Génère des signaux à rapport cyclique variable (ex. variation LED). |
| **2. `machine.ADC**` | • | **b.** Gère la pause temporelle en millisecondes ou secondes. |
| **3. `machine.PWM**` | • | **c.** Configure et lit/écrit l'état binaire d'une broche GPIO. |
| **4. `time.sleep**` | • | **d.** Convertit une tension analogique d'un capteur en valeur numérique. |
| **5. `network.WLAN**` | • | **e.** Configure et connecte l'ESP32 au réseau Wi-Fi local. |

*Réponse attendue :* **1 $\rightarrow$ c, 2 $\rightarrow$ d, 3 $\rightarrow$ a, 4 $\rightarrow$ b, 5 $\rightarrow$ e**.

---

## Exercice 3 : Interprétation et Calculs Physiques / Numériques

### Situation 1 : Mesure de distance par Ultrason

Un capteur à ultrasons HC-SR04 connecté à une carte ESP32 émet une impulsion. Le microcontrôleur mesure un temps de retour de l'écho de $t = 882\,\mu\text{s}$ ($882 \times 10^{-6}\text{ s}$).
La vitesse du son dans l'air est $v = 340\text{ m/s} = 0{,}034\text{ cm/\mu s}$.

**Questions :**

1. Donnez la formule littérale permettant de calculer la distance $D$ en fonction de $v$ et de $t$.
2. Calculez la distance $D$ séparant le capteur de l'obstacle en centimètres.
3. Si un obstacle est situé à $10\text{ cm}$, quelle sera la durée $t$ de l'impulsion mesurée sur la broche `Echo` ?

*Éléments de réponse :*

1. $$D = \frac{v \times t}{2}$$


2. $$D = \frac{0{,}034\text{ cm/\mu s} \times 882\,\mu\text{s}}{2} = \frac{29{,}988}{2} \approx \mathbf{15\text{ cm}}$$


3. $$t = \frac{2 \times D}{v} = \frac{2 \times 10\text{ cm}}{0{,}034\text{ cm/\mu s}} \approx \mathbf{588{,}24\,\mu\text{s}}$$



---

### Situation 2 : Lecture Analogique (ADC) d'une Photorésistance (LDR)

L'ADC de l'ESP32 a une résolution de 12 bits (valeurs comprises entre 0 et $2^{12}-1 = 4095$) pour une plage de tension de 0 à $3{,}3\text{ V}$.

**Questions :**

1. Quelle valeur numérique $N$ lira l'ADC si la tension délivrée par le pont diviseur de la LDR est de $1{,}65\text{ V}$ ?
2. Si le programme lit la valeur $N = 1024$, quelle est la tension correspondante $U$ ?

*Éléments de réponse :*

1. $$N = \frac{1{,}65\text{ V}}{3{,}3\text{ V}} \times 4095 = 0{,}5 \times 4095 \approx \mathbf{2047}$$


 (ou 2048).
2. $$U = \frac{1024}{4095} \times 3{,}3\text{ V} \approx \mathbf{0{,}825\text{ V}}$$


.

---

## Exercice 4 : Vrai / Faux avec Justification

1. **Affirmation 1 :** Un microcontrôleur comme l'ESP32 intègre son processeur, sa mémoire vive et ses interfaces d'entrées/sorties sur un seul circuit intégré.
* *Réponse :* **Vrai**. C'est la définition fondamentale d'un microcontrôleur (*SoC - System on Chip*).


2. **Affirmation 2 :** On peut brancher directement un servomoteur ou un moteur pas à pas de forte puissance sur une broche GPIO sans alimentation dédiée.
* *Réponse :* **Faux**. Les broches GPIO fournissent un courant très faible ($\approx 12\text{ mA}$). Les moteurs nécessitent une alimentation externe adaptée et/ou un pilote de puissance (driver).


3. **Affirmation 3 :** Le signal PWM est un signal analogique pur généré par une résistance variable.
* *Réponse :* **Faux**. Le PWM est un signal numérique carré dont on fait varier le rapport cyclique (temps à l'état haut / période) pour simuler une tension moyenne variable.


4. **Affirmation 4 :** En MicroPython, la méthode `Pin.value(1)` permet d'appliquer une tension de 3,3 V sur la broche configurée en sortie.
* *Réponse :* **Vrai**. L'état logique 1 correspond au niveau haut (3,3 V sur l'ESP32).


5. **Affirmation 5 :** Le protocole Wi-Fi de l'ESP32 ne peut fonctionner que si l'ordinateur de programmation reste branché en USB.
* *Réponse :* **Faux**. Une fois le programme téléversé dans `main.py`, l'ESP32 est autonome et peut communiquer en Wi-Fi dès qu'il est alimenté (par batterie ou adaptateur secteur).



---

## Exercice 5 : Analyse et Correction d'un Script MicroPython

Un élève a écrit le script MicroPython suivant pour faire clignoter une LED et émettre un bip sonore lorsqu'un obstacle est détecté à moins de 10 cm :

```python
from machine import Pin
import time

led = Pin(2, Pin.IN)          # Ligne 3
buzzer = Pin(4, Pin.OUT)
capteur_obs = Pin(5, Pin.IN)

while True:
    if capteur_obs.value() == 0:   # Obstacle détecté (capteur IR actif à l'état bas)
        led.value(1)
        buzzer.value(1)
        time.sleep(0.5)
        led.value(0)
        buzzer.value(0)
        time.sleep(0.5)
    else:
        led.value(0)
        buzzer.value(1)            # Ligne 16

```

**Questions :**

1. Quelle erreur de configuration de broche a été commise à la **Ligne 3** ?
2. Quelle anomalie de fonctionnement se produit à la **Ligne 16** lorsque aucun obstacle n'est présent ?
3. Proposez le code corrigé pour ces deux lignes.

*Corrigé :*

1. La LED est un **actionneur (sortie)**, elle doit être déclarée avec `Pin.OUT` et non `Pin.IN`.
2. À la ligne 16, le buzzer est activé (`buzzer.value(1)`) en l'absence d'obstacle, ce qui provoque une alarme permanente quand tout va bien !
3. **Lignes corrigées :**
* Ligne 3 : `led = Pin(2, Pin.OUT)`
* Ligne 16 : `buzzer.value(0)`



---

# PARTIE 3 : ATELIERS PRATIQUES (10 ATELIERS GUIDÉS)

---

## Atelier 1 : Prise en main de l'ESP32 et Clignotement d'une LED (Blink)

* **Objectif :** Configurer l'environnement Thonny IDE, téléverser un programme et contrôler l'état binaire d'une broche GPIO.
* **Composants :** Carte ESP32, 1 LED, 1 résistance de $220\,\Omega$, Breadboard, fils de connexion.

```
ESP32 (GND) ---------[ Résistance 220 Ohm ]--------- [ Cathode (-) LED ]
ESP32 (GPIO 2) ------------------------------------- [ Anode (+) LED   ]

```

### Code MicroPython (`main.py`) :

```python
from machine import Pin
import time

# Configuration de la broche GPIO 2 en sortie
led = Pin(2, Pin.OUT)

print("Démarrage du clignotement de la LED...")

while True:
    led.value(1)      # Allumer la LED (3.3V)
    time.sleep(1)     # Pause de 1 seconde
    led.value(0)      # Éteindre la LED (0V)
    time.sleep(1)     # Pause de 1 seconde

```

---

## Atelier 2 : Variation d'Intensité Lumineuse par PWM

* **Objectif :** Utiliser la modulation de largeur d'impulsion (*Pulse Width Modulation*) pour faire varier progressivement la luminosité de la LED (effet de pulsation).
* **Composants :** Carte ESP32, LED sur GPIO 2, résistance $220\,\Omega$.

### Code MicroPython :

```python
from machine import Pin, PWM
import time

# Configuration du PWM sur la broche GPIO 2 à une fréquence de 1000 Hz
led_pwm = PWM(Pin(2), freq=1000)

while True:
    # Augmentation progressive de la luminosité (Duty cycle de 0 à 1023)
    for duty in range(0, 1024, 32):
        led_pwm.duty(duty)
        time.sleep(0.03)
        
    # Diminution progressive de la luminosité
    for duty in range(1023, -1, -32):
        led_pwm.duty(duty)
        time.sleep(0.03)

```

---

## Atelier 3 : Mesure de Luminosité avec Photorésistance (LDR) et ADC

* **Objectif :** Lire une valeur analogique variable à l'aide du convertisseur ADC de l'ESP32.
* **Composants :** ESP32, Photorésistance (LDR), résistance de $10\,\text{k}\Omega$ (montage en pont diviseur), LED sur GPIO 2.

```
3.3V ------- [ LDR ] -------+------- [ Résistance 10k ] ------- GND
                            |
                     ESP32 (GPIO 34 - ADC)

```

### Code MicroPython :

```python
from machine import Pin, ADC
import time

# Configuration de l'ADC sur GPIO 34 (atténuation 11dB pour plage 0-3.3V)
ldr = ADC(Pin(34))
ldr.atten(ADC.ATTN_11DB)

led = Pin(2, Pin.OUT)

while True:
    valeur_lumiere = ldr.read()  # Retourne une valeur entre 0 et 4095
    print("Niveau de lumière :", valeur_lumiere)
    
    # Si l'obscurité est détectée (valeur faible), on allume la LED
    if valeur_lumiere < 1500:
        led.value(1)
        print("-> Éclairage activé (Nuit)")
    else:
        led.value(0)
        print("-> Éclairage éteint (Jour)")
        
    time.sleep(0.5)

```

---

## Atelier 4 : Avertisseur Sonore et Alarme avec Buzzer Piézoélectrique

* **Objectif :** Générer différentes tonalités sonores en pilotant un buzzer piézoélectrique par PWM.
* **Composants :** ESP32, Buzzer piézoélectrique connecté entre GPIO 4 et GND.

### Code MicroPython :

```python
from machine import Pin, PWM
import time

buzzer = PWM(Pin(4))

def emettre_son(frequence, duree):
    buzzer.freq(frequence)
    buzzer.duty(512)          # 50% de rapport cyclique
    time.sleep(duree)
    buzzer.duty(0)            # Arrêt du son

print("Test de l'alarme sonore...")

# Émission de deux tonalités alternées (style alarme)
for _ in range(5):
    emettre_son(880, 0.2)     # Note La (880 Hz)
    time.sleep(0.05)
    emettre_son(440, 0.2)     # Note La grave (440 Hz)
    time.sleep(0.05)

buzzer.deinit()

```

---

## Atelier 5 : Station Météo — Mesure de Température et Humidité (DHT11/DHT22)

* **Objectif :** Interroger un capteur numérique d'environnement et afficher les grandeurs en temps réel.
* **Composants :** ESP32, Capteur DHT11 (ou DHT22) connecté sur GPIO 15, alimentation 3.3V et GND.

### Code MicroPython :

```python
from machine import Pin
import dht
import time

# Initialisation du capteur DHT sur GPIO 15
capteur = dht.DHT11(Pin(15))
# Utiliser dht.DHT22(Pin(15)) si vous utilisez un module DHT22

while True:
    try:
        capteur.measure()
        temperature = capteur.temperature()  # en °C
        humidite = capteur.humidity()        # en %
        
        print("=================================")
        print("Température : {} °C".format(temperature))
        print("Humidité    : {} %".format(humidite))
        print("=================================")
        
    except OSError as e:
        print("Erreur de lecture du capteur DHT.")
        
    time.sleep(2)

```

---

## Atelier 6 : Mesure de Distance et Radar avec Capteur Ultrasons HC-SR04

* **Objectif :** Mesurer une durée d'impulsion avec `time.ticks_us()` pour calculer précisément une distance.
* **Composants :** ESP32, Capteur HC-SR04 (`Trig` sur GPIO 5, `Echo` sur GPIO 18).

```
ESP32 (GPIO 5)  ----------------> Trig (HC-SR04)
ESP32 (GPIO 18) <---------------- Echo (HC-SR04)  [Attention : diviseur 5V->3.3V recommandé]

```

### Code MicroPython :

```python
from machine import Pin
import time

trig = Pin(5, Pin.OUT)
echo = Pin(18, Pin.IN)

def mesurer_distance():
    # Envoi d'une impulsion de 10 microsecondes sur Trig
    trig.value(0)
    time.sleep_us(2)
    trig.value(1)
    time.sleep_us(10)
    trig.value(0)
    
    # Attente du début de l'écho
    while echo.value() == 0:
        pass
    debut = time.ticks_us()
    
    # Attente de la fin de l'écho
    while echo.value() == 1:
        pass
    fin = time.ticks_us()
    
    duree = time.ticks_diff(fin, debut)
    # Calcul de la distance en cm (Vitesse = 0.034 cm/us)
    distance = (duree * 0.034) / 2
    return distance

while True:
    d = mesurer_distance()
    print("Distance de l'obstacle : {:.1f} cm".format(d))
    time.sleep(0.5)

```

---

## Atelier 7 : Contrôle Angulaire d'un Servomoteur (0° à 180°)

* **Objectif :** Positionner un bras ou une barrière à des angles précis ($0^\circ$, $90^\circ$, $180^\circ$) par PWM à 50 Hz.
* **Composants :** ESP32, Servomoteur standard SG90 (Signal sur GPIO 13, VCC 5V, GND).

### Code MicroPython :

```python
from machine import Pin, PWM
import time

# Le servomoteur attend un signal de 50 Hz (Période = 20 ms)
servo = PWM(Pin(13), freq=50)

def regler_angle(angle):
    # Angle 0°   -> Impulsion ~0.5ms -> Duty ~26 (sur 1023)
    # Angle 90°  -> Impulsion ~1.5ms -> Duty ~77
    # Angle 180° -> Impulsion ~2.4ms -> Duty ~123
    duty = int(26 + (angle / 180.0) * (123 - 26))
    servo.duty(duty)

print("Test de rotation du servomoteur...")

while True:
    print("Position 0 degré")
    regler_angle(0)
    time.sleep(1.5)
    
    print("Position 90 degrés")
    regler_angle(90)
    time.sleep(1.5)
    
    print("Position 180 degrés")
    regler_angle(180)
    time.sleep(1.5)

```

---

## Atelier 8 : Pilotage d'un Moteur Pas à Pas avec Driver ULN2003

* **Objectif :** Générer une séquence d'impulsions sur 4 broches pour faire tourner un moteur pas à pas (28BYJ-48).
* **Composants :** ESP32, Module Driver ULN2003 (IN1 à IN4 connectés aux GPIO 19, 21, 22, 23).

### Code MicroPython :

```python
from machine import Pin
import time

broches = [Pin(19, Pin.OUT), Pin(21, Pin.OUT), Pin(22, Pin.OUT), Pin(23, Pin.OUT)]

# Séquence demi-pas (8 états)
sequence = [
    [1, 0, 0, 0],
   ,
   ,
   ,
   ,
   ,
   ,
   
]

def tourner_moteur(nb_pas, delai=0.002):
    for _ in range(nb_pas):
        for etape in sequence:
            for i in range(4):
                broches[i].value(etape[i])
            time.sleep(delai)

print("Rotation de 512 pas...")
tourner_moteur(512)

# Éteindre les bobines pour éviter l'échauffement
for p in broches:
    p.value(0)

```

---

## Atelier 9 : Système Domotique Intégré (Barrière de Parking Automatique)

* **Objectif :** Combiner plusieurs capteurs et actionneurs dans un projet complet :
* Détection de véhicule par ultrason (< 10 cm).
* Ouverture automatique de la barrière (Servomoteur à 90°).
* Signalisation lumineuse (LED Verte / Rouge) et sonore (Bip Buzzer).


* **Composants :** ESP32, HC-SR04, Servomoteur, LED Rouge (GPIO 2), LED Verte (GPIO 4), Buzzer (GPIO 14).

### Code MicroPython :

```python
from machine import Pin, PWM
import time

# Capteur Ultrasons
trig = Pin(5, Pin.OUT)
echo = Pin(18, Pin.IN)

# Actionneurs
led_rouge = Pin(2, Pin.OUT)
led_verte = Pin(4, Pin.OUT)
buzzer = Pin(14, Pin.OUT)
servo = PWM(Pin(13), freq=50)

def set_angle(angle):
    duty = int(26 + (angle / 180.0) * (123 - 26))
    servo.duty(duty)

def get_distance():
    trig.value(0); time.sleep_us(2)
    trig.value(1); time.sleep_us(10); trig.value(0)
    while echo.value() == 0: pass
    t1 = time.ticks_us()
    while echo.value() == 1: pass
    t2 = time.ticks_us()
    return (time.ticks_diff(t2, t1) * 0.034) / 2

# État initial : Barrière fermée
set_angle(0)
led_rouge.value(1)
led_verte.value(0)

while True:
    dist = get_distance()
    print("Distance : {:.1f} cm".format(dist))
    
    if dist < 10:  # Véhicule présent
        print("-> Véhicule détecté : Ouverture de la barrière")
        led_rouge.value(0)
        led_verte.value(1)
        buzzer.value(1); time.sleep(0.1); buzzer.value(0)
        set_angle(90)     # Ouvrir la barrière
        time.sleep(4)     # Temps de passage
        
        print("-> Fermeture de la barrière")
        set_angle(0)      # Refermer
        led_verte.value(0)
        led_rouge.value(1)
        
    time.sleep(0.5)

```

---

## Atelier 10 : Objet Connecté Réseau — Serveur Web Embarqué pour Télémesure et Télécommande

* **Objectif :** Connecter l'ESP32 au réseau Wi-Fi local et héberger une page Web interactive permettant de visualiser la température (DHT11) et de commander à distance une lampe (LED).
* **Composants :** ESP32, Capteur DHT11 sur GPIO 15, LED sur GPIO 2.

```
[ Navigateur Web PC / Smartphone ] <======( Wi-Fi Local )======> [ ESP32 Serveur Web ]
  URL: http://192.168.1.50                                         (DHT11 + LED)

```

### Code MicroPython (`main.py`) :

```python
import network
import socket
import dht
from machine import Pin
import time

# 1. Configuration des composants
led = Pin(2, Pin.OUT)
capteur_dht = dht.DHT11(Pin(15))

# 2. Connexion au réseau Wi-Fi Local
SSID = "Nom_De_Votre_Wifi"
PASSWORD = "Mot_De_Passe_Wifi"

station = network.WLAN(network.STA_IF)
station.active(True)
station.connect(SSID, PASSWORD)

print("Connexion au Wi-Fi en cours...")
while not station.isconnected():
    time.sleep(0.5)

ip_esp32 = station.ifconfig()[0]
print("Connexion réussie !")
print("Adresse IP du serveur ESP32 : http://{}".format(ip_esp32))

# 3. Création du Socket Serveur HTTP
s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
s.bind(('', 80))
s.listen(5)

def generer_page_web(temp, hum, etat_led):
    html = """<!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <title>Tableau de Bord ESP32 3SI</title>
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <style>
            body {{ font-family: Arial; text-align: center; margin-top: 40px; background-color: #f4f4f4; }}
            .card {{ background: white; padding: 20px; border-radius: 10px; display: inline-block; box-shadow: 0 4px 8px rgba(0,0,0,0.1); }}
            .btn {{ padding: 12px 24px; font-size: 16px; border: none; border-radius: 5px; cursor: pointer; }}
            .on {{ background-color: #28a745; color: white; }}
            .off {{ background-color: #dc3545; color: white; }}
        </style>
    </head>
    <body>
        <div class="card">
            <h1>Serveur IoT - 3ème SI</h1>
            <p><b>Température :</b> {temp} &deg;C</p>
            <p><b>Humidité :</b> {hum} %</p>
            <hr>
            <p><b>État Lampe :</b> {etat}</p>
            <p>
                <a href="/?led=on"><button class="btn on">Allumer</button></a>
                <a href="/?led=off"><button class="btn off">Éteindre</button></a>
            </p>
        </div>
    </body>
    </html>""".format(temp=temp, hum=hum, etat="ALLUMÉE" if etat_led else "ÉTEINTE")
    return html

# 4. Boucle de traitement des requêtes HTTP
while True:
    conn, addr = s.accept()
    requete = conn.recv(1024).decode('utf-8')
    
    # Analyse de la commande reçue
    if '/?led=on' in requete:
        led.value(1)
    elif '/?led=off' in requete:
        led.value(0)
        
    # Mesure des données du capteur
    try:
        capteur_dht.measure()
        t = capteur_dht.temperature()
        h = capteur_dht.humidity()
    except:
        t, h = 0, 0
        
    reponse = generer_page_web(t, h, led.value())
    
    # Envoi de la réponse HTTP
    conn.send('HTTP/1.1 200 OK\r\nContent-Type: text/html\r\nConnection: close\r\n\r\n')
    conn.sendall(reponse)
    conn.close()

```