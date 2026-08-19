# PARTIE 1 : COURS DÉTAILLÉ SUR LES RÉSEAUX INFORMATIQUES

---

## Chapitre 1 : Notions Fondamentales et Composants d'un Réseau

### 1. Qu'est-ce qu'un Réseau Informatique ?

Un **réseau informatique** est un ensemble d'équipements matériels (ordinateurs, serveurs, imprimantes, objets connectés ESP32/IoT, etc.) reliés entre eux par des supports de transmission physiques ou sans fil, et échangeant des informations selon des règles de communication strictes appelées **protocoles**.

```
+---------------+                               +---------------+
|  Poste Client |-------+               +-------|  Poste Client |
+---------------+       |               |       +---------------+
                        v               v
                   +-------------------------+
                   |   COMMUTATEUR (SWITCH)  |
                   +-------------------------+
                        ^               ^
                        |               |
+---------------+-------+               +-------+---------------+
|  Serveur / BD |                               |  Passerelle / |
+---------------+                               |    Routeur    |
                                                +---------------+
                                                        |
                                                        v
                                                   ( INTERNET )

```

### 2. Pourquoi utiliser un réseau ? (Objectifs)

* **Partage de ressources matérielles :** Partager des imprimantes, des scanners, des unités de stockage (NAS).
* **Partage de données et d'applications :** Accéder à des bases de données centrales, des serveurs de fichiers, des sites web.
* **Communication et collaboration :** Messagerie, partage d'informations en temps réel.
* **Centralisation de l'administration et de la sécurité :** Gestion centralisée des utilisateurs et des sauvegardes.

---

### 3. Les Composants Matériels d'un Réseau

1. **Les Équipements Terminaux (*Hôtes / Nodes*) :**
* Ordinateurs de bureau, PC portables, smartphones, serveurs, caméras IP, cartes microcontrôleurs connectées (ex. ESP32).


2. **La Carte Réseau (*NIC - Network Interface Card*) :**
* Interface matérielle indispensable pour connecter un équipement au réseau. Chaque carte possède une adresse physique unique au monde : l'**adresse MAC**.


3. **Les Supports de Transmission :**
* *Filaire :* Câble à paires torsadées avec connecteur **RJ45** (cuivre), Câble coaxial, Fibre optique (haut débit sur longue distance).
* *Sans fil :* Ondes radio (**Wi-Fi**, **Bluetooth**, Zigbee, 4G/5G).


4. **Les Équipements d'Interconnexion :**
* **Commutateur (*Switch*) :** Relie plusieurs équipements au sein d'un même réseau local (LAN). Il lit l'adresse MAC de destination pour envoyer les trames uniquement au bon destinataire.
* **Routeur (*Router / Passerelle*) :** Relie deux ou plusieurs réseaux différents (ex. relie un réseau local LAN à Internet). Il achemine les paquets en se basant sur les **adresses IP**.
* **Point d'accès sans fil (*Access Point - AP*) :** Permet aux équipements Wi-Fi de se connecter au réseau local filaire.



---

## Chapitre 2 : Typologie et Architectures Réseau

### 1. Classification selon l'étendue géographique

| Type de Réseau | Signification | Portée / Étendue | Exemples |
| --- | --- | --- | --- |
| **PAN** | *Personal Area Network* | Quelques mètres (autour d'une personne) | Connexion Bluetooth entre un smartphone et une montre connectée ou des écouteurs. |
| **LAN** | *Local Area Network* | Quelques dizaines de mètres à un bâtiment | Réseau d'une salle d'informatique du lycée, réseau domestique, réseau d'une entreprise. |
| **WLAN** | *Wireless LAN* | Même portée qu'un LAN mais sans fil | Réseau Wi-Fi du lycée ou de la maison. |
| **MAN** | *Metropolitan Area Network* | À l'échelle d'une ville ou d'un campus | Réseau reliant plusieurs campus universitaires d'une même ville. |
| **WAN** | *Wide Area Network* | À l'échelle d'un pays, d'un continent, du monde | **Internet**, réseau d'une banque internationale. |

---

### 2. Les Architectures Logiques de Réseau

#### A. Architecture Client / Serveur

* **Principe :** Un ou plusieurs ordinateurs puissants et dédiés (**les serveurs**) fournissent des services ou des ressources à d'autres ordinateurs appelés **clients**.
* **Exemples de services :** Serveur Web (HTTP/HTTPS), Serveur de noms (DNS), Serveur de fichiers, Serveur de bases de données (MySQL).
* **Avantages :** Données centralisées, sécurité et sauvegardes faciles à gérer, gestion fine des accès.
* **Inconvénients :** Si le serveur tombe en panne, le service devient indisponible pour tous les clients ; coût élevé.

#### B. Architecture Poste à Poste (*Peer-to-Peer / P2P / Égal à égal*)

* **Principe :** Chaque ordinateur du réseau est à la fois client et serveur. Tous les postes ont des privilèges équivalents et partagent directement leurs ressources.
* **Avantages :** Facile et peu coûteux à mettre en place, pas de point de défaillance unique.
* **Inconvénients :** Sécurité décentralisée et difficile à administrer, performances variables.

---

## Chapitre 3 : Adressage et Paramétrage Réseau

Pour qu'un équipement puisse communiquer sur un réseau TCP/IP, il doit être correctement paramétré avec quatre informations fondamentales :

```
+-----------------------------------------------------------------------+
| PARAMÈTRES RÉSEAU INDISPENSABLES                                      |
| 1. Adresse IP           : 192.168.1.15                                |
| 2. Masque de sous-réseau : 255.255.255.0                              |
| 3. Passerelle par défaut : 192.168.1.1   (Adresse IP du Routeur)      |
| 4. Serveur DNS          : 192.168.1.1 / 8.8.8.8 (Résolution de noms)  |
+-----------------------------------------------------------------------+

```

### 1. L'Adresse Physique (Adresse MAC)

* **Définition :** Identifiant physique unique attribué en usine à la carte réseau (*Media Access Control*).
* **Format :** Codée sur **48 bits** (6 octets), généralement écrite en notation hexadécimale séparée par des deux-points ou des tirets.
* *Exemple :* `00:1A:2B:3C:4D:5E` (les 3 premiers octets identifient le constructeur, les 3 derniers identifient la carte).

---

### 2. L'Adresse Logique (Adresse IPv4)

* **Définition :** Adresse logique modifiable identifiant un équipement sur un réseau IP.
* **Format :** Codée sur **32 bits** (4 octets), représentée sous forme de 4 nombres décimaux séparés par des points (de 0 à 255).
* *Exemple :* `192.168.1.10`
* **Structure :** Une adresse IP se décompose en deux parties :

$$\text{Adresse IP} = \text{Partie Réseau (NetID)} + \text{Partie Hôte / Machine (HostID)}$$



---

### 3. Le Masque de Sous-Réseau (*Subnet Mask*)

* **Rôle :** Permet de délimiter avec précision où s'arrête la partie Réseau (*NetID*) et où commence la partie Hôte (*HostID*).
* *Exemple :* Si IP = `192.168.1.10` et Masque = `255.255.255.0` :
* Les trois premiers octets (`255.255.255`) indiquent le Réseau : `192.168.1.0`
* Le dernier octet (`0`) identifie la machine : `.10`


* **Adresses particulières dans un sous-réseau :**
* **Adresse du réseau :** Tous les bits de la partie hôte sont à 0 (ex. `192.168.1.0`). *Non attribuable à un poste.*
* **Adresse de diffusion (*Broadcast*) :** Tous les bits de la partie hôte sont à 1 / 255 (ex. `192.168.1.255`). Sert à envoyer un message à tous les postes du réseau. *Non attribuable à un poste.*



---

### 4. Adresses Privées vs Adresses Publiques

* **Adresses Privées (utilisées uniquement à l'intérieur d'un réseau local) :**
* Classe A : `10.0.0.0` à `10.255.255.255`
* Classe B : `172.16.0.0` à `172.31.255.255`
* Classe C : `192.168.0.0` à `192.168.255.255`


* **Adresses Publiques :** Uniques au monde, routables sur Internet (attribuées par les fournisseurs d'accès FAI).

---

### 5. Rôle de la Passerelle par Défaut et du DNS

* **Passerelle par défaut (*Default Gateway*) :** Adresse IP de l'interface locale du routeur. Lorsqu'un ordinateur veut envoyer un paquet vers une machine située **hors de son réseau local**, il l'envoie à la passerelle.
* **Serveur DNS (*Domain Name System*) :** Agit comme l'annuaire d'Internet. Il traduit un nom de domaine compréhensible par l'humain (ex. `www.education.tn`) en adresse IP numérique utilisable par la machine (ex. `196.203.241.10`).

---

### 6. Mode d'attribution de la configuration IP

* **Configuration Statique (Manuelle) :** L'administrateur saisit manuellement l'IP, le masque, la passerelle et le DNS sur chaque machine.
* **Configuration Dynamique (DHCP) :** Un serveur **DHCP** (*Dynamic Host Configuration Protocol*) attribue automatiquement et temporairement (bail) tous les paramètres réseau dès que l'équipement se connecte.

---

## Chapitre 4 : Sécurité du Réseau Local (Pare-feu et Listes d'Accès)

### 1. Le Pare-feu (*Firewall*)

Un pare-feu contrôle et filtre le trafic réseau en fonction d'un ensemble de règles prédéfinies :

* **Filtrage par adresse IP :** Autoriser ou bloquer les flux provenant d'adresses spécifiques.
* **Filtrage par port / protocole :** Bloquer les ports non utilisés pour éviter les intrusions (ex. autoriser le port HTTP `80` et HTTPS `443`, mais bloquer le port Telnet `23`).

### 2. Les Listes de Contrôle d'Accès (**ACL** - *Access Control Lists*)

Une ACL est une liste séquentielle de règles d'autorisation (**Permit**) ou de refus (**Deny**) appliquées aux interfaces d'un routeur, d'un commutateur ou d'un pare-feu.

```
Règle 1 : PERMIT IP 192.168.1.10 -> ANY (Autoriser le PC du professeur)
Règle 2 : DENY TCP ANY -> ANY PORT 80   (Bloquer l'accès Web pour tous les autres)
Règle 3 : DENY ANY -> ANY               (Refus implicite de tout le reste)

```

---

# PARTIE 2 : EXERCICES THÉORIQUES

---

## Exercice 1 : QCM d'évaluation (20 Questions)

*Pour chaque question, cochez la bonne réponse.*

1. **Un réseau informatique reliant des ordinateurs à l'échelle d'une salle de classe est un :**
* [ ] A. WAN.
* [ ] B. LAN.
* [ ] C. MAN.
* [ ] D. PAN.


2. **L'adresse physique gravée sur la carte réseau est appelée :**
* [ ] A. Adresse IP.
* [ ] B. Adresse URL.
* [ ] C. Adresse MAC.
* [ ] D. Port TCP.


3. **Quelle est la taille d'une adresse IPv4 standard ?**
* [ ] A. 16 bits.
* [ ] B. 32 bits (4 octets).
* [ ] C. 48 bits (6 octets).
* [ ] D. 128 bits.


4. **Quel équipement d'interconnexion permet de relier un réseau local (LAN) à Internet ?**
* [ ] A. Un concentrateur (Hub).
* [ ] B. Un commutateur (Switch).
* [ ] C. Un routeur (Passerelle).
* [ ] D. Une imprimante réseau.


5. **Quel protocole attribue automatiquement les adresses IP aux machines d'un réseau ?**
* [ ] A. DNS.
* [ ] B. HTTP.
* [ ] C. DHCP.
* [ ] D. FTP.


6. **Quel serveur traduit un nom de domaine (ex. `google.com`) en adresse IP ?**
* [ ] A. Le serveur DNS.
* [ ] B. Le serveur DHCP.
* [ ] C. Le serveur Web Apache.
* [ ] D. Le serveur MySQL.


7. **Laquelle des adresses suivantes est une adresse IPv4 privée de classe C ?**
* [ ] A. `8.8.8.8`
* [ ] B. `192.168.1.50`
* [ ] C. `300.1.2.3`
* [ ] D. `127.0.0.1`


8. **Dans une architecture Client / Serveur :**
* [ ] A. Tous les ordinateurs ont exactement les mêmes rôles et privilèges.
* [ ] B. Le serveur fournit des services et centralise les ressources pour les clients.
* [ ] C. Aucun câble réseau n'est nécessaire.
* [ ] D. Internet est obligatoire.


9. **Quelle est l'adresse de diffusion (*broadcast*) pour le réseau `192.168.10.0` avec le masque `255.255.255.0` ?**
* [ ] A. `192.168.10.0`
* [ ] B. `192.168.10.1`
* [ ] C. `192.168.10.255`
* [ ] D. `255.255.255.255`


10. **L'équipement central reliant tous les postes en topologie physique en étoile dans un LAN est :**
* [ ] A. Le commutateur (*Switch*).
* [ ] B. Le modem 56k.
* [ ] C. Le disque dur.
* [ ] D. La carte son.


11. **Quelle est la taille d'une adresse MAC ?**
* [ ] A. 32 bits.
* [ ] B. 48 bits (6 octets).
* [ ] C. 64 bits.
* [ ] D. 128 bits.


12. **Laquelle de ces notations représente une adresse MAC valide ?**
* [ ] A. `192.168.1.1`
* [ ] B. `00:1B:44:11:3A:B7`
* [ ] C. `ZZ:FF:12:34:56:78`
* [ ] D. `www.edunet.tn`


13. **Quelle commande permet de tester la connectivité réseau entre deux machines ?**
* [ ] A. `dir` ou `ls`
* [ ] B. `ping`
* [ ] C. `format`
* [ ] D. `mkdir`


14. **À quoi sert la passerelle par défaut (*Default Gateway*) ?**
* [ ] A. À éteindre le réseau.
* [ ] B. À acheminer les paquets vers les réseaux extérieurs au LAN.
* [ ] C. À stocker les mots de passe.
* [ ] D. À attribuer les adresses MAC.


15. **Quel est le connecteur standard utilisé à l'extrémité des câbles réseau en cuivre à paires torsadées ?**
* [ ] A. HDMI.
* [ ] B. USB Type-C.
* [ ] C. RJ45.
* [ ] D. VGA.


16. **Dans une liste de contrôle d'accès (ACL), la règle `DENY` signifie :**
* [ ] A. Autoriser le paquet à passer.
* [ ] B. Bloquer et rejeter le paquet.
* [ ] C. Dupliquer le paquet.
* [ ] D. Chiffrer le paquet.


17. **Quel port standard est utilisé par le protocole sécurisé HTTPS pour le web ?**
* [ ] A. 21
* [ ] B. 80
* [ ] C. 443
* [ ] D. 25


18. **Un réseau reliant deux téléphones via Bluetooth est classé comme un :**
* [ ] A. WAN.
* [ ] B. MAN.
* [ ] C. PAN.
* [ ] D. SAN.


19. **L'adresse IP `127.0.0.1` est appelée :**
* [ ] A. Adresse de broadcast.
* [ ] B. Adresse de boucle locale (*Localhost / Loopback*).
* [ ] C. Adresse de passerelle.
* [ ] D. Adresse MAC.


20. **Quel est le rôle du commutateur (*Switch*) par rapport au concentrateur (*Hub*) ?**
* [ ] A. Le switch diffuse les données à tout le monde aveuglément.
* [ ] B. Le switch dirige les trames uniquement vers le port de l'hôte destinataire grâce à sa table MAC.
* [ ] C. Le switch ralentit le réseau.
* [ ] D. Le switch remplace le serveur Web.



---

### Corrigé du QCM

1: **B** | 2: **C** | 3: **B** | 4: **C** | 5: **C** | 6: **A** | 7: **B** | 8: **B** | 9: **C** | 10: **A** | 11: **B** | 12: **B** | 13: **B** | 14: **B** | 15: **C** | 16: **B** | 17: **C** | 18: **C** | 19: **B** | 20: **B**

---

## Exercice 2 : Exercices d'association ("Relier par une flèche")

### Association A : Équipements et Rôles

Reliez chaque équipement réseau de la **Colonne A** à sa fonction principale dans la **Colonne B** :

| Colonne A (Équipement / Protocole) |  | Colonne B (Fonction principale) |
| --- | --- | --- |
| **1. Commutateur (*Switch*)** | • | **a.** Traduit les noms de domaine en adresses IP. |
| **2. Routeur** | • | **b.** Attribue automatiquement la configuration IP aux hôtes. |
| **3. Serveur DNS** | • | **c.** Interconnecte des machines au sein d'un même réseau local (LAN). |
| **4. Serveur DHCP** | • | **d.** Achemine les paquets entre différents réseaux (interconnexion LAN/WAN). |
| **5. Pare-feu (*Firewall*)** | • | **e.** Filtre les flux réseau selon des règles de sécurité (IP, ports). |

*Réponse attendue :* **1 $\rightarrow$ c**, **2 $\rightarrow$ d**, **3 $\rightarrow$ a**, **4 $\rightarrow$ b**, **5 $\rightarrow$ e**.

---

### Association B : Classification des Réseaux

Reliez chaque étendue de réseau à la situation correspondante :

| Colonne A (Type de réseau) |  | Colonne B (Exemple d'application) |
| --- | --- | --- |
| **1. PAN** | • | **a.** Réseau interconnectant les distributeurs de billets d'une banque dans tout le pays. |
| **2. LAN** | • | **b.** Connexion sans fil entre une montre connectée et un smartphone. |
| **3. MAN** | • | **c.** Réseau reliant les ordinateurs de la salle d'informatique du lycée. |
| **4. WAN** | • | **d.** Réseau de caméras de surveillance reliant les différents commissariats d'une grande ville. |

*Réponse attendue :* **1 $\rightarrow$ b**, **2 $\rightarrow$ c**, **3 $\rightarrow$ d**, **4 $\rightarrow$ a**.

---

## Exercice 3 : Interprétation et Calculs d'Adressage IP

Soit un ordinateur d'une salle de classe avec la configuration réseau suivante :

* **Adresse IPv4 :** `192.168.20.45`
* **Masque de sous-réseau :** `255.255.255.0`
* **Passerelle par défaut :** `192.168.20.1`
* **Serveur DNS :** `192.168.20.1`

```
Adresse IP   : 192 . 168 . 20  .  45
Masque       : 255 . 255 . 255 .   0
               [--- Réseau --]   [Hôte]

```

**Questions :**

1. Quelle est l'**adresse du réseau** auquel appartient cet ordinateur ?
2. Quelle est l'**adresse de diffusion (*broadcast*)** de ce réseau ?
3. Combien de machines hôtes au maximum peut-on connecter sur ce réseau ?
4. Une seconde machine possède l'adresse `192.168.30.12` avec le même masque.
* Peut-elle communiquer directement avec le premier ordinateur sans passer par un routeur ? Justifiez.


5. L'adresse `192.168.20.255` peut-elle être attribuée à une imprimante ? Pourquoi ?

*Éléments de réponse :*

1. **Adresse réseau :** `192.168.20.0` (les trois premiers octets correspondent au masque `255.255.255`, le dernier est mis à `0`).
2. **Adresse de diffusion :** `192.168.20.255` (le dernier octet d'hôte est mis à `255`).
3. Plage d'adresses utilisables : de `192.168.20.1` à `192.168.20.254`, soit $256 - 2 = \mathbf{254\text{ machines}}$.
4. **Non**, car la partie réseau de la deuxième machine est `192.168.30.0`, ce qui est différent de `192.168.20.0`. Elles appartiennent à deux réseaux distincts et ont besoin d'un **routeur** pour communiquer.
5. **Non**, car `192.168.20.255` est réservée comme adresse de diffusion (*broadcast*) pour ce sous-réseau.

---

## Exercice 4 : Vrai / Faux avec Justification

Indiquez si chaque proposition est **Vraie** ou **Fausse**, puis justifiez.

1. **Affirmation 1 :** L'adresse MAC d'un ordinateur change automatiquement lorsqu'il change de réseau Wi-Fi.
* *Réponse :* **Faux**. L'adresse MAC est une adresse physique gravée en usine dans le matériel ; c'est l'adresse IP qui change selon le réseau.


2. **Affirmation 2 :** Dans un réseau Poste à Poste (P2P), la panne d'un ordinateur empêche tous les autres de fonctionner.
* *Réponse :* **Faux**. En P2P, il n'y a pas de serveur centralisé : si un poste tombe en panne, les autres continuent de communiquer entre eux.


3. **Affirmation 3 :** Le protocole DNS sert à attribuer automatiquement les adresses IP aux clients.
* *Réponse :* **Faux**. C'est le rôle du serveur **DHCP**. Le DNS sert à traduire les noms d'hôtes en adresses IP.


4. **Affirmation 4 :** Une adresse IP privée de classe C (ex. `192.168.1.10`) ne peut pas être routée directement sur Internet.
* *Réponse :* **Vrai**. Les plages privées sont réservées pour les réseaux locaux internes et ne sont pas routables sur Internet public (nécessitent la translation NAT sur le routeur).


5. **Affirmation 5 :** Le commutateur (*switch*) utilise les adresses IP pour acheminer les données au sein du LAN.
* *Réponse :* **Faux**. Le commutateur travaille au niveau 2 et utilise les **adresses MAC** (table CAM). C'est le routeur qui utilise les adresses IP.



---

## Exercice 5 : Analyse de Scénario et Diagnostic d'Incident

Un élève allume son ordinateur au laboratoire informatique et constate qu'il n'a pas accès au site de son lycée (`www.lycee.tn`).
Il exécute plusieurs commandes dans l'invite de commandes :

```cmd
C:\> ping 127.0.0.1
Réponse de 127.0.0.1 : octets=32 temps<1ms TTL=128 (4 reçus, 0 perdu)

C:\> ping 192.168.1.1
Réponse de 192.168.1.1 : octets=32 temps=2ms TTL=64 (4 reçus, 0 perdu)

C:\> ping 196.203.241.10
Réponse de 196.203.241.10 : octets=32 temps=15ms TTL=54 (4 reçus, 0 perdu)

C:\> ping www.lycee.tn
La requête Ping n'a pas pu trouver l'hôte www.lycee.tn. Vérifiez le nom et réessayez.

```

**Questions :**

1. Que permet de tester la commande `ping 127.0.0.1` ? Le résultat est-il correct ?
2. L'ordinateur de l'élève parvient-il à communiquer avec sa passerelle locale (`192.168.1.1`) ?
3. Pourquoi le ping vers l'adresse IP `196.203.241.10` réussit-il alors que le ping vers `www.lycee.tn` échoue ?
4. Quel est le composant / service réseau défaillant ou mal configuré sur ce poste ?

*Éléments de réponse :*

1. Elle teste la **boucle locale (*loopback*)**, c'est-à-dire le bon fonctionnement de la pile logicielle TCP/IP de la carte réseau. Le résultat est parfait (0 % de perte).
2. **Oui**, le ping vers `192.168.1.1` répond en 2 ms sans perte.
3. L'ordinateur a bien accès à Internet via les adresses IP numériques, mais il est incapable d'associer le nom alphabétique `www.lycee.tn` à son adresse IP correspondante.
4. Le service **DNS** est mal configuré (serveur DNS injoignable, adresse DNS erronée ou absente dans la configuration IP).

---

# PARTIE 3 : ATELIERS PRATIQUES (SERVICES ET OUTILS RÉSEAU)

---

## Atelier Pratique 1 : Configuration IP Manuelle et Test de Connectivité en LAN

* **Objectif :** Paramétrer deux ordinateurs (ou deux machines virtuelles) en réseau local et tester leur connectivité.

```
+---------------------------------+             +---------------------------------+
|          POSTE A (PC1)          |             |          POSTE B (PC2)          |
| IP      : 192.168.10.10         |             | IP      : 192.168.10.20         |
| Masque  : 255.255.255.0         |<----------->| Masque  : 255.255.255.0         |
| Passerelle : 192.168.10.1       |   (Câble /  | Passerelle : 192.168.10.1       |
| DNS     : 8.8.8.8               |   Switch)   | DNS     : 8.8.8.8               |
+---------------------------------+             +---------------------------------+

```

### Étapes de réalisation (sous Windows) :

1. Ouvrir le panneau *Connexions réseau* (`ncpa.cpl`).
2. Clic droit sur la carte *Ethernet* (ou *Wi-Fi*) > *Propriétés*.
3. Sélectionner *Protocole Internet version 4 (TCP/IPv4)* > *Propriétés*.
4. Configurer le **Poste A** :
* Cocher *Utiliser l'adresse IP suivante* :
* Adresse IP : `192.168.10.10`
* Masque de sous-réseau : `255.255.255.0`
* Passerelle par défaut : `192.168.10.1`
* Serveur DNS préféré : `8.8.8.8`




5. Configurer le **Poste B** avec l'adresse IP `192.168.10.20` et le même masque.
6. **Vérification :** Depuis le Poste A, ouvrir l'invite de commande (`cmd`) et exécuter :
```cmd
ping 192.168.10.20

```


*(Vérifier la réception des 4 paquets avec 0 % de perte).*

---

## Atelier Pratique 2 : Boîte à Outils de Diagnostic Réseau en Ligne de Commande (CLI)

* **Objectif :** Maîtriser les commandes essentielles de diagnostic réseau sous Windows et Linux.

| Commande Windows | Commande Linux | Description et Utilisation |
| --- | --- | --- |
| `ipconfig /all` | `ip a` ou `ifconfig` | Affiche l'adresse IP, le masque, l'adresse MAC, la passerelle et le serveur DNS. |
| `ping <cible>` | `ping -c 4 <cible>` | Envoie des paquets ICMP Echo Request pour mesurer le temps de réponse et tester la joignabilité. |
| `tracert <cible>` | `traceroute <cible>` | Affiche la liste de tous les routeurs intermédiaires (sauts / *hops*) franchis jusqu'à la destination. |
| `nslookup <domaine>` | `nslookup <domaine>` / `dig` | Interroge le serveur DNS pour obtenir l'adresse IP associée à un nom de domaine. |
| `netstat -an` | `ss -tuln` | Affiche la liste des connexions actives et des ports ouverts en écoute sur la machine. |
| `arp -a` | `ip neigh` / `arp -a` | Affiche la table de correspondance locale entre adresses IP et adresses physiques MAC. |

### Travail guidé pour l'élève :

1. Identifier l'adresse MAC de votre propre carte réseau :
```cmd
getmac

```


2. Trouver l'adresse IP du serveur hébergeant le site du ministère de l'éducation :
```cmd
nslookup www.education.tn

```


3. Tracer la route vers un serveur public et compter le nombre de routeurs traversés :
```cmd
tracert 8.8.8.8

```



---

## Atelier Pratique 3 : Simulation d'un Réseau Local avec Cisco Packet Tracer

* **Objectif :** Concevoir une topologie réseau en étoile, paramétrer les services et observer le trafic de paquets.

```
       +-----------------------+
       |   SERVEUR WEB / DNS   |
       |   IP: 192.168.1.100   |
       +-----------------------+
                   |
       +-----------------------+
       |     COMMUTATEUR       |
       |    (Switch 2960)      |
       +-----------------------+
        /          |          \
       /           |           \
+------------+ +------------+ +------------+
|    PC-1    | |    PC-2    | |    PC-3    |
| .1.10      | | .1.20      | | .1.30      |
+------------+ +------------+ +------------+

```

### Étapes de réalisation :

1. **Création de la topologie :**
* Placer un **Switch 2960**, 3 ordinateurs (**PC-1, PC-2, PC-3**) et un **Serveur générique**.
* Relier chaque PC et le serveur au commutateur à l'aide de câbles droits (*Copper Straight-Through*).


2. **Attribution des adresses IP :**
* PC-1 : `192.168.1.10` / `255.255.255.0`
* PC-2 : `192.168.1.20` / `255.255.255.0`
* PC-3 : `192.168.1.30` / `255.255.255.0`
* Serveur : `192.168.1.100` / `255.255.255.0`


3. **Activation du service Web sur le Serveur :**
* Dans l'onglet *Services > HTTP*, vérifier que le service est activé (*ON*) et éditer le fichier `index.html` pour y écrire : `<h1>Bienvenue sur le réseau 3SI !</h1>`.


4. **Test Client/Serveur :**
* Depuis le navigateur web (*Web Browser*) de PC-1, saisir l'URL `[http://192.168.1.100](http://192.168.1.100)` et valider l'affichage de la page.



---

## Atelier Pratique 4 : Déploiement d'un Serveur Web Local Léger (Client / Serveur)

* **Objectif :** Mettre en pratique l'architecture Client/Serveur en lançant un serveur HTTP local et en y accédant depuis une autre machine du réseau local.

### 1. Sur la machine "Serveur" (ex. sous Python) :

1. Créer un dossier nommé `SiteLocal` sur le Bureau et y placer un fichier `index.html` :
```html
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>Serveur 3SI</title></head>
<body>
    <h1>Serveur Web Local - Section 3ème SI</h1>
    <p>Ce document est hébergé sur le serveur local.</p>
</body>
</html>

```


2. Ouvrir un terminal dans ce dossier et lancer le serveur HTTP intégré de Python :
```bash
python -m http.server 8080

```


*(Le terminal indique : `Serving HTTP on 0.0.0.0 port 8080 ...`)*.
3. Récupérer l'adresse IP locale du serveur avec `ipconfig` (ex. `192.168.1.55`).

### 2. Sur la machine "Client" :

1. Ouvrir un navigateur Web.
2. Saisir dans la barre d'adresse :
```text
http://192.168.1.55:8080

```


3. Constater la transmission et l'affichage de la page web fournie par le serveur local.

---

## Atelier Pratique 5 : Filtrage Réseau et Sécurité par Liste d'Accès / Pare-feu

* **Objectif :** Créer une règle de filtrage pour bloquer les requêtes ICMP (`ping`) ou l'accès à un port réseau spécifique.

### Manipulation sous Windows (Blocage des pings entrants) :

1. Ouvrir le *Pare-feu Windows Defender avec fonctions avancées de sécurité* (`wf.msc`).
2. Cliquer sur **Règles de trafic entrant** > **Nouvelle règle...**
3. Choisir le type de règle : **Personnalisée**.
4. Dans le volet *Protocole et ports* :
* Type de protocole : **ICMPv4**.


5. Dans le volet *Action* : Sélectionner **Bloquer la connexion**.
6. Nommer la règle : `Blocage_Ping_Entrant_ICMP`.
7. **Test pratique :**
* Demander à une autre machine du réseau d'exécuter `ping <Votre_IP>`.
* *Résultat attendu :* La requête renvoie `Délai d'attente de la demande dépassé`, confirmant que le pare-feu filtre les paquets de test.