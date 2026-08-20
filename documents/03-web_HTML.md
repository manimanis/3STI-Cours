# PARTIE 1 : COURS DÉTAILLÉ SUR LE LANGAGE HTML5

---

## Chapitre 1 : Introduction, Structure Fondamentale et Métadonnées

### 1. Qu'est-ce que le HTML5 ?

Le **HTML5** (*HyperText Markup Language*, version 5) est le langage de balisage standard conçu pour structurer et donner du sens au contenu des pages web.

* Un document HTML est constitué d'un ensemble d'**éléments** délimités par des **balises** :
* Balises en paires : `<balise attribut="valeur">Contenu</balise>`
* Balises auto-fermantes / orphelines : `<balise attribut="valeur">` (ou `<balise />`)



---

### 2. Squelette Standard d'un Document HTML5

```html
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Cours de technologies Web - 3ème SI">
    <title>Titre de l'Onglet - 3ème SI</title>
    <link rel="stylesheet" href="style.css" type="text/css">
    <style type="text/css">
        /* Styles CSS internes */
    </style>
    <script src="script.js" type="text/javascript"></script>
</head>
<body>
    <!-- Le contenu visible de la page s'insère ici -->
</body>
</html>

```

### 3. Les Balises de Premier Niveau et d'En-tête (`<head>`)

* `<!DOCTYPE html>` : Indique au navigateur qu'il s'agit d'un document conforme au standard HTML5.
* `<html lang="fr">` : Racine du document ; l'attribut `lang` précise la langue principale.
* `<head>` : Conteneur des métadonnées (non affichées dans la zone de visualisation de la page) :
* `<meta charset="utf-8">` : Définit l'encodage universel des caractères (gestion des accents).
* `<meta name="..." content="...">` : Renseigne des métadonnées (auteur, description, mots-clés).
* `<title>` : Définit le titre de la page affiché dans l'onglet du navigateur.
* `<link>` : Établit un lien vers une ressource externe, principalement une feuille de style CSS (`href`, `rel="stylesheet"`, `type="text/css"`).
* `<style>` : Permet d'écrire des règles de style CSS directement dans l'en-tête.
* `<script>` : Permet d'insérer ou de lier un fichier de script JavaScript côté client (`src`, `type="text/javascript"`).


* `<body>` : Délimite le corps visible du document.

---

## Chapitre 2 : Organisation Sémantique et Conteneurs de Page

HTML5 introduit des balises dites **sémantiques** qui décrivent explicitement le rôle de chaque zone de la page web pour les navigateurs, les moteurs de recherche et les lecteurs d'écran.

```
+---------------------------------------------------------------+
|                      <header> (En-tête)                       |
+---------------------------------------------------------------+
|                      <nav> (Navigation)                       |
+---------------------------------------------------------------+
|  <main> (Contenu Principal)                                   |
|  +-----------------------------------+  +-------------------+ |
|  | <section>                         |  | <aside>           | |
|  |   +-----------------------------+ |  | (Barre latérale / | |
|  |   | <article> (Article 1)       | |  |  infos connexes)  | |
|  |   +-----------------------------+ |  |                   | |
|  |   | <article> (Article 2)       | |  |                   | |
|  |   +-----------------------------+ |  |                   | |
|  | </section>                        |  |                   | |
|  +-----------------------------------+  +-------------------+ |
| </main>                                                       |
+---------------------------------------------------------------+
|                      <footer> (Pied de page)                  |
+---------------------------------------------------------------+

```

### 1. Les Balises de Structuration Sémantique

* `<header>` : Zone d'en-tête (titre principal, logo, bannière).
* `<nav>` : Regroupe les liens majeurs de navigation (menus principaux).
* `<main>` : Délimite le contenu central et unique de la page (il ne doit y avoir qu'un seul `<main>` par document).
* `<section>` : Section générique regroupant des contenus liés par une même thématique.
* `<article>` : Bloc autonome et indépendant réutilisable (ex. actualité, fiche produit, publication).
* `<aside>` : Contenu secondaire ou périphérique, souvent placé en barre latérale (*sidebar*).
* `<footer>` : Pied de page (droits d'auteur, mentions légales, liens de contact).

---

### 2. Les Conteneurs Génériques

* `<div>` : Conteneur générique de type **bloc** (*block*), occupant toute la largeur disponible et créant un saut de ligne avant et après.
* `<span>` : Conteneur générique de type **en-ligne** (*inline*), utilisé pour styliser ou cibler une portion de texte à l'intérieur d'un paragraphe sans saut de ligne.
* `<iframe>` : Cadre en ligne permettant d'intégrer une autre page HTML dans la page courante (`src`, `name`, `width`, `height`).

---

## Chapitre 3 : Structuration du Texte, Hyperliens et Médias

### 1. Formatage et Sémantique Textuelle

* **Titres :** `<h1>` (titre de niveau 1, le plus important) à `<h6>` (titre de niveau 6).
* **Paragraphes et séparateurs :** `<p>` (paragraphe), `<hr>` (ligne de séparation horizontale), `<br>` (retour à la ligne forcé).
* **Mise en valeur :**
* `<strong>` : Texte d'importance majeure (affiché en gras par défaut).
* `<em>` : Texte mis en emphase (affiché en italique par défaut).
* `<u>` : Texte souligné.
* `<mark>` : Texte surligné / mis en évidence visuelle.
* `<sup>` : Texte en exposant (ex. $1^{\text{er}}$ : `1<sup>er</sup>`).
* `<sub>` : Texte en indice (ex. $\text{H}_2\text{O}$ : `H<sub>2</sub>O`).


* **Sémantique avancée :**
* `<address>` : Coordonnées de contact de l'auteur ou du propriétaire de la page.
* `<cite>` : Référence au titre d'une œuvre, d'un livre ou d'un film.
* `<output>` : Zone réservée à l'affichage du résultat d'un calcul ou d'une action utilisateur.
* `<details>` et `<summary>` : Bloc d'informations interactif que l'utilisateur peut dérouler ou replier (attribut `open` pour l'ouvrir par défaut).



---

### 2. Liens Hypertextes (`<a>`)

La balise `<a>` définit un lien vers une autre page, un fichier ou un point d'ancrage :

```html
<a href="destination.html" target="_blank">Ouvrir dans un nouvel onglet</a>
<a href="#section2" target="_self">Aller à la section 2</a>

```

* **Attributs :**
* `href` : Adresse URL cible (absolue, relative ou ancre `#id`).
* `target` : Détermine où afficher la cible :
* `_self` : Dans la même fenêtre/onglet (valeur par défaut).
* `_blank` : Dans un nouvel onglet.
* `_parent` / `_top` : Dans le cadre parent ou toute la fenêtre.
* `"nom_iframe"` : Ouvre le lien dans l'`<iframe>` portant ce nom.





---

### 3. Éléments Multimédias et Figures

* **Images :** `<img src="photo.jpg" alt="Description textuelle obligatoire">`
* **Conteneur Figure :**
```html
<figure>
    <img src="schema_reseau.png" alt="Schéma réseau">
    <figcaption>Figure 1 : Topologie réseau en étoile</figcaption>
</figure>

```


* **Audio :**
```html
<audio controls src="audio.mp3">
    Votre navigateur ne prend pas en charge la balise audio.
</audio>

```


* **Vidéo avec sources multiples :**
```html
<video controls width="640" height="360">
    <source src="video.mp4" type="video/mp4">
    <source src="video.webm" type="video/webm">
    Votre navigateur ne prend pas en charge la vidéo.
</video>

```



---

## Chapitre 4 : Structuration des Données : Listes et Tableaux

### 1. Les Listes

* **Listes non ordonnées (à puces) :**
```html
<ul>
    <li>ESP32</li>
    <li>Capteur DHT11</li>
</ul>

```


* **Listes ordonnées (numérotées) :**
```html
<ol type="A" start="3" reversed>
    <li>Étape C</li>
    <li>Étape B</li>
    <li>Étape A</li>
</ol>

```


* *Attributs de `<ol>` :* `type` (`"1"`, `"a"`, `"A"`, `"i"`, `"I"`), `start` (numéro de départ entier), `reversed` (numérotation décroissante).



---

### 2. Les Tableaux Structurés (`<table>`)

Un tableau moderne en HTML5 respecte les zones sémantiques :

```html
<table border="1">
    <caption>Relevé des notes STI</caption>
    <thead>
        <tr>
            <th>Nom Élève</th>
            <th>Note TP</th>
            <th>Note Examen</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>Karim Gharbi</td>
            <td>16.5</td>
            <td>15.0</td>
        </tr>
        <tr>
            <td>Salma Trabelsi</td>
            <td>18.0</td>
            <td>17.5</td>
        </tr>
    </tbody>
    <tfoot>
        <tr>
            <th>Moyenne Classe</th>
            <td colspan="2">16.75</td>
        </tr>
    </tfoot>
</table>

```

* `<caption>` : Titre/légende du tableau.
* `<thead>`, `<tbody>`, `<tfoot>` : En-tête, corps et pied du tableau.
* `<tr>` : Ligne (*Table Row*).
* `<th>` : Cellule d'en-tête (texte en gras et centré).
* `<td>` : Cellule de données (*Table Data*).

---

## Chapitre 5 : Formulaires Interactifs et Champs de Saisie

Le conteneur principal est la balise `<form>` :

```html
<form action="traitement.php" method="post" target="_self">

```

* `action` : URL du script serveur qui recevra et traitera les données.
* `method` : Méthode de transmission HTTP :
* `get` : Données transmises dans l'URL (visibles, limitées en taille).
* `post` : Données transmises dans le corps de la requête HTTP (invisibles dans l'URL, sécurisées).



---

### 1. Groupement et Libellés

* `<fieldset>` : Encadre visuellement un groupe de champs associés.
* `<legend>` : Titre de l'encadrement `<fieldset>`.
* `<label for="id_champ">` : Étiquette textuelle associée à un champ grâce à l'identifiant `id`.

---

### 2. La Balise `<input>` et ses Types

| Type (`type="..."`) | Rôle du champ | Attributs spécifiques courants |
| --- | --- | --- |
| `text` | Saisie d'une ligne de texte standard | `placeholder`, `size`, `maxlength` |
| `password` | Saisie masquée de mot de passe (caractères masqués) | `placeholder`, `maxlength`, `required` |
| `email` | Saisie vérifiant le format d'adresse email (`@`, domaine) | `placeholder`, `required` |
| `tel` | Saisie de numéro de téléphone | `placeholder`, `required` |
| `number` | Saisie d'une valeur numérique avec incrémenteurs | `min`, `max`, `step`, `value` |
| `range` | Curseur glissant pour choisir une valeur numérique | `min`, `max`, `step`, `value` |
| `date` | Sélecteur de date (calendrier : jour, mois, année) | `min`, `max`, `value` |
| `time` | Sélecteur d'heure et minutes | `min`, `max`, `value` |
| `checkbox` | Case à cocher (choix multiple possible) | `checked`, `value`, `name` |
| `radio` | Bouton d'option (choix unique parmi un groupe) | `checked`, `value`, `name` *(identique)* |
| `submit` | Bouton d'envoi du formulaire | `value` (texte du bouton) |
| `reset` | Bouton de réinitialisation des champs | `value` (texte du bouton) |
| `button` | Bouton générique pour déclencher un script JS | `value`, `onclick` |

---

### 3. Autres Éléments de Formulaire

* **Zone de texte multiligne :**
```html
<textarea name="commentaire" id="commentaire" rows="5" cols="40" placeholder="Votre message..." required></textarea>

```


* **Liste déroulante (`<select>`) :**
```html
<select name="ville" id="ville" size="1">
    <option value="tunis">Tunis</option>
    <option value="sousse" selected>Sousse</option>
    <option value="sfax">Sfax</option>
</select>

```



---

## Chapitre 6 : Attributs Globaux, Événements et Validation

### 1. Les Attributs Globaux (valables sur toutes les balises)

* `id` : Identifiant unique de l'élément dans le document.
* `class` : Nom de classe (peut être partagé par plusieurs éléments) pour le ciblage CSS.
* `title` : Infobulle textuelle s'affichant au survol de la souris.
* `lang` : Précise la langue du contenu de l'élément.
* `hidden` : Masque l'élément à l'affichage.
* `style` : Applique des propriétés CSS en ligne (déconseillé pour les projets d'envergure, mais supporté).

---

### 2. Les Événements HTML

Les attributs d'événements permettent de déclencher des fonctions JavaScript lors des actions de l'utilisateur :

* `onload` : Déclenché dès que la page ou l'élément est complètement chargé.
* `onclick` : Déclenché lors d'un clic de souris sur l'élément.
* `onfocus` : Déclenché au moment où le champ obtient le focus (actif pour la saisie).
* `onblur` : Déclenché au moment où le champ perd le focus.
* `oninput` : Déclenché immédiatement dès que la valeur d'un élément `<input>` ou `<textarea>` change.
* `onchange` : Déclenché lorsque la valeur est modifiée et validée (perte de focus ou choix dans une liste).

---

### 3. La Validation du Code HTML5

* Utilisation du service officiel de validation du W3C (*W3C Markup Validation Service*).
* Vérification de la présence du `<!DOCTYPE html>`, de l'encodage `UTF-8`, de la fermeture correcte des balises en paires, et du renseignement de l'attribut `alt` sur chaque balise `<img>`.

---

# PARTIE 2 : EXERCICES THÉORIQUES

---

## Exercice 1 : QCM d'évaluation (20 Questions)

*Pour chaque question, cochez la réponse exacte.*

1. **Quelle déclaration doit impérativement figurer à la première ligne d'un document HTML5 ?**
* [ ] A. `<html>`
* [ ] B. `<!DOCTYPE html>`
* [ ] C. `<meta charset="utf-8">`
* [ ] D. `<head>`


2. **Quelle balise contient les métadonnées et les liaisons vers les feuilles de style ?**
* [ ] A. `<body>`
* [ ] B. `<header>`
* [ ] C. `<head>`
* [ ] D. `<main>`


3. **Quelle balise sémantique représente le contenu principal et unique d'une page ?**
* [ ] A. `<section>`
* [ ] B. `<article>`
* [ ] C. `<main>`
* [ ] D. `<div>`


4. **Quelle balise permet d'insérer une ligne horizontale de rupture thématique ?**
* [ ] A. `<br>`
* [ ] B. `<hr>`
* [ ] C. `<line>`
* [ ] D. `<border>`


5. **Pour ouvrir un lien hypertexte dans un nouvel onglet, quelle valeur d'attribut `target` utilise-t-on ?**
* [ ] A. `target="_self"`
* [ ] B. `target="_parent"`
* [ ] C. `target="_blank"`
* [ ] D. `target="_new"`


6. **Quel attribut est obligatoire sur une balise `<img>` pour décrire l'image en cas de non-affichage ?**
* [ ] A. `title`
* [ ] B. `alt`
* [ ] C. `src`
* [ ] D. `name`


7. **Quel conteneur permet d'associer sémantiquement une image et sa légende ?**
* [ ] A. `<aside>` et `<cite>`
* [ ] B. `<figure>` et `<figcaption>`
* [ ] C. `<div>` et `<p>`
* [ ] D. `<details>` et `<summary>`


8. **Quelle balise permet de créer un bloc interactif dépliable/repliable ?**
* [ ] A. `<output>`
* [ ] B. `<details>`
* [ ] C. `<address>`
* [ ] D. `<mark>`


9. **Quelle balise définit une cellule d'en-tête dans un tableau HTML ?**
* [ ] A. `<td>`
* [ ] B. `<tr>`
* [ ] C. `<th>`
* [ ] D. `<thead>`


10. **Pour fusionner horizontalement 3 colonnes dans un tableau, on utilise l'attribut :**
* [ ] A. `rowspan="3"`
* [ ] B. `colspan="3"`
* [ ] C. `span="3"`
* [ ] D. `columns="3"`


11. **Pour créer un groupe de boutons radio à choix exclusif (un seul sélectionnable), ils doivent :**
* [ ] A. Avoir des identifiants `id` identiques.
* [ ] B. Avoir le même attribut `name`.
* [ ] C. Avoir la même valeur `value`.
* [ ] D. Être dans des balises `<fieldset>` séparées.


12. **Quel type d'élément `<input>` fournit un curseur de réglage glissant ?**
* [ ] A. `type="number"`
* [ ] B. `type="range"`
* [ ] C. `type="radio"`
* [ ] D. `type="scale"`


13. **Quel attribut HTML5 permet d'afficher un texte d'aide temporaire gris clair dans un champ de saisie ?**
* [ ] A. `value`
* [ ] B. `placeholder`
* [ ] C. `title`
* [ ] D. `label`


14. **Quel attribut rend obligatoire la saisie d'un champ avant l'envoi du formulaire ?**
* [ ] A. `readonly`
* [ ] B. `disabled`
* [ ] C. `required`
* [ ] D. `checked`


15. **Quelle méthode d'envoi de formulaire (`method`) transmet les données de manière invisible dans le corps de la requête HTTP ?**
* [ ] A. `GET`
* [ ] B. `POST`
* [ ] C. `SUBMIT`
* [ ] D. `ACTION`


16. **Quelle balise permet d'intégrer un cadre contenant une page web externe ?**
* [ ] A. `<frame>`
* [ ] B. `<iframe>`
* [ ] C. `<embed>`
* [ ] D. `<include>`


17. **Quel événement se déclenche immédiatement dès qu'une touche est frappée ou qu'une valeur change dans un champ ?**
* [ ] A. `onblur`
* [ ] B. `onfocus`
* [ ] C. `oninput`
* [ ] D. `onload`


18. **Quelle balise est dédiée à l'affichage des coordonnées de contact de l'auteur d'un site ?**
* [ ] A. `<cite>`
* [ ] B. `<address>`
* [ ] C. `<footer>`
* [ ] D. `<contact>`


19. **Pour qu'une option d'une liste déroulante `<select>` soit choisie par défaut à l'ouverture, on lui applique l'attribut :**
* [ ] A. `checked`
* [ ] B. `selected`
* [ ] C. `default`
* [ ] D. `active`


20. **La balise `<output>` a pour fonction principale de :**
* [ ] A. Réinitialiser le formulaire.
* [ ] B. Contenir le résultat d'un calcul ou d'un traitement issu d'un script.
* [ ] C. Télécharger un fichier sur le disque.
* [ ] D. Imprimer la page web.



---

### Corrigé du QCM

1: **B** | 2: **C** | 3: **C** | 4: **B** | 5: **C** | 6: **B** | 7: **B** | 8: **B** | 9: **C** | 10: **B** | 11: **B** | 12: **B** | 13: **B** | 14: **C** | 15: **B** | 16: **B** | 17: **C** | 18: **B** | 19: **B** | 20: **B**

---

## Exercice 2 : Exercices d'association ("Relier par une flèche")

### Association A : Balises Sémantiques et Rôles

Reliez chaque balise HTML5 à son rôle exact :

| Colonne A (Balise) |  | Colonne B (Rôle sémantique) |
| --- | --- | --- |
| **1. `<nav>**` | • | **a.** En-tête visible d'un bloc déroulant `<details>`. |
| **2. `<aside>**` | • | **b.** Zone regroupant les liens principaux de navigation. |
| **3. `<summary>**` | • | **c.** Contenu secondaire ou périphérique souvent placé en barre latérale. |
| **4. `<article>**` | • | **d.** Titre ou référence à une œuvre artistique, littéraire ou numérique. |
| **5. `<cite>**` | • | **e.** Bloc de contenu autonome et indépendant. |

*Réponse attendue :* **1 $\rightarrow$ b, 2 $\rightarrow$ c, 3 $\rightarrow$ a, 4 $\rightarrow$ e, 5 $\rightarrow$ d**.

---

### Association B : Attributs de Formulaires et Comportements

Reliez chaque attribut à son effet :

| Colonne A (Attribut) |  | Colonne B (Effet produit) |
| --- | --- | --- |
| **1. `placeholder**` | • | **a.** Empêche toute modification de la valeur tout en la transmettant à l'envoi. |
| **2. `readonly**` | • | **b.** Présélectionne une case à cocher ou un bouton radio. |
| **3. `required**` | • | **c.** Affiche une invite textuelle d'exemple effacée dès la saisie. |
| **4. `disabled**` | • | **d.** Bloque l'envoi du formulaire si le champ n'a pas été rempli. |
| **5. `checked**` | • | **e.** Désactive complètement le champ (non modifiable et non transmis). |

*Réponse attendue :* **1 $\rightarrow$ c, 2 $\rightarrow$ a, 3 $\rightarrow$ d, 4 $\rightarrow$ e, 5 $\rightarrow$ b**.

---

## Exercice 3 : Interprétation de Code HTML5

Soit le fragment de code HTML5 suivant :

```html
<form action="serveur.php" method="get">
    <fieldset>
        <legend>Configuration de la sonde</legend>
        <p>
            <label for="id_freq">Fréquence d'échantillonnage :</label>
            <input type="range" id="id_freq" name="freq" min="1" max="10" value="5" step="1" oninput="res.value=freq.value">
            <output id="res" name="res">5</output> Hz
        </p>
        <p>
            Mode d'alerte :
            <input type="radio" id="m1" name="mode" value="eco" checked> <label for="m1">Éco</label>
            <input type="radio" id="m2" name="mode" value="turbo"> <label for="m2">Turbo</label>
        </p>
        <p>
            <input type="submit" value="Appliquer">
        </p>
    </fieldset>
</form>

```

**Questions :**

1. Quel type d'élément visuel est utilisé pour choisir la fréquence ? Quelles sont ses valeurs minimale et maximale ?
2. Quel est le rôle de la balise `<output>` dans ce code et par quel événement est-elle mise à jour ?
3. Les deux boutons radio permettent-ils une sélection simultanée ? Justifiez.
4. Si l'utilisateur clique sur le bouton « Appliquer » sans rien modifier, quelle sera la chaîne de requête transmise dans l'URL ?

*Éléments de réponse :*

1. Un curseur glissant (`type="range"`), dont la valeur minimale est `1` et la valeur maximale est `10`.
2. Elle affiche dynamiquement la valeur actuelle choisie sur le curseur, mise à jour en temps réel via l'événement `oninput`.
3. **Non**, car ils partagent le même attribut `name="mode"`, ce qui rend le choix exclusif.
4. Avec la méthode `GET`, les valeurs par défaut transmises seront : `serveur.php?freq=5&mode=eco`.

---

## Exercice 4 : Détection et Correction d'Anomalies de Code

Identifiez et corrigez les **5 erreurs de syntaxe et de conformité HTML5** dans le code suivant :

```html
<!DOCTYPE html>
<html>
<head>
    <title>Mon Site</title>
</head>
<body>
    <header>
        <h1>Bienvenue</h1>
        <img src="banniere.jpg">
    </header>
    
    <main>
        <p>Veuillez entrer votre courriel :</p>
        <input type="mail" name="user_mail" required="obligatoire">
        
        <p>Consultez la documentation :</p>
        <a link="doc.pdf" target="blank">Télécharger le guide</a>
    </main>
</body>
</html>

```

*Corrigé :*

1. **L'attribut `lang` est manquant** sur la balise racine : `<html lang="fr">`.
2. **L'encodage des caractères est absent** dans `<head>` : ajouter `<meta charset="utf-8">`.
3. **L'attribut `alt` est obligatoire sur l'image** : `<img src="banniere.jpg" alt="Bannière d'accueil">`.
4. **Type et attribut de saisie invalides** : `type="mail"` doit être `type="email"` et `required="obligatoire"` doit être simplement `required`.
5. **Attributs de lien invalides** : `link="doc.pdf"` doit être `href="doc.pdf"` et `target="blank"` doit être `target="_blank"` (avec un tiret bas).

---

## Exercice 5 : Vrai / Faux avec Justification

Indiquez pour chaque proposition si elle est **Vraie** ou **Fausse**, puis justifiez.

1. **Affirmation 1 :** Un document HTML5 valide peut contenir plusieurs balises `<main>` visibles dans le même corps de page.
* *Réponse :* **Faux**. La balise `<main>` représente le contenu principal unique du document ; il ne peut y en avoir qu'une seule par page.


2. **Affirmation 2 :** L'élément `<span>` est un conteneur en-ligne (*inline*) qui ne provoque aucun saut de ligne.
* *Réponse :* **Vrai**. Contrairement à `<div>` qui est un bloc, `<span>` s'insère à l'intérieur du texte courant.


3. **Affirmation 3 :** La balise `<source>` s'utilise seule à l'intérieur des balises `<audio>` ou `<video>` pour proposer plusieurs formats de fichiers.
* *Réponse :* **Vrai**. Elle permet au navigateur de choisir le premier format multimédia compatible.


4. **Affirmation 4 :** L'événement `onchange` se déclenche à chaque caractère frappé dans un champ de texte.
* *Réponse :* **Faux**. C'est l'événement `oninput` qui réagit à chaque caractère ; `onchange` attend la perte du focus ou la validation.


5. **Affirmation 5 :** Dans un tableau, la balise `<caption>` doit obligatoirement être insérée immédiatement après la balise d'ouverture `<table>`.
* *Réponse :* **Vrai**. Selon la spécification HTML5, `<caption>` est le premier élément enfant d'un tableau s'il est présent.



---

# PARTIE 3 : ATELIERS ET EXERCICES PRATIQUES (10 ATELIERS)

---

## Atelier 1 : Structure Sémantique Complète d'un Site Web

* **Objectif :** Créer la page d'accueil d'un portail technologique en respectant la hiérarchie sémantique HTML5.

### Travail demandé :

Écrire le code d'une page `index.html` comprenant :

1. Un `<header>` avec le titre de niveau 1 « Portail STI - Sciences de l'Informatique ».
2. Un menu `<nav>` contenant 3 liens internes : `#presentation`, `#modules`, `#contact`.
3. Un corps `<main>` composé de deux balises `<section>` et d'un `<aside>` (pour afficher les actualités rapides).
4. Un `<footer>` contenant le copyright `&copy; 2026 Lycée Secondaire` et les coordonnées de l'administrateur avec la balise `<address>`.

### Solution :

```html
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="utf-8">
    <title>Portail STI - 3ème SI</title>
</head>
<body>
    <header>
        <h1>Portail STI - Sciences de l'Informatique</h1>
    </header>

    <nav>
        <a href="#presentation">Présentation</a> |
        <a href="#modules">Modules</a> |
        <a href="#contact">Contact</a>
    </nav>

    <main>
        <section id="presentation">
            <h2>Présentation de la section</h2>
            <p>La section Sciences de l'Informatique forme les élèves aux compétences de l'informatique moderne.</p>
        </section>

        <section id="modules">
            <h2>Modules enseignés</h2>
            <article>
                <h3>Systèmes & Réseaux</h3>
                <p>Étude des systèmes d'exploitation, des architectures réseaux et des objets connectés.</p>
            </article>
            <article>
                <h3>Technologies Web & BD</h3>
                <p>Développement de sites interactifs et gestion des bases de données relationnelles.</p>
            </article>
        </section>

        <aside>
            <h2>Dernières Nouvelles</h2>
            <p>Le concours national des projets STI aura lieu en Mai 2026.</p>
        </aside>
    </main>

    <footer id="contact">
        <address>
            Contact : <a href="mailto:admin@lycee.tn">admin@lycee.tn</a> - Sousse, Tunisie
        </address>
        <p>&copy; 2026 Lycée Secondaire - Tous droits réservés.</p>
    </footer>
</body>
</html>

```

---

## Atelier 2 : Mise en Valeur et Balises Sémantiques Textuelles

* **Objectif :** Manipuler les balises `<mark>`, `<strong>`, `<em>`, `<sup>`, `<sub>`, `<cite>`, `<details>` et `<summary>`.

### Solution :

```html
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="utf-8">
    <title>Fiche Technique</title>
</head>
<body>
    <h2>Formules et Notations Scientifiques</h2>
    <p>
        L'eau pure a pour formule chimique <strong>H<sub>2</sub>O</strong>.
        La surface d'un cercle est donnée par <em>S = &pi; &times; R<sup>2</sup></em>.
    </p>

    <p>
        Pour réussir son projet, il est <mark>indispensable de valider</mark> la conformité du code selon le standard décrit dans <cite>HTML5 Standard Reference</cite>.
    </p>

    <details open>
        <summary>Cliquez ici pour voir la définition du microcontrôleur</summary>
        <p>Un <strong>microcontrôleur</strong> est un circuit intégré rassemblant un processeur, de la mémoire vive et Flash, et des ports d'entrées/sorties.</p>
    </details>
</body>
</html>

```

---

## Atelier 3 : Intégration Multimédia Accessible (Images, Audio, Vidéo)

* **Objectif :** Intégrer des fichiers multimédias avec légendes autonomes et contrôles de lecture.

### Solution :

```html
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="utf-8">
    <title>Médias et Objets Connectés</title>
</head>
<body>
    <h2>Démonstrations Multimédias</h2>

    <!-- Image avec Figure -->
    <figure>
        <img src="esp32_pinout.png" alt="Brochage des broches GPIO de la carte ESP32" width="400">
        <figcaption>Figure 1 : Schéma de brochage de la carte microcontrôleur ESP32</figcaption>
    </figure>

    <!-- Fichier Audio -->
    <h3>Son d'avertissement du buzzer :</h3>
    <audio controls>
        <source src="alarme.mp3" type="audio/mpeg">
        <source src="alarme.ogg" type="audio/ogg">
        Votre navigateur ne supporte pas l'élément audio.
    </audio>

    <!-- Fichier Vidéo -->
    <h3>Démonstration de la barrière automatique :</h3>
    <video controls width="480" height="270">
        <source src="barriere_demo.mp4" type="video/mp4">
        Votre navigateur ne supporte pas l'élément vidéo.
    </video>
</body>
</html>

```

---

## Atelier 4 : Navigation Multi-Fenêtres avec `<iframe>`

* **Objectif :** Créer un cadre intégré et charger des pages cibles en utilisant l'attribut `target`.

### Solution :

```html
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="utf-8">
    <title>Centre de Documentation</title>
</head>
<body>
    <h2>Visualiseur de Modules</h2>
    <p>Sélectionnez un document à afficher dans le cadre ci-dessous :</p>
    <p>
        <a href="cours_se.html" target="panneau_affichage">Cours Systèmes d'Exploitation</a> |
        <a href="cours_reseau.html" target="panneau_affichage">Cours Réseaux</a> |
        <a href="cours_iot.html" target="panneau_affichage">Cours IoT</a>
    </p>

    <!-- Cadre intégré -->
    <iframe src="cours_se.html" name="panneau_affichage" width="100%" height="400"></iframe>
</body>
</html>

```

---

## Atelier 5 : Tableaux Complexes avec Regroupement (`colspan` / `rowspan`)

* **Objectif :** Concevoir le tableau récapitulatif des composants d'un système connecté.

### Solution :

```html
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="utf-8">
    <title>Tableau des Composants</title>
</head>
<body>
    <h2>Inventaire du Matériel de Laboratoire</h2>
    <table border="1" width="80%">
        <caption>Liste des composants électroniques pour 3ème SI</caption>
        <thead>
            <tr>
                <th>Catégorie</th>
                <th>Composant</th>
                <th>Type de Signal</th>
                <th>Broche ESP32</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td rowspan="2">Capteurs (Entrées)</td>
                <td>DHT11</td>
                <td>Numérique</td>
                <td>GPIO 15</td>
            </tr>
            <tr>
                <td>Photorésistance (LDR)</td>
                <td>Analogique (ADC)</td>
                <td>GPIO 34</td>
            </tr>
            <tr>
                <td rowspan="2">Actionneurs (Sorties)</td>
                <td>LED Rouge</td>
                <td>Numérique / PWM</td>
                <td>GPIO 2</td>
            </tr>
            <tr>
                <td>Servomoteur SG90</td>
                <td>Signal PWM (50 Hz)</td>
                <td>GPIO 13</td>
            </tr>
        </tbody>
        <tfoot>
            <tr>
                <th colspan="3">Nombre Total de Composants</th>
                <td>4 modules</td>
            </tr>
        </tfoot>
    </table>
</body>
</html>

```

---

## Atelier 6 : Formulaire d'Authentification et Saisie Sécurisée

* **Objectif :** Créer un formulaire d'inscription avec validation native HTML5 (`text`, `email`, `password`, `tel`).

### Solution :

```html
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="utf-8">
    <title>Inscription Plateforme</title>
</head>
<body>
    <h2>Formulaire d'Inscription Élève</h2>
    <form action="enregistrer.php" method="post">
        <fieldset>
            <legend>Informations Personnelles</legend>
            <p>
                <label for="nom">Nom :</label>
                <input type="text" id="nom" name="nom" placeholder="Votre nom" required maxlength="30">
            </p>
            <p>
                <label for="prenom">Prénom :</label>
                <input type="text" id="prenom" name="prenom" placeholder="Votre prénom" required maxlength="30">
            </p>
            <p>
                <label for="mail">Adresse Email :</label>
                <input type="email" id="mail" name="email" placeholder="nom@domaine.tn" required>
            </p>
            <p>
                <label for="telephone">Téléphone :</label>
                <input type="tel" id="telephone" name="telephone" placeholder="216XXXXXXXX" required>
            </p>
            <p>
                <label for="pwd">Mot de passe :</label>
                <input type="password" id="pwd" name="password" required minlength="8">
            </p>
            <p>
                <input type="submit" value="S'inscrire">
                <input type="reset" value="Effacer">
            </p>
        </fieldset>
    </form>
</body>
</html>

```

---

## Atelier 7 : Formulaire de Paramétrage Numérique et Temporel avec `<output>`

* **Objectif :** Créer un formulaire exploitant `range`, `number`, `date`, `time` et `<output>` pour configurer un capteur.

### Solution :

```html
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="utf-8">
    <title>Configuration du Système</title>
</head>
<body>
    <h2>Paramétrage de la Station Météo</h2>
    <form action="config.php" method="get">
        <fieldset>
            <legend>Seuils et Programmation</legend>
            <p>
                <label for="date_debut">Date d'activation :</label>
                <input type="date" id="date_debut" name="date_act" value="2026-09-15" required>
            </p>
            <p>
                <label for="heure_debut">Heure de relevé :</label>
                <input type="time" id="heure_debut" name="heure_act" value="08:00" required>
            </p>
            <p>
                <label for="seuil_temp">Température d'alerte (°C) :</label>
                <input type="number" id="seuil_temp" name="temp_max" min="0" max="60" value="35" step="0.5">
            </p>
            <p>
                <label for="intensite">Luminosité d'éclairage :</label>
                <input type="range" id="intensite" name="lum" min="0" max="100" value="50" oninput="val_out.value = intensite.value">
                <output id="val_out" name="val_out">50</output> %
            </p>
            <p>
                <input type="submit" value="Sauvegarder">
            </p>
        </fieldset>
    </form>
</body>
</html>

```

---

## Atelier 8 : Choix Multiples, Listes Déroulantes et Zones de Texte

* **Objectif :** Manipuler les boutons radio exclusifs, les cases à cocher, les listes `<select>` et `<textarea>`.

### Solution :

```html
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="utf-8">
    <title>Fiche de Choix de Projet</title>
</head>
<body>
    <h2>Choix du Projet de Fin d'Année</h2>
    <form action="choix.php" method="post">
        <fieldset>
            <legend>Sélection du Sujet</legend>
            
            <p>Classe :
                <select name="classe" id="classe">
                    <option value="3si1">3ème Sciences Info 1</option>
                    <option value="3si2" selected>3ème Sciences Info 2</option>
                </select>
            </p>

            <p>Domaine du projet :
                <input type="radio" id="p1" name="domaine" value="iot" checked> <label for="p1">Domotique / IoT</label>
                <input type="radio" id="p2" name="domaine" value="web"> <label for="p2">Application Web</label>
                <input type="radio" id="p3" name="domaine" value="bd"> <label for="p3">Base de Données</label>
            </p>

            <p>Capteurs à utiliser :
                <input type="checkbox" id="c1" name="capteurs[]" value="dht"> <label for="c1">DHT11</label>
                <input type="checkbox" id="c2" name="capteurs[]" value="ldr" checked> <label for="c2">LDR</label>
                <input type="checkbox" id="c3" name="capteurs[]" value="us"> <label for="c3">Ultrasons HC-SR04</label>
            </p>

            <p>
                <label for="desc">Description sommaire du projet :</label><br>
                <textarea id="desc" name="description" rows="4" cols="45" placeholder="Décrivez votre idée en quelques lignes..."></textarea>
            </p>

            <p>
                <input type="submit" value="Valider mon choix">
            </p>
        </fieldset>
    </form>
</body>
</html>

```

---

## Atelier 9 : Intégration des Événements HTML Natifs

* **Objectif :** Associer des événements utilisateur (`onfocus`, `onblur`, `onchange`, `onclick`, `onload`) à des actions de mise en forme.

### Solution :

```html
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="utf-8">
    <title>Formulaire Événementiel</title>
</head>
<body onload="alert('Bienvenue sur l\'espace de saisie !')">
    <h2>Interactivité avec Événements HTML</h2>
    <form>
        <p>
            <label for="champ_nom">Nom complet :</label>
            <input type="text" id="champ_nom" 
                   onfocus="this.style.backgroundColor='#ffffcc'" 
                   onblur="this.style.backgroundColor='#ffffff'"
                   placeholder="Cliquez pour saisir">
        </p>
        <p>
            <label for="menu_action">Action sur l'équipement :</label>
            <select id="menu_action" onchange="alert('Action sélectionnée : ' + this.value)">
                <option value="rien">-- Choisir --</option>
                <option value="demarrer">Démarrer le moteur</option>
                <option value="arreter">Arrêter le moteur</option>
            </select>
        </p>
        <p>
            <input type="button" value="Tester la connexion" onclick="alert('Connexion avec l\'ESP32 établie avec succès !')">
        </p>
    </form>
</body>
</html>

```

---

## Atelier 10 : Projet Intégrateur — Tableau de Bord Web Complet pour Station IoT

* **Objectif :** Réaliser une page HTML5 complète intégrant l'ensemble des notions du programme (structure sémantique, tableau de bord, contrôles de formulaire, médias et conformité aux standards).

### Code Source Complet (`dashboard.html`) :

```html
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tableau de Bord - Station Connectée 3SI</title>
</head>
<body>
    <header>
        <h1>Tableau de Bord - Station Météo Intelligente</h1>
        <p>Supervision en temps réel et commande de la carte ESP32</p>
    </header>

    <nav>
        <a href="#mesures">Dernières Mesures</a> |
        <a href="#commande">Télécommande</a> |
        <a href="#historique">Historique</a>
    </nav>

    <main>
        <!-- Section 1 : Visualisation des Relevés -->
        <section id="mesures">
            <h2>État Actuel des Capteurs</h2>
            <table border="1" width="100%">
                <caption>Relevé instantané (Salle Informatique)</caption>
                <thead>
                    <tr>
                        <th>Grandeur</th>
                        <th>Valeur Mesurée</th>
                        <th>Statut</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Température</td>
                        <td><strong>24.5 °C</strong></td>
                        <td>Normale</td>
                    </tr>
                    <tr>
                        <td>Humidité</td>
                        <td><strong>58 %</strong></td>
                        <td>Optimale</td>
                    </tr>
                    <tr>
                        <td>Luminosité</td>
                        <td><strong>3100 / 4095</strong></td>
                        <td>Jour</td>
                    </tr>
                </tbody>
            </table>
        </section>

        <!-- Section 2 : Commande des Actionneurs -->
        <section id="commande">
            <h2>Panneau de Commande à Distance</h2>
            <form action="actionner.php" method="post">
                <fieldset>
                    <legend>Pilotage des Sorties</legend>
                    <p>
                        Mode d'éclairage :
                        <input type="radio" id="led_off" name="etat_led" value="0" checked> <label for="led_off">Éteint</label>
                        <input type="radio" id="led_on" name="etat_led" value="1"> <label for="led_on">Allumé</label>
                    </p>
                    <p>
                        <label for="pos_servo">Angle de la barrière (Servomoteur) :</label>
                        <input type="range" id="pos_servo" name="angle" min="0" max="180" value="0" step="10" oninput="out_angle.value = pos_servo.value">
                        <output id="out_angle" name="out_angle">0</output> °
                    </p>
                    <p>
                        <label for="date_mesure">Date du relevé :</label>
                        <input type="date" id="date_mesure" name="date_mesure" value="2026-08-20">
                    </p>
                    <p>
                        <input type="submit" value="Envoyer les commandes">
                        <input type="reset" value="Rétablir">
                    </p>
                </fieldset>
            </form>
        </section>

        <!-- Section 3 : Informations et Schéma -->
        <aside id="historique">
            <h2>Schéma du Dispositif</h2>
            <figure>
                <img src="montage_station.jpg" alt="Photo du montage ESP32 avec capteurs DHT11 et LDR" width="300">
                <figcaption>Dispositif expérimental connecté en Wi-Fi local</figcaption>
            </figure>
            <details>
                <summary>Détails sur l'adresse IP du serveur</summary>
                <p>L'ESP32 est accessible sur le réseau local à l'adresse <code>http://192.168.1.50</code>.</p>
            </details>
        </aside>
    </main>

    <footer>
        <address>
            Conçu par la classe de 3ème Sciences de l'Informatique - Contact : <a href="mailto:support@sti3si.tn">support@sti3si.tn</a>
        </address>
        <p>&copy; 2026 Projet STI - Tous droits réservés.</p>
    </footer>
</body>
</html>

```