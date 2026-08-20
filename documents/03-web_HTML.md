# PARTIE I — LE COURS

---

## Chapitre 1 : Architecture Fondamentale & Éléments d'En-tête

### 1.1 Structure de base d'un document HTML5

Un document HTML5 est un fichier texte balisé dont l'arborescence minimale respecte la norme suivante :

```html
<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8">
    <meta name="description" content="Cours HTML5 pour 3e SI">
    <meta name="author" content="Professeur STI">
    <title>Titre de l'onglet</title>
    <link rel="stylesheet" href="style.css" type="text/css">
    <script src="script.js" type="text/javascript"></script>
  </head>
  <body>
    <!-- Contenu visible de la page -->
  </body>
</html>

```

* **`<!DOCTYPE html>`** : Indique au navigateur qu'il s'agit d'un document conforme au standard HTML5.
* **`<html lang="...">`** : Racine de l'arbre DOM. L'attribut `lang` précise la langue principale (`fr`, `ar`, `en`).
* **`<head>`** : Conteneur des métadonnées (non visibles directement dans la page).
* **`<body>`** : Conteneur de tous les éléments visibles par l'utilisateur.

### 1.2 Éléments de l'en-tête (`<head>`)

* **`<meta>`** : Renseigne les métadonnées.
* `charset="UTF-8"` : Précise l'encodage des caractères (support des accents, caractères arabes, symboles).
* `name="..." content="..."` : Informations pour les moteurs de recherche et navigateurs.


* **`<title>`** : Définit le titre de la page affiché dans la barre de titre ou l'onglet du navigateur.
* **`<link>`** : Relie le document à une ressource externe (feuille de style CSS).
* Attributs : `href="style.css"`, `rel="stylesheet"`, `type="text/css"`.


* **`<script>`** : Intègre ou référence un script JavaScript côté client.
* Attributs : `src="fichier.js"`, `type="text/javascript"`.


* **`<style>`** : Permet de définir des règles CSS internes au document (`type="text/css"`, `media="all"`).

### 1.3 Attributs globaux (applicables à toutes les balises)

* **`id`** : Identifiant unique d'un élément dans toute la page (ex: `<div id="menu-principal">`).
* **`class`** : Nom de classe pour regrouper plusieurs éléments sous un même style (ex: `<p class="alerte">`).
* **`title`** : Infobulle contextuelle affichée au survol de la souris.
* **`hidden`** : Masque l'élément à l'affichage (`hidden="hidden"` ou simplement `hidden`).
* **`lang`** : Spécifie la langue d'un élément spécifique.
* **`style`** : Applique un style CSS en ligne (*inline*).

---

## Chapitre 2 : Structuration Sémantique & Organisation du Contenu

Le HTML5 introduit des balises dites **sémantiques** qui donnent du sens aux différentes régions du document.

```
+-------------------------------------------------------------+
|                         <header>                            |
|             (Logo, Titre, Bannière du site)                 |
+-------------------------------------------------------------+
|                          <nav>                              |
|                   (Menu de navigation)                      |
+-------------------------------------------------------------+
|                            <main>                           |
|  +---------------------------------------+  +-------------+ |
|  |              <section>                |  |   <aside>   | |
|  |  +---------------------------------+  |  |             | |
|  |  |           <article>             |  |  |   Barre     | |
|  |  |  (Contenu autonome, actualité)  |  |  |  latérale   | |
|  |  +---------------------------------+  |  |  ou encart  | |
|  |  |           <article>             |  |  | complément- | |
|  |  +---------------------------------+  |  |   taire     | |
|  |                                       |  |             | |
|  +---------------------------------------+  +-------------+ |
+-------------------------------------------------------------+
|                         <footer>                            |
|        (Copyright, mentions légales, liens de contact)      |
+-------------------------------------------------------------+

```

### 2.1 Les balises sémantiques de disposition

* **`<header>`** : En-tête de page ou en-tête d'une section/article.
* **`<nav>`** : Conteneur regroupant les liens principaux de navigation.
* **`<main>`** : Contenu central et unique du document (interdit d'en avoir plus d'un par page).
* **`<section>`** : Regroupement thématique générique de contenu.
* **`<article>`** : Entité de contenu complète, autonome et réutilisable indépendamment (ex: un article de blog, une annonce, une fiche produit).
* **`<aside>`** : Contenu indirectement lié au contenu principal (barre latérale, liens connexes, glossaire).
* **`<footer>`** : Pied de page (coordonnées, mentions légales, crédits).

---

## Chapitre 3 : Balisage Textuel, Citations & Conteneurs

### 3.1 Niveaux de titres et paragraphes

* **`<h1>` à `<h6>**` : Titres hiérarchiques du niveau 1 (le plus important) au niveau 6.
* **`<p>`** : Définit un paragraphe de texte.
* **`<br>`** : Saut de ligne forcé (balise orpheline/auto-fermante).
* **`<hr>`** : Ligne horizontale de rupture thématique.

### 3.2 Formatage et sémantique textuelle

* **`<strong>`** : Texte de forte importance (affiché en gras).
* **`<em>`** : Texte mis en emphase / accentué (affiché en italique).
* **`<u>`** : Texte souligné.
* **`<mark>`** : Texte surligné / mis en évidence visuelle.
* **`<sup>`** : Texte mis en exposant ($x^2 \rightarrow$ `x<sup>2</sup>`).
* **`<sub>`** : Texte mis en indice ($H_2O \rightarrow$ `H<sub>2</sub>O`).

### 3.3 Balises de citation, adresses et détails

* **`<address>`** : Informations de contact de l'auteur ou de l'administrateur de la page (adresse postale, email, téléphone).
* **`<cite>`** : Titre ou référence d'une œuvre (livre, film, tableau, document).
* **`<output>`** : Conteneur destiné à recevoir et afficher la valeur résultant d'un calcul utilisateur ou d'un script.
* **`<details>` et `<summary>**` : Bloc repliable interactif natif sans code JavaScript :
```html
<details>
  <summary>Cliquez pour afficher les prérequis</summary>
  <p>Connaissances de base en informatique et logique binaire.</p>
</details>

```


*(L'attribut `open` permet de garder le bloc ouvert par défaut).*

### 3.4 Conteneurs génériques et cadres

* **`<div>`** : Conteneur générique de type **bloc** (génère un retour à la ligne avant et après).
* **`<span>`** : Conteneur générique de type **en ligne** (*inline*, sans retour à la ligne).
* **`<iframe>`** : Cadre d'intégration d'un document web externe.
* Attributs : `src="url_cible"`, `name="nom_cadre"`, `width="600"`, `height="400"`.



---

## Chapitre 4 : Listes & Tableaux de Données

### 4.1 Les listes

* **Liste non ordonnée (à puces) :**
```html
<ul>
  <li>Processeur</li>
  <li>Mémoire RAM</li>
</ul>

```


* **Liste ordonnée (numérotée) :**
* Attributs de `<ol>` :
* `type` : Type de numérotation (`1`, `a`, `A`, `i`, `I`).
* `start` : Valeur de départ (ex: `start="5"`).
* `reversed` : Décompte inversé (ordre décroissant).




```html
<ol type="A" start="3">
  <li>Étape 1</li>
  <li>Étape 2</li>
</ol>

```



### 4.2 Les tableaux structurés

Un tableau complet doit être structuré de manière sémantique :

* **`<table>`** : Conteneur principal du tableau.
* **`<caption>`** : Titre ou légende explicative du tableau (placé juste après `<table>`).
* **`<thead>`** : En-tête du tableau contenant la/les ligne(s) d'en-tête.
* **`<tbody>`** : Corps principal contenant les lignes de données.
* **`<tfoot>`** : Pied de tableau (synthèse, total, moyennes).
* **`<tr>`** : Ligne du tableau (*Table Row*).
* **`<th>`** : Cellule d'en-tête (*Table Header* — texte centré et en gras par défaut).
* **`<td>`** : Cellule de données standard (*Table Data*).

```html
<table>
  <caption>Relevé des notes de STI</caption>
  <thead>
    <tr>
      <th>Discipline</th>
      <th>Coefficient</th>
      <th>Note</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Algorithmique</td>
      <td>1.5</td>
      <td>16.50</td>
    </tr>
    <tr>
      <td>Systèmes & Réseaux</td>
      <td>1.5</td>
      <td>15.00</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <td>Moyenne STI</td>
      <td>3.0</td>
      <td>15.75</td>
    </tr>
  </tfoot>
</table>

```

---

## Chapitre 5 : Multimédia, Intégration Externe & Liens

### 5.1 Images et figures légendées

* **`<img>`** : Insertion d'une image (balise orpheline).
* Attributs : `src="chemin/image.png"`, `alt="Description textuelle obligatoire"`, `title="Infobulle"`.


* **`<figure>` et `<figcaption>**` : Conteneur multimédia sémantique accompagné d'une légende :
```html
<figure>
  <img src="images/carte-esp32.jpg" alt="Carte microcontrôleur ESP32">
  <figcaption>Fig 1. Carte ESP32 avec module Wi-Fi et Bluetooth.</figcaption>
</figure>

```



### 5.2 Lecteurs Audio et Vidéo

* **Balise `<audio>**` : Intègre un lecteur sonore.
* Attributs : `controls` (affiche la barre de lecture), `src` (source du fichier).


* **Balise `<video>**` : Intègre un lecteur vidéo.
* Attributs : `controls`, `src`, `width="480"`, `height="320"`.


* **Balise `<source>**` : Permet de fournir plusieurs formats de fichiers multimédias pour assurer la compatibilité entre navigateurs :
```html
<video controls width="640" height="360">
  <source src="videos/tutoriel.mp4" type="video/mp4">
  <source src="videos/tutoriel.webm" type="video/webm">
  Votre navigateur ne prend pas en charge la lecture de vidéos HTML5.
</video>

```



### 5.3 Liens hypertextes (`<a>`)

* **Attributs :**
* `href` : Cible du lien (URL absolue, relative, ancre locale `#id`, adresse email `mailto:`).
* `target` : Destination d'ouverture du lien :
* `_blank` : Ouvre le lien dans un nouvel onglet/fenêtre.
* `_self` : Ouvre le lien dans le même cadre/onglet (valeur par défaut).
* `_parent` : Ouvre dans le cadre parent.
* `_top` : Ouvre dans la totalité de la fenêtre du navigateur.
* `"nom_iframe"` : Ouvre la cible directement à l'intérieur de l'iframe ayant `name="nom_iframe"`.





---

## Chapitre 6 : Conception de Formulaires Interactifs

Un formulaire permet de collecter les saisies utilisateur pour les traiter côté client (JavaScript) ou les transmettre à un serveur.

### 6.1 Structure du formulaire

* **`<form>`** : Conteneur du formulaire.
* `action` : URL ou script de destination des données (ex: `traitement.php`).
* `method` : Méthode de transmission HTTP :
* `get` : Données visibles transmises dans l'URL (requêtes courtes, non confidentielles).
* `post` : Données encapsulées dans le corps de la requête HTTP (sécurisé, données volumineuses).


* `target` : Cible d'affichage de la réponse (`_blank`, `_self`, etc.).


* **`<fieldset>`** : Regroupe visuellement un ensemble de champs associés.
* **`<legend>`** : Titre/légende du `<fieldset>`.
* **`<label>`** : Libellé textuel associé à un champ. Lié au champ via l'attribut `for="id_du_champ"`.

### 6.2 Les types de champs `<input>` au programme de 3ᵉ SI

| Type | Rôle | Attributs spécifiques |
| --- | --- | --- |
| `text` | Saisie d'une ligne de texte standard | `maxlength`, `placeholder`, `size` |
| `password` | Mot de passe masqué par des puces | `maxlength`, `placeholder` |
| `email` | Adresse email avec validation de syntaxe | `placeholder` |
| `tel` | Numéro de téléphone | `placeholder` |
| `number` | Valeur numérique | `min`, `max`, `step`, `value` |
| `range` | Curseur / jauge de sélection numérique | `min`, `max`, `step`, `value` |
| `date` | Sélecteur de date (calendrier) | `min`, `max`, `value` |
| `time` | Sélecteur d'heure | `min`, `max`, `value` |
| `checkbox` | Case à cocher (choix multiple possible) | `checked` |
| `radio` | Bouton radio (choix exclusif parmi un groupe ayant le même `name`) | `checked` |
| `submit` | Bouton de soumission du formulaire | `value` |
| `reset` | Bouton de réinitialisation des champs | `value` |
| `button` | Bouton générique pour actions de script | `value` |

### 6.3 Attributs génériques et contraintes de saisie

* `name` : Nom de la variable transmise lors de l'envoi du formulaire.
* `id` : Identifiant unique de l'élément dans la page (utilisé pour les labels, CSS et JS).
* `value` : Valeur initiale ou texte affiché sur un bouton.
* `placeholder` : Texte d'indication en filigrane disparaissant à la saisie.
* `required` : Rend la saisie du champ obligatoire avant soumission.
* `readonly` : Rend le champ en lecture seule (non modifiable, mais envoyé avec le formulaire).
* `disabled` : Désactive complètement le champ (non modifiable et non envoyé).

### 6.4 Zones multilignes et listes de sélection

* **`<textarea>`** : Zone de saisie de texte multilignes.
* Attributs : `id`, `name`, `rows` (nombre de lignes), `cols` (nombre de colonnes), `placeholder`, `maxlength`, `required`, `readonly`, `disabled`.


* **`<select>` et `<option>**` : Liste déroulante.
* Attributs de `<select>` : `id`, `name`, `size` (nombre d'éléments visibles), `disabled`.
* Attributs de `<option>` : `value` (valeur envoyée), `selected` (option sélectionnée par défaut).



```html
<form action="inscription.php" method="post">
  <fieldset>
    <legend>Informations Personnelles</legend>

    <p>
      <label for="nom">Nom & Prénom :</label>
      <input type="text" id="nom" name="nom" placeholder="Ex: Mohamed Ben Ali" required>
    </p>

    <p>
      <label for="mel">Adresse E-mail :</label>
      <input type="email" id="mel" name="mel" required>
    </p>

    <p>
      <label for="mdp">Mot de passe :</label>
      <input type="password" id="mdp" name="mdp" required>
    </p>

    <p>
      <label for="dn">Date de naissance :</label>
      <input type="date" id="dn" name="dn">
    </p>

    <p>
      Genre :
      <input type="radio" id="homme" name="genre" value="H" checked>
      <label for="homme">Homme</label>
      <input type="radio" id="femme" name="genre" value="F">
      <label for="femme">Femme</label>
    </p>

    <p>
      <label for="section">Section :</label>
      <select id="section" name="section">
        <option value="SI" selected>Sciences de l'Informatique</option>
        <option value="M">Mathématiques</option>
        <option value="SE">Sciences Expérimentales</option>
        <option value="T">Technique</option>
      </select>
    </p>

    <p>
      <label for="remarques">Remarques :</label><br>
      <textarea id="remarques" name="remarques" rows="4" cols="40" placeholder="Vos remarques..."></textarea>
    </p>

    <p>
      <input type="submit" value="Valider l'inscription">
      <input type="reset" value="Effacer">
    </p>
  </fieldset>
</form>

```

---

## Chapitre 7 : Événements HTML5 & Validation W3C

### 7.1 Les événements HTML5 (Programme 3ᵉ SI)

Les événements permettent d'associer des comportements ou d'appeler des fonctions JavaScript lors des actions de l'utilisateur :

* **`onclick`** : Se déclenche lors d'un clic de souris sur l'élément.
* **`onfocus`** : Se déclenche lorsque l'élément reçoit le focus (devient actif).
* **`onblur`** : Se déclenche lorsque l'élément perd le focus.
* **`oninput`** : Se déclenche instantanément dès que la valeur d'un champ est modifiée par la saisie.
* **`onchange`** : Se déclenche lorsque la valeur d'un champ change et que le champ perd le focus (ou lors de la sélection dans une liste).
* **`onload`** : Se déclenche dès que la page web (ou le `<body>`) est intégralement chargée.

*Exemple d'association :*

```html
<input type="text" id="code" onfocus="this.style.background='yellow';" onblur="this.style.background='white';">
<input type="button" value="Tester" onclick="alert('Bouton cliqué !');">

```

### 7.2 Validation du code et bonnes pratiques W3C

1. Toujours déclarer `<!DOCTYPE html>` et `<meta charset="UTF-8">`.
2. Fermer systématiquement toutes les balises ouvertes.
3. Les balises et attributs doivent être écrits en **minuscules**.
4. Les valeurs des attributs doivent être impérativement encadrées par des guillemets (`attr="valeur"`).
5. Renseigner obligatoirement l'attribut `alt` pour chaque balise `<img>`.
6. Valider la page en ligne sur le validateur officiel du W3C pour éliminer les erreurs (*Errors*) et les avertissements (*Warnings*).

---

---

# PARTIE II — SÉRIE DE 15 EXERCICES D'APPLICATION ET D'ÉVALUATION

---

### Exercice 1 : QCM sur la Structure Fondamentale & Sémantique

Pour chaque question, choisir **la seule bonne réponse** :

1. **La déclaration du Doctype en HTML5 s'écrit :**
a) `<!DOCTYPE HTML5>`
b) `<!DOCTYPE html>`
c) `<doctype html5>`
d) `<?xml version="1.0"?>`
2. **Quelle balise représente le contenu central et unique d'une page web ?**
a) `<section>`
b) `<body>`
c) `<main>`
d) `<article>`
3. **Quelle balise permet de créer une zone dépliable/rétractable nativement ?**
a) `<dropdown>`
b) `<details>`
c) `<summary>`
d) `<dialog>`
4. **Quelle balise doit être utilisée pour afficher le titre d'une œuvre (ex. titre d'un livre) ?**
a) `<cite>`
b) `<q>`
c) `<address>`
d) `<em>`

---

### Exercice 2 : Analyse et Détection d'Erreurs de Syntaxe

Le fragment de code HTML suivant comporte **5 erreurs**. Identifiez-les et donnez la version corrigée.

```html
<HEAD>
  <meta charset=UTF-8>
  <title>Ma Page Web
  <link rel="style" href="style.css">
</HEAD>
<body>
  <h1>Bienvenue sur mon site</h1>
  <img source="images/logo.png">
  <p>Consultez la <a href="cours.html" target="new_page">documentation</a>.</p>
</body>

```

---

### Exercice 3 : Hiérarchie et Structuration Sémantique d'un Article

Rédiger le code HTML correspondant à la structure suivante d'un article de blog technologique :

* Un article (`<article>`) contenant :
* Un en-tête d'article (`<header>`) comprenant un titre principal de niveau 2 : *"L'Internet des Objets (IoT)"* et la date de publication.
* Deux paragraphes de contenu expliquant l'architecture des objets connectés.
* Un pied d'article (`<footer>`) contenant les coordonnées de l'auteur via la balise `<address>`.



---

### Exercice 4 : Mise en Page avec Volet Latéral (`<aside>`)

Écrire la structure HTML d'une page comprenant :

1. Une zone de contenu principal (`<main>`).
2. À l'intérieur de `<main>`, une `<section>` décrivant les caractéristiques du microcontrôleur ESP32.
3. Un encart latéral (`<aside>`) listant les capteurs compatibles sous forme de liste non ordonnée (`<ul>` : Capteur de température DHT11, Capteur Ultrason HC-SR04, Capteur de luminosité LDR).

---

### Exercice 5 : Balisage de Formules & Formatage Spécifique

Écrire le code HTML permettant d'afficher fidèlement les textes suivants :

1. L'équation de la relativité restreinte : **$E = m \cdot c^2$**
2. La molécule d'acide sulfurique : **$H_2SO_4$**
3. La phrase : « Le langage HTML5 est standardisé par le **W3C** (*World Wide Web Consortium*). »

---

### Exercice 6 : Listes Ordonnées Avancées

Créer une liste ordonnée avec les contraintes suivantes :

1. Les numéros doivent être des lettres majuscules (`A, B, C, ...`).
2. La liste doit démarrer à la lettre **D** (4ᵉ lettre de l'alphabet).
3. Les éléments de la liste sont :
* Analyse du problème
* Conception algorithmique
* Implémentation du code
* Phase de test et validation



---

### Exercice 7 : Conception d'un Tableau Structuré avec En-tête et Pied

Écrire le code HTML d'un tableau représentant le stock de composants électroniques d'un laboratoire de STI :

* Titre du tableau : *Inventaire des actionneurs*.
* En-tête (`<thead>`) : *Composant*, *Quantité*, *Prix unitaire (DT)*.
* Corps (`<tbody>`) :
* Servomoteur SG90 | 15 | 8.500
* Moteur Pas à Pas | 10 | 14.200
* Buzzer Piézo | 25 | 2.100


* Pied (`<tfoot>`) :
* Total composants | 50 | -



---

### Exercice 8 : Intégration d'Images avec Légende (`<figure>`)

Écrire le code HTML permettant d'intégrer une image nommée `architecture.png` située dans le sous-dossier `medias/` :

* Définir le texte alternatif : *"Schéma relationnel de la base de données"*.
* L'image doit être encapsulée dans une balise `<figure>`.
* Associer la légende suivante sous l'image : *"Figure 2 : Modèle conceptuel des données de gestion des stocks."*

---

### Exercice 9 : Lecteurs Multimédias Multi-Sources (Audio & Vidéo)

1. Écrire le code HTML permettant d'insérer un lecteur audio affichant la barre de contrôle (`controls`) et proposant deux sources : `podcast.mp3` (type `audio/mpeg`) et `podcast.ogg` (type `audio/ogg`).
2. Écrire le code HTML permettant d'insérer une vidéo `demonstration.mp4` (type `video/mp4`) de dimensions $640 \times 360$ pixels avec les commandes de contrôle activées.

---

### Exercice 10 : Cadres en Ligne (`<iframe>`) et Cible de Liens

On dispose d'une page `index.html` contenant un menu de navigation et un cadre `<iframe>`.

1. Créer le code d'un cadre `<iframe>` ayant pour nom `fenetre_contenu`, une largeur de `800px`, une hauteur de `500px` et chargeant par défaut la page `accueil.html`.
2. Créer une liste de deux liens hypertextes :
* Lien 1 : *"Consulter le cours"* menant à `cours.html`.
* Lien 2 : *"Consulter les exercices"* menant à `exercices.html`.


3. Configurer les liens pour que les pages s'ouvrent **à l'intérieur** de l'`<iframe>` lors du clic.

---

### Exercice 11 : Formulaire de Connexion Sécurisé

Créer le code d'un formulaire HTML permettant l'authentification d'un élève :

* Méthode de transmission : `post`.
* Destination : `authentifier.php`.
* Le formulaire doit être encadré par un `<fieldset>` avec pour légende *"Espace Élève"*.
* Champs à intégrer :
1. *Identifiant / Email* : Champ de type `email`, obligatoire (`required`), avec indication en filigrane *"nom@domaine.tn"*.
2. *Mot de passe* : Champ de type `password`, obligatoire.
3. Bouton de soumission *"Se connecter"* et bouton d'effacement *"Annuler"*.



---

### Exercice 12 : Formulaire avec Champs Numériques, Dates et Curseur

Écrire le formulaire HTML correspondant aux spécifications suivantes :

* Titre de groupe : *"Paramètres de l'expérience physique"*.
* Champ 1 : *Date de l'essai* (type `date`).
* Champ 2 : *Heure de début* (type `time`).
* Champ 3 : *Température (°C)* (type `number`, valeur minimale `-10`, valeur maximale `100`, valeur par défaut `25`).
* Champ 4 : *Niveau d'humidité (%)* (type `range`, minimum `0`, maximum `100`).
* Champ 5 : *Type de capteur* : Choix unique parmi trois boutons radio (*DHT11*, *DHT22*, *BME280*), le choix *DHT22* étant sélectionné par défaut.

---

### Exercice 13 : Formulaire de Saisie d'Avis & Listes Déroulantes

Rédiger le code d'un formulaire de feedback comprenant :

1. Une liste déroulante `<select>` nommée `classe` permettant de choisir parmi :
* 3ᵉ Informatique 1
* 3ᵉ Informatique 2
* 3ᵉ Informatique 3 (sélectionnée par défaut)


2. Un ensemble de cases à cocher (`checkbox`) pour sélectionner les modules appréciés :
* [ ] Développement Web
* [ ] Algorithmique & Programmation
* [ ] Systèmes d'exploitation & IoT


3. Une zone de texte multiligne `<textarea>` de 5 lignes et 50 colonnes avec le message d'aide *"Rédigez votre avis ici..."*.

---

### Exercice 14 : Gestion des Événements HTML5

Soit un champ de saisie de code d'accès :

```html
<input type="text" id="code_acces" name="code_acces">

```

Compléter cette balise en y intégrant les attributs d'événements nécessaires pour :

1. Changer la couleur de fond en bleu ciel (`#e0f7fa`) lorsque l'utilisateur **prend le focus** (`onfocus`).
2. Rétablir la couleur de fond en blanc (`white`) lorsque l'utilisateur **perd le focus** (`onblur`).
3. Afficher une boîte d'alerte *"Saisie en cours..."* à chaque **frappe de touche/modification instantanée** (`oninput`).

---

### Exercice 15 : Projet Synthétique — Page d'Inscription à un Club Robotique

Rédiger le code HTML5 complet et validé (`<!DOCTYPE html>` à `</html>`) d'une page intitulée *"Club Robotique & IoT 3e SI"* respectant les consignes suivantes :

1. **En-tête (`<head>`)** :
* Déclaration de l'encodage `UTF-8`.
* Liaison vers la feuille de style externe `style.css`.


2. **Structure sémantique du corps (`<body>`)** :
* `<header>` : Titre de niveau 1 *"Club Robotique & IoT"* et sous-titre *"Lycée Pilote"*.
* `<main>` divisé en deux sections :
* `<section>` 1 : Présentation du club, liste des activités (conception 3D, programmation ESP32, développement web de contrôle), et une image légendée via `<figure>`.
* `<section>` 2 : Formulaire d'inscription comprenant :
* Nom et Prénom (type `text`, `required`).
* Téléphone (type `tel`).
* E-mail (type `email`, `required`).
* Section (liste déroulante : *3e SI*, *3e Math*, *3e Technique*).
* Date d'adhésion souhaitée (type `date`).
* Niveau en programmation : boutons radio (*Débutant*, *Intermédiaire*, *Avancé*).
* Boutons *Envoyer ma candidature* et *Réinitialiser*.




* `<footer>` : Coordonnées du responsable via la balise `<address>` et mention des droits d'auteur.