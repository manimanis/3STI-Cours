Voici le guide complet et détaillé pour le **Développement Web** en **3ème Sciences de l'Informatique (STI)**, structuré en trois grandes parties conformes au programme officiel : **HTML5**, **CSS3** et **JavaScript**. Chaque partie contient le cours exhaustif suivi de **10 exercices variés avec leurs corrigés**.

---

# PARTIE 1 : HTML5 (Structuration, Médias et Formulaires)

---

## 1. Cours Détaillé HTML5

### A. Structure globale et balises d'en-tête

Un document HTML5 respecte une hiérarchie stricte :

* `<!DOCTYPE html>` : Déclare le type de document en HTML5.
* `<html>` : Racine du document avec l'attribut de langue `lang="fr"`.
* `<head>` : Contient les métadonnées non affichées directement :
* `<meta charset="utf-8">` : Encodage des caractères.
* `<title>` : Titre de l'onglet de la page.
* `<link rel="stylesheet" href="style.css">` : Liaison avec une feuille de style externe.
* `<script src="script.js"></script>` : Intégration d'un script JavaScript externe.


* `<body>` : Corps du document contenant tout le contenu visible.

---

### B. Balises de structuration sémantique

HTML5 introduit des balises spécifiques pour donner du sens à la mise en page :

* `<header>` : En-tête de la page ou d'une section (logo, titre principal).
* `<nav>` : Zone dédiée aux liens de navigation (menus).
* `<main>` : Contenu principal et unique de la page.
* `<section>` : Section thématique du document.
* `<article>` : Bloc de contenu indépendant et réutilisable (article de blog, fiche produit).
* `<aside>` : Contenu secondaire ou périphérique (barre latérale, liens connexes).
* `<footer>` : Pied de page (droits d'auteur, contacts).

---

### C. Conteneurs et éléments de texte

* **Conteneurs :** `<div>` (bloc générique pour regrouper des éléments), `<span>` (conteneur en ligne pour styliser une portion de texte), `<iframe>` (intégration d'une page externe, attributs `src`, `name`).
* **Titres et paragraphes :** `<h1>` à `<h6>` (niveaux de titres), `<p>` (paragraphe), `<hr>` (ligne horizontale), `<br>` (retour à la ligne).
* **Mise en valeur :** `<strong>` (texte important en gras), `<em>` (emphase en italique), `<mark>` (texte surligné), `<u>` (souligné), `<sup>` (exposant), `<sub>` (indice).
* **Sémantique textuelle :** `<address>` (coordonnées de l'auteur), `<cite>` (titre d'une œuvre), `<output>` (résultat d'un calcul ou d'une action utilisateur), `<details>` et `<summary>` (bloc dépliable/repliable).

---

### D. Médias, Listes et Tableaux

* **Images :** `<img src="photo.jpg" alt="Description">`.
* **Figures :** `<figure>` (conteneur média autonome) et `<figcaption>` (légende associée).
* **Audio et Vidéo :**
```html
<audio controls src="audio.mp3">Votre navigateur ne supporte pas l'audio.</audio>
<video controls width="400">
    <source src="film.mp4" type="video/mp4">
</video>

```


* **Listes :**
* *Non ordonnées (à puces) :* `<ul>` et `<li>`.
* *Ordonnées (numérotées) :* `<ol>` (attributs `type`, `start`, `reversed`) et `<li>`.


* **Tableaux :** `<table>`, `<caption>` (légende), `<thead>`, `<tbody>`, `<tfoot>`, `<tr>` (ligne), `<th>` (cellule d'en-tête), `<td>` (cellule de données).

---

### E. Formulaires interactifs

Balise conteneur : `<form action="traitement.php" method="post" target="_self">`

* `<fieldset>` et `<legend>` : Regroupent visuellement des champs avec un titre.
* `<label for="id_champ">` : Libellé accessible associé à un champ.
* **Champs de saisie `<input>` :**
* Types textuels : `text`, `email`, `tel`, `password`.
* Types numériques et temporels : `number`, `range` (avec `min`, `max`, `step`), `date`, `time`.
* Choix : `checkbox` (cases à cocher multiples), `radio` (bouton d'option unique avec même attribut `name`).
* Boutons : `submit` (envoi), `reset` (réinitialisation), `button` (bouton générique).
* Attributs : `name`, `value`, `placeholder`, `required`, `readonly`, `disabled`, `checked`.


* **Zone multiligne :** `<textarea name="msg" rows="4" cols="50"></textarea>`.
* **Liste déroulante :**
```html
<select name="ville" id="ville">
    <option value="tunis">Tunis</option>
    <option value="sousse" selected>Sousse</option>
</select>

```


* **Événements HTML :** `onload`, `onclick`, `onfocus`, `onblur`, `oninput`, `onchange`.

---

## 2. Exercices d'Application : HTML5 (10 Exercices)

### Exercice 1 (QCM)

Quelle balise HTML5 permet d'afficher un bloc dépliable avec un titre cliquable ?

* A. `<section>` et `<header>`
* B. `<details>` et `<summary>`
* C. `<div>` et `<span>`
* D. `<figure>` et `<figcaption>`

*Réponse :* **B**

---

### Exercice 2 (Correction de code)

Corrigez les 4 erreurs dans le formulaire suivant :

```html
<form action="save.html" method="POST">
    <label>Nom : <input type="texte" id="nom"></label>
    <label>Email : <input type="mail" required="true"></label>
    <label>Genre : 
        <input type="radio" name="g1" value="H"> Homme
        <input type="radio" name="g2" value="F"> Femme
    </label>
</form>

```

*Corrigé :*

1. `type="texte"` doit être `type="text"`.
2. `type="mail"` doit être `type="email"`.
3. L'attribut `required` s'écrit simplement `required` (sans `="true"`).
4. Les boutons radio d'un même groupe doivent partager le **même `name**` (ex. `name="genre"` pour les deux).

---

### Exercice 3 (Association Balises / Rôles)

Reliez chaque balise HTML5 à son rôle sémantique :

* 1. `<aside>` $\rightarrow$ a. Résultat d'un calcul ou d'une action scriptée.


* 2. `<output>` $\rightarrow$ b. Contenu secondaire souvent affiché en barre latérale.


* 3. `<address>` $\rightarrow$ c. Délimitation du contenu principal unique du document.


* 4. `<main>` $\rightarrow$ d. Coordonnées de contact de l'auteur.



*Réponse :* **1 $\rightarrow$ b, 2 $\rightarrow$ a, 3 $\rightarrow$ d, 4 $\rightarrow$ c**.

---

### Exercice 4 (Structure de tableau)

Écrivez le code HTML d'un tableau à 2 colonnes contenant les en-têtes "Matière" et "Coefficient", ainsi qu'une ligne pour "STI" (coeff 3) et "Algorithmique" (coeff 3).

*Corrigé :*

```html
<table border="1">
    <caption>Coefficients des matières</caption>
    <thead>
        <tr>
            <th>Matière</th>
            <th>Coefficient</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>STI</td>
            <td>3</td>
        </tr>
        <tr>
            <td>Algorithmique</td>
            <td>3</td>
        </tr>
    </tbody>
</table>

```

---

### Exercice 5 (Intégration Média sémantique)

Écrivez le code HTML pour insérer une image `schema.png` accompagnée de la légende "Figure 1 : Architecture client-serveur", en utilisant les balises sémantiques adaptées.

*Corrigé :*

```html
<figure>
    <img src="schema.png" alt="Architecture client-serveur">
    <figcaption>Figure 1 : Architecture client-serveur</figcaption>
</figure>

```

---

### Exercice 6 (Liste ordonnée personnalisée)

Créez une liste ordonnée en chiffres romains majuscules (type `I`), débutant au numéro 3 (`start="3"`), avec deux éléments : "Phase de conception" et "Phase de développement".

*Corrigé :*

```html
<ol type="I" start="3">
    <li>Phase de conception</li>
    <li>Phase de développement</li>
</ol>

```

---

### Exercice 7 (Formulaire avec contraintes)

Rédigez un champ `<input>` pour saisir un âge compris entre 15 et 25 ans, obligatoire, avec la valeur 18 affichée par défaut.

*Corrigé :*

```html
<label for="age">Âge :</label>
<input type="number" id="age" name="age" min="15" max="25" value="18" required>

```

---

### Exercice 8 (Événements HTML)

Indiquez pour chaque événement HTML le moment où il se déclenche :

1. `onfocus`
2. `onblur`
3. `oninput`
4. `onchange`

*Corrigé :*

1. `onfocus` : Lorsque l'élément reçoit le focus (sélection au clic ou tabulation).
2. `onblur` : Lorsque l'élément perd le focus.
3. `oninput` : Immédiatement dès qu'une valeur est modifiée dans un champ.
4. `onchange` : Lorsque la valeur a été modifiée et que l'utilisateur valide/quitte le champ.

---

### Exercice 9 (Intégration de cadre `<iframe>`)

Écrivez le code permettant d'intégrer une page externe `carte.html` dans un cadre de dimensions $400 \times 300$ pixels nommé `fenetre_carte`.

*Corrigé :*

```html
<iframe src="carte.html" name="fenetre_carte" width="400" height="300"></iframe>

```

---

### Exercice 10 (Squelette complet de page web)

Concevez une page HTML5 complète respectant l'organisation sémantique :

* Un en-tête `<header>` avec le titre `Mon Projet 3SI`.
* Un menu `<nav>` avec 2 liens : `Accueil` et `Contact`.
* Un corps `<main>` contenant une `<section>`.
* Un pied de page `<footer>` avec la mention `© 2026 - Section SI`.

*Corrigé :*

```html
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="utf-8">
    <title>Projet 3SI</title>
</head>
<body>
    <header>
        <h1>Mon Projet 3SI</h1>
    </header>
    <nav>
        <a href="#accueil">Accueil</a> | <a href="#contact">Contact</a>
    </nav>
    <main>
        <section>
            <h2>Présentation</h2>
            <p>Bienvenue sur notre site de technologies informatiques.</p>
        </section>
    </main>
    <footer>
        <p>&copy; 2026 - Section SI</p>
    </footer>
</body>
</html>

```

---

# PARTIE 2 : CSS3 (Styles, Mise en Page et Animations)

---

## 1. Cours Détaillé CSS3

### A. Sélecteurs CSS

* **Sélecteur universel :** `* { margin: 0; box-sizing: border-box; }`
* **Sélecteur de type (élément) :** `p { color: #333; }`
* **Sélecteur d'identifiant (`#id`) :** `#banniere { height: 200px; }`
* **Sélecteur de classe (`.class`) :** `.important { font-weight: bold; }`
* **Sélecteur combiné :** `p.important { color: red; }` (s'applique uniquement aux balises `<p>` ayant la classe `important`).
* **Sélecteur de groupe :** `h1, h2, h3 { font-family: Arial, sans-serif; }`

---

### B. Typographie et Arrière-plan

* **Texte :** `font-family`, `font-size` (px, %), `font-weight` (normal, bold), `font-style` (italic), `text-align` (left, center, right, justify), `color`, `text-transform` (uppercase, lowercase, capitalize), `text-shadow: 2px 2px 4px #888;`.
* **Super-propriété `font` :** `font: italic bold 16px Arial, sans-serif;`.
* **Arrière-plan :** `background-color`, `background-image: url('bg.png')`, `background-repeat` (repeat, no-repeat, repeat-x, repeat-y), `background-size` (cover, contain, 100%).
* **Super-propriété `background` :** `background: #f0f0f0 url('bg.png') no-repeat center;`.

---

### C. Modèle de boîte (*Box Model*), Bordures et Positionnement

* **Marges et dimensions :** `width`, `height`, `margin` (externe), `padding` (interne).
* **Bordures :** `border: 2px solid #000;`, `border-radius: 10px;` (coins arrondis).
* **Affichage (`display`) :** `block`, `inline`, `inline-block`, `none`.
* **Positionnement (`position`) :**
* `static` : Position normale dans le flux.
* `relative` : Décalage par rapport à sa position normale (`top`, `left`, etc.).
* `absolute` : Positionné par rapport à son premier parent positionné.
* `fixed` : Fixé par rapport à la fenêtre du navigateur (ne défile pas).
* `sticky` : Reste collé lors du défilement.


* **Flottement et débordement :** `float: left|right|none;`, `overflow: hidden|auto|scroll|visible;`.
* **Ombres et opacité :** `box-shadow: 5px 5px 10px rgba(0,0,0,0.3);`, `opacity: 0.8;`.
* **Filtres d'images :** `filter: blur(5px);`, `filter: grayscale(100%);`, `filter: invert(100%);`.

---

### D. Tableaux et Listes

* **Tableaux :** `border-collapse: collapse;` (fusion des bordures), `table-layout: fixed;`.
* **Listes :** `list-style-type: circle|square|upper-roman|lower-alpha|none;`, `list-style-position: inside|outside;`, `list-style-image: url('puce.png');`.

---

### E. Transitions et Animations CSS3

* **Transitions :**
* `transition-property: all;`
* `transition-duration: 0.5s;`
* `transition-delay: 0.1s;`
* Super-propriété : `transition: all 0.5s ease-in-out;`


* **Animations :**
```css
@keyframes clignoter {
    0%   { opacity: 1; }
    50%  { opacity: 0.2; }
    100% { opacity: 1; }
}
.element-anime {
    animation-name: clignoter;
    animation-duration: 2s;
    animation-iteration-count: infinite;
    animation-direction: alternate;
    /* Super-propriété : animation: clignoter 2s infinite alternate; */
}

```



---

## 2. Exercices d'Application : CSS3 (10 Exercices)

### Exercice 1 (QCM)

Quelle propriété CSS permet de fusionner les bordures doubles d'un tableau en une bordure unique ?

* A. `border-style: merge;`
* B. `border-collapse: collapse;`
* C. `table-layout: fixed;`
* D. `border-spacing: 0;`

*Réponse :* **B**

---

### Exercice 2 (Calcul de largeur de boîte)

Soit la règle CSS suivante appliquée à un élément `<div>` :

```css
div {
    width: 300px;
    padding: 20px;
    border: 5px solid black;
    margin: 15px;
}

```

Quelle est la largeur totale occupée par cette boîte dans la mise en page (selon le modèle standard) ?

*Corrigé :*


$$\text{Largeur totale} = \text{width} + 2 \times \text{padding} + 2 \times \text{border} + 2 \times \text{margin}$$

$$\text{Largeur totale} = 300 + 40 + 10 + 30 = \mathbf{380\text{ px}}$$

---

### Exercice 3 (Sélecteurs complexes)

Écrivez la règle CSS permettant de colorer en vert le texte de tous les paragraphes `<p>` appartenant à la classe `.astuce` et ayant pour identifiant `#alerte`.

*Corrigé :*

```css
p#alerte.astuce {
    color: green;
}

```

---

### Exercice 4 (Coins arrondis et Ombre)

Créez une classe `.carte` appliquant :

* Un arrière-plan blanc.
* Des coins arrondis de 12 px.
* Une ombre portée de 4 px vers la droite, 4 px vers le bas, un flou de 8 px de couleur grise `#888888`.

*Corrigé :*

```css
.carte {
    background-color: #ffffff;
    border-radius: 12px;
    box-shadow: 4px 4px 8px #888888;
}

```

---

### Exercice 5 (Positionnement fixe)

Écrivez le code CSS pour positionner un menu de navigation (`<nav>`) en haut de l'écran de manière à ce qu'il reste fixe lors du défilement de la page, sur toute la largeur de l'écran.

*Corrigé :*

```css
nav {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 1000;
}

```

---

### Exercice 6 (Filtres d'images)

Rédigez la règle CSS permettant d'afficher toutes les images `<img>` de la classe `.noir-et-blanc` en niveaux de gris complets.

*Corrigé :*

```css
img.noir-et-blanc {
    filter: grayscale(100%);
}

```

---

### Exercice 7 (Gestion du débordement)

Un bloc `<div id="texte-long">` de hauteur fixe 150 px contient un texte volumineux. Écrivez la règle CSS pour afficher une barre de défilement verticale uniquement lorsque le texte dépasse.

*Corrigé :*

```css
#texte-long {
    height: 150px;
    overflow-y: auto;
}

```

---

### Exercice 8 (Effet de Transition)

Créez une règle sur les boutons `.btn` qui change leur couleur d'arrière-plan de bleu (`#007bff`) à rouge (`#dc3545`) avec une transition fluide de 0.4 seconde lors du survol de la souris (`:hover`).

*Corrigé :*

```css
.btn {
    background-color: #007bff;
    color: white;
    transition: background-color 0.4s ease;
}

.btn:hover {
    background-color: #dc3545;
}

```

---

### Exercice 9 (Animation `@keyframes`)

Définissez une animation nommée `agrandir` qui fait passer la taille d'un élément de 100 px à 150 px de largeur, et appliquez-la à la classe `.zoom` sur une durée de 3 secondes en boucle infinie.

*Corrigé :*

```css
@keyframes agrandir {
    from {
        width: 100px;
    }
    to {
        width: 150px;
    }
}

.zoom {
    animation: agrandir 3s infinite alternate;
}

```

---

### Exercice 10 (Personnalisation de liste)

Écrivez le code CSS pour supprimer les puces standard d'une liste `<ul>` portant la classe `.menu-horizontal` et afficher ses éléments `<li>` côte à côte avec une marge droite de 15 px.

*Corrigé :*

```css
ul.menu-horizontal {
    list-style-type: none;
    padding: 0;
    margin: 0;
}

ul.menu-horizontal li {
    display: inline-block;
    margin-right: 15px;
}

```

---

# PARTIE 3 : JAVASCRIPT (Interactivité et Manipulation du DOM)

---

## 1. Cours Détaillé JavaScript

### A. Emplacement, Variables et Types de Données

* **Emplacement :** Dans la page entre `<script>...</script>` ou via `<script src="fichier.js"></script>`.
* **Déclaration :**
* `let x = 10;` : Variable modifiable à portée de bloc.
* `const PI = 3.14;` : Constante non réassignable.


* **Types de données :** `string`, `number` (entier/réel), `boolean` (true/false), `array` (``), `date`.

---

### B. Instructions d'Entrée / Sortie et Conversion

* **Entrées :** `let prenom = prompt("Entrez votre prénom :");`
* **Sorties :** `alert("Bonjour");`, `document.write("Texte");`, `element.innerHTML = "<b>Nouveau contenu</b>";`.
* **Conversions et vérifications :**
* `Number("45")` $\rightarrow$ `45` (retourne `NaN` si non convertible).
* `parseInt("101", 2)` $\rightarrow$ conversion en entier dans la base $b$ (ici base binaire).
* `parseFloat("12.5")` $\rightarrow$ `12.5`.
* `isNaN(val)` : Retourne `true` si `val` n'est pas un nombre.
* `n.toString()` : Convertit le nombre `n` en chaîne.



---

### C. Objets Globaux et Méthodes Prédéfinies

#### 1. Objet Chaîne (`String`)

* `ch.length` : Longueur de la chaîne.
* `ch.charAt(p)` ou `ch[p]` : Caractère à la position `p`.
* `ch.indexOf(motif, [p])` : Première position du motif (ou -1).
* `ch.lastIndexOf(motif, [p])` : Dernière position du motif.
* `ch.substring(debut, fin)` : Sous-chaîne de l'indice `debut` à `fin` exclu.
* `ch.replace(ch1, ch2)` : Remplace la 1ère occurrence de `ch1` par `ch2`.
* `ch.toLowerCase()` / `ch.toUpperCase()` : Conversion en minuscules / majuscules.
* `ch.trim()` : Supprime les espaces superflus au début et à la fin.
* `ch.charCodeAt(p)` : Code ASCII du caractère à l'indice `p`.
* `String.fromCharCode(code1, code2, ...)` : Construit une chaîne à partir de codes ASCII.

#### 2. Objet Mathématique (`Math`)

* `Math.abs(x)` (valeur absolue), `Math.sqrt(x)` (racine carrée), `Math.round(x)` (arrondi au plus proche), `Math.trunc(x)` (partie entière tronquée), `Math.random()` (réel aléatoire dans $[0, 1[$).

#### 3. Objet Date

* `let d = new Date();` : Date et heure actuelles.
* `d.getDate()` (jour du mois de 1 à 31), `d.getMonth()` (mois de 0 à 11), `d.getFullYear()` (année sur 4 chiffres), `d.toString()`.

#### 4. Tableaux (`Array`)

* Déclaration : `let tab = ["STI", "Algorithmique", "BD"];`
* Propriété : `tab.length`.

---

### D. Structures de Contrôle et Fonctions

* **Conditionnelles :**
```javascript
if (note >= 10) {
    mention = "Admis";
} else if (note >= 8) {
    mention = "Contrôle";
} else {
    mention = "Ajourné";
}

```


```javascript
switch (code) {
    case 1: desc = "Admin"; break;
    case 2: desc = "Élève"; break;
    default: desc = "Invité";
}

```


* **Boucles :** `for (let i = 0; i < n; i++)`, `while (condition)`, `do { ... } while (condition);`.
* **Fonctions :**
```javascript
function calculerSurface(longueur, largeur) {
    return longueur * largeur;
}

```



---

### E. Manipulation du DOM (Document Object Model)

* **Sélection par identifiant :** `let el = document.getElementById("monId");`
* **Modification du contenu :** `el.innerHTML = "Nouveau texte";`
* **Modification de la valeur d'un champ :** `document.getElementById("age").value = 18;`
* **Propriétés de formulaire :**
* `checkbox.checked = true / false`
* `select.selectedIndex` : Indice de l'option choisie.
* `input.disabled = true / false`, `input.readOnly = true / false`


* **Modification dynamique du style CSS :**
```javascript
el.style.color = "red";
el.style.backgroundColor = "#f0f0f0";
el.style.display = "none";

```



---

## 2. Exercices d'Application : JavaScript (10 Exercices)

### Exercice 1 (QCM)

Que renvoie l'instruction JavaScript suivante ?

```javascript
let mot = "Informatique";
alert(mot.substring(2, 6));

```

* A. `"form"`
* B. `"nfor"`
* C. `"formati"`
* D. `"Infor"`

*Réponse :* **A** (les indices 2, 3, 4 et 5 correspondent aux lettres `'f'`, `'o'`, `'r'`, `'m'`).

---

### Exercice 2 (Calcul de moyenne et DOM)

Soit une page contenant deux champs texte `#note1` et `#note2`, et un paragraphe `#resultat`. Écrivez la fonction `calculer()` déclenchée par un clic pour calculer la moyenne et l'afficher dans `#resultat`.

*Corrigé :*

```javascript
function calculer() {
    let n1 = Number(document.getElementById("note1").value);
    let n2 = Number(document.getElementById("note2").value);
    
    if (isNaN(n1) || isNaN(n2)) {
        alert("Veuillez saisir des nombres valides !");
        return;
    }
    
    let moy = (n1 + n2) / 2;
    document.getElementById("resultat").innerHTML = "Moyenne : <b>" + moy.toFixed(2) + "</b>";
}

```

---

### Exercice 3 (Manipulation de chaînes de caractères)

Écrivez une fonction `formaterNom(ch)` qui prend une chaîne en paramètre, supprime les espaces au début/fin et retourne la chaîne avec la première lettre en majuscule et le reste en minuscules.

*Corrigé :*

```javascript
function formaterNom(ch) {
    ch = ch.trim();
    if (ch.length === 0) return "";
    return ch.charAt(0).toUpperCase() + ch.substring(1).toLowerCase();
}

```

---

### Exercice 4 (Validation de formulaire)

Écrivez une fonction `validerMotDePasse()` vérifiant qu'un champ mot de passe (`#pwd`) contient au moins 8 caractères. Si la condition n'est pas remplie, le champ passe avec une bordure rouge et une alerte s'affiche.

*Corrigé :*

```javascript
function validerMotDePasse() {
    let p = document.getElementById("pwd");
    if (p.value.length < 8) {
        p.style.border = "2px solid red";
        alert("Le mot de passe doit comporter au moins 8 caractères !");
        return false;
    } else {
        p.style.border = "1px solid green";
        return true;
    }
}

```

---

### Exercice 5 (Génération de nombre aléatoire)

Écrivez une fonction `tirerDe()` qui retourne un nombre entier aléatoire compris entre 1 et 6 inclus en utilisant l'objet `Math`.

*Corrigé :*

```javascript
function tirerDe() {
    return Math.trunc(Math.random() * 6) + 1;
}

```

---

### Exercice 6 (Interprétation de boucle)

Quelle sera la valeur affichée dans la boîte de dialogue à la fin du script suivant ?

```javascript
let s = 0;
for (let i = 1; i <= 5; i++) {
    if (i % 2 === 0) {
        s += i;
    }
}
alert("Total = " + s);

```

*Corrigé :*
Les nombres pairs entre 1 et 5 sont 2 et 4. Donc $s = 2 + 4 = 6$.
L'affichage sera : `Total = 6`.

---

### Exercice 7 (Manipulation d'objet Date)

Écrivez un script affichant dans un élément `#dateDuJour` la date actuelle sous la forme `JJ/MM/AAAA`.

*Corrigé :*

```javascript
let d = new Date();
let jour = d.getDate();
let mois = d.getMonth() + 1; // getMonth() va de 0 à 11
let annee = d.getFullYear();

if (jour < 10) jour = "0" + jour;
if (mois < 10) mois = "0" + mois;

document.getElementById("dateDuJour").innerHTML = jour + "/" + mois + "/" + annee;

```

---

### Exercice 8 (Contrôle dynamique des styles)

Créez une fonction `changerTheme(couleur)` qui applique la couleur passée en paramètre à l'arrière-plan de la page (`document.body.style.backgroundColor`) et ajuste la couleur du texte en blanc si la couleur est `"black"`.

*Corrigé :*

```javascript
function changerTheme(couleur) {
    document.body.style.backgroundColor = couleur;
    if (couleur === "black") {
        document.body.style.color = "white";
    } else {
        document.body.style.color = "black";
    }
}

```

---

### Exercice 9 (Vérification d'un champ de sélection)

Une liste déroulante `<select id="pays">` contient une première option d'invite à l'indice 0 : `<option value="">-- Choisir un pays --</option>`. Écrivez la fonction `verifierSelection()` qui affiche une alerte si l'utilisateur n'a pas fait de choix valide.

*Corrigé :*

```javascript
function verifierSelection() {
    let sel = document.getElementById("pays");
    if (sel.selectedIndex === 0 || sel.value === "") {
        alert("Veuillez sélectionner un pays dans la liste !");
        return false;
    }
    return true;
}

```

---

### Exercice 10 (Compteur de caractères en temps réel)

Soit une zone de texte `<textarea id="commentaire" oninput="compter()"></textarea>` et un compteur `<span id="nbCarac">0</span>/100`. Écrivez la fonction `compter()` qui met à jour le nombre de caractères en temps réel et colore le compteur en rouge si la taille dépasse 100 caractères.

*Corrigé :*

```javascript
function compter() {
    let txt = document.getElementById("commentaire").value;
    let cpt = document.getElementById("nbCarac");
    let taille = txt.length;
    
    cpt.innerHTML = taille;
    
    if (taille > 100) {
        cpt.style.color = "red";
        cpt.style.fontWeight = "bold";
    } else {
        cpt.style.color = "black";
        cpt.style.fontWeight = "normal";
    }
}

```