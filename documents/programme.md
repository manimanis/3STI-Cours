### 1. Domaine : Systèmes, Technologies et Internet

#### A. Objets connectés et systèmes programmables (IoT)

* **Concepts fondamentaux :** Définition d'un objet connecté, composants matériels essentiels (entrées/sorties, unité de traitement, supports de stockage, moyens de communication).
* **Programmation et interaction :**
* Écriture de programmes en **MicroPython** ou **Arduino** pour interagir avec le matériel.
* Téléversement et exécution sur carte **ESP32**.
* Utilisation recommandée de capteurs (température/humidité, luminosité, obstacle) et d'actionneurs (LED, servomoteur, moteur pas à pas, buzzer).


* **Communication réseau :** Configuration de la communication et échange de données au sein d'un réseau personnel ou local (PAN/LAN).

#### B. Systèmes d'exploitation (SE)

* **Concepts et typologie :** Définition et rôle d'un système d'exploitation ; identification des différents types :
* SE pour PC (Windows, Linux, macOS — propriétaires et libres).
* SE pour mobiles (Android, iOS).
* SE embarqués (WatchOS, tvOS, QNX, etc.).


* **Déploiement et sécurisation :** Installation, configuration et mise à jour d'un SE (notamment via des machines virtuelles comme VMware) ; protection d'un ordinateur à l'aide de logiciels de sécurité (antivirus, etc.).

#### C. Réseaux informatiques

* **Notions de base :** Définition d'un réseau, architectures réseau (*Client/Serveur* et *Poste à poste / Peer-to-Peer*).
* **Classification :** Réseaux selon leur étendue géographique (LAN, MAN, WAN).
* **Configuration et adressage :** Paramétrage des composants réseau (adresse IP, masque de sous-réseau, serveurs DNS, adresse MAC).
* **Sécurité locale :** Configuration de base du pare-feu et des listes d'accès (ACL) pour sécuriser les postes de travail.

#### D. Développement Web et Interactivité

* **HTML5 (Création et structuration de pages web) :**
* *Éléments d'en-tête :* `<title>`, `<meta>`, `<style>`, `<link>`, `<script>`.
* *Conteneurs et intégration :* `<div>`, `<span>`, `<iframe>`.
* *Balises sémantiques :* `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`.
* *Texte, médias et compléments :* `<address>`, `<cite>`, `<output>`, `<details>`, `<summary>`, `<figure>`, `<figcaption>`, `<source>`, `<mark>`, `<img>`, `<audio>`, `<video>`, etc.
* *Formulaires :* Création et champs d'entrée (`text`, `email`, `tel`, `password`, `number`, `date`, `time`, `range`, `checkbox`, `radio`, `button`, `submit`, `reset`, `<textarea>`, `<select>`, `<option>`).
* *Événements :* `onload`, `onclick`, `onfocus`, `onblur`, `oninput`, `onchange`.


* **CSS3 (Mise en forme et styles) :**
* *Sélecteurs :* Universel (`*`), de type/élément, identifiant (`#id`), classe (`.class`), groupe, et combiné (`element.class`).
* *Mise en page et boîte :* `width`, `height`, `margin`, `padding`, `display`, `position` (*absolute, relative, fixed, static, sticky*), `float`, `box-shadow`, `overflow`, `opacity`, coordonnées (`top`, `bottom`, `left`, `right`).
* *Mise en forme du contenu :* Propriétés de texte, d'arrière-plan (`background`), de bordures (`border-radius`, etc.), de tableaux et de listes.
* *Transitions et animations :* Effets de transition (`transition`) et animations basiques (`@keyframes`, `animation`).


* **JavaScript (Interactivité côté client) :**
* Emplacement et liaison du script (intégré ou fichier externe `.js`).
* Instructions d'entrée/sortie : `prompt()`, `alert()`, `document.write()`, propriété `innerHTML`.
* Manipulation du DOM : Accès aux éléments par identifiant (`document.getElementById()`).
* Variables et constantes : Déclaration (`let`, `const`), typage et portée (locale / globale).
* Types et objets standards : `String`, `Number`, `Boolean`, `Array`, `Date`, `Math`.
* Structures de contrôle : Conditionnelles (`if`, `else`, `else if`, `switch`) et itératives (`for`, `while`, `do...while`).
* Fonctions / Modules : Déclaration, passage de paramètres et appel.


* **Validation :** Utilisation des outils de validation HTML5 et CSS3 pour détecter et corriger les erreurs.

---

### 2. Domaine : Gestion de Données (Bases de Données Relationnelles - BDR)

#### A. Concepts fondamentaux des BDR

* Définition et utilité d'une base de données relationnelle et d'un SGBDR (MySQL).
* Structure relationnelle : Table, enregistrement (ligne), champ (colonne), relation (1:1, 1:N, N:N).
* Conventions de représentation : Clé primaire soulignée, clé étrangère suivie du symbole `#`.
* Contraintes d'intégrité : De domaine, de table (clé primaire, unicité) et référentielle (`NOT NULL`, `DEFAULT`, `CHECK`, `PRIMARY KEY`, `UNIQUE`, `FOREIGN KEY`, `REFERENCES`, `ON UPDATE/DELETE CASCADE`).

#### B. Manipulation de la structure (SQL - DDL)

* Création et suppression de bases de données : `CREATE DATABASE`, `DROP DATABASE`.
* Création, modification et suppression de tables :
* `CREATE TABLE` (avec spécification des types de données : `INT`, `DECIMAL`, `CHAR`, `VARCHAR`, `TEXT`, `DATE`, `TIME`, `DATETIME`).
* `ALTER TABLE` (`ADD`, `DROP`, `ALTER`/`MODIFY`, `RENAME`/`CHANGE`, `ADD/DROP CONSTRAINT`, `ENABLE/DISABLE CONSTRAINT`).
* `DROP TABLE`.



#### C. Manipulation et interrogation des données (SQL - DML)

* **Insertion :** `INSERT INTO ... VALUES ...`
* **Mise à jour :** `UPDATE ... SET ... [WHERE ...]`
* **Suppression :** `DELETE FROM ... [WHERE ...]`
* **Consultation simple :** `SELECT ... FROM ... [WHERE ...] [ORDER BY ...]` (requêtes simples mono-table avec opérateurs de comparaison, logiques `AND`/`OR`/`NOT`, `BETWEEN`, `LIKE`, `IN`, `IS NULL`, et fonctions sur dates `DATE()`, `DAY()`, `MONTH()`, `YEAR()`, `NOW()`, etc.).

---

### Remarques sur les délimitations avec la 4ème année :

* **Non abordés en 3ème SI (réservés à la 4ème SI) :**
* Le langage **PHP** (scripts dynamiques, variables superglobales `$_GET`/`$_POST`, connexion MySQL).
* Les requêtes SQL avancées : jointures multi-tables, requêtes imbriquées, regroupements (`GROUP BY`, `HAVING`) et fonctions d'agrégation (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`).
* Les sélecteurs d'attributs/d'états CSS avancés et transformations 2D/3D (`transform`).
