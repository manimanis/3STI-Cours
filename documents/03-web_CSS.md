# PARTIE 1 : COURS DÉTAILLÉ SUR LE LANGAGE CSS3

---

## Chapitre 1 : Introduction, Syntaxe et Intégration

### 1. Rôle du CSS3

Le **CSS3** (*Cascading Style Sheets*, version 3) est le langage de mise en forme chargé de séparer la structure sémantique d'un document (gérée par le HTML5) de sa présentation visuelle (polices, couleurs, marges, dispositions, transitions et animations).

---

### 2. Syntaxe d'une Règle CSS

Une feuille de style est une suite de règles. Chaque règle comprend :

* Un **sélecteur** (qui désigne le ou les éléments HTML à styliser).
* Un **bloc de déclarations** entre accolades `{ ... }`, composé d'une ou plusieurs paires `propriété: valeur;`.

```css
selecteur {
    propriete1: valeur;
    propriete2: valeur;
}

```

---

### 3. Les Trois Méthodes d'Intégration du CSS

1. **Feuille de style externe (Méthode recommandée) :**
Le code CSS est placé dans un fichier séparé portant l'extension `.css`, relié dans l'en-tête `<head>` du document HTML via la balise `<link>` :
```html
<link rel="stylesheet" href="style.css" type="text/css">

```


2. **Feuille de style interne :**
Les règles sont écrites directement dans la balise `<style>` située dans le `<head>` :
```html
<style type="text/css">
    body { background-color: #f4f4f4; }
</style>

```


3. **Style en ligne (*Inline*) :**
Défini directement sur une balise HTML via l'attribut universel `style` :
```html
<p style="color: red; font-size: 18px;">Texte stylisé en ligne</p>

```



---

## Chapitre 2 : Les Sélecteurs CSS3

Les sélecteurs permettent de cibler précisément un ou plusieurs éléments dans l'arborescence HTML :

```
+-------------------+----------------------+-----------------------------------------------+
| Type de sélecteur | Syntaxe              | Description et Exemple                        |
+-------------------+----------------------+-----------------------------------------------+
| Universel         | *                    | Cible TOUS les éléments du document.          |
|                   |                      | * { margin: 0; padding: 0; }                  |
+-------------------+----------------------+-----------------------------------------------+
| De type (élément) | nom_balise           | Cible toutes les balises de ce type.          |
|                   |                      | p { color: #333333; }                         |
+-------------------+----------------------+-----------------------------------------------+
| D'identifiant     | #id                  | Cible l'unique élément ayant cet id.          |
|                   |                      | #banniere { height: 150px; }                  |
+-------------------+----------------------+-----------------------------------------------+
| De classe         | .classe              | Cible tous les éléments partageant la classe. |
|                   |                      | .important { font-weight: bold; }             |
+-------------------+----------------------+-----------------------------------------------+
| Combiné           | balise.classe        | Cible uniquement la balise ayant cette classe.|
|                   |                      | p.alerte { color: red; }                      |
+-------------------+----------------------+-----------------------------------------------+
| De groupe         | sel1, sel2, sel3     | Applique les mêmes styles à plusieurs cibles. |
|                   |                      | h1, h2, h3 { font-family: Arial; }            |
+-------------------+----------------------+-----------------------------------------------+

```

---

## Chapitre 3 : Typographie, Couleurs et Arrière-plans

### 1. Propriétés de Mise en Forme du Texte

* `font-family` : Familles de polices par ordre de préférence (ex. `font-family: "Segoe UI", Tahoma, Arial, sans-serif;`).
* `font-size` : Taille du texte (exprimée en pixels `px` ou en pourcentage `%`).
* `font-weight` : Graisse de la police (`normal`, `bold`, `bolder`, `lighter`).
* `font-style` : Style de la police (`normal`, `italic`).
* **Super-propriété `font` :** Combine style, graisse, taille et famille :
```css
font: italic bold 16px Arial, sans-serif;

```


* `color` : Couleur du texte :
* Par nom prédéfini : `red`, `blue`, `black`.
* En hexadécimal : `#007BFF`, `#333`.
* En notation RGB / RGBA : `rgb(34, 139, 34)` ou `rgba(0, 0, 0, 0.7)` (avec canal alpha de transparence).


* `text-align` : Alignement horizontal (`left`, `center`, `right`, `justify`).
* `text-transform` : Casse du texte (`uppercase` : MAJUSCULES, `lowercase` : minuscules, `capitalize` : Première Lettre En Capitale, `none`).
* `text-shadow` : Ombre portée sur le texte (Décalage X, Décalage Y, Rayon de flou, Couleur) :
```css
text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);

```



---

### 2. Propriétés d'Arrière-plan (*Background*)

* `background-color` : Couleur de fond de l'élément (ex. `#ffffff`).
* `background-image` : Image d'arrière-plan ou dégradé :
* Image : `background-image: url('motif.png');`
* Dégradé linéaire : `background-image: linear-gradient(to right, #007bff, #00c6ff);`


* `background-repeat` : Répétition de l'image (`repeat`, `repeat-x`, `repeat-y`, `no-repeat`).
* `background-size` : Dimension de l'image de fond (`cover`, `contain`, `100% 100%`, ou dimensions en `px`).
* **Super-propriété `background` :**
```css
background: #f8f9fa url('fond.jpg') no-repeat center / cover;

```



---

## Chapitre 4 : Le Modèle de Boîte (*Box Model*), Bordures et Tableaux

### 1. Le Modèle de Boîte Standard

Chaque élément HTML affiché à l'écran est représenté comme une boîte rectangulaire composée de 4 zones concentriques :

```
+-------------------------------------------------------------+
| MARGE EXTERNE (margin)                                      |
|   +-------------------------------------------------------+ |
|   | BORDURE (border)                                      | |
|   |   +-------------------------------------------------+ | |
|   |   | MARGE INTERNE (padding)                         | | |
|   |   |   +-------------------------------------------+ | | |
|   |   |   | CONTENU REEL (width x height)             | | | |
|   |   |   +-------------------------------------------+ | | |
|   |   +-------------------------------------------------+ | |
|   +-------------------------------------------------------+ |
+-------------------------------------------------------------+

```

* **Largeur totale occupée par un élément :**

$$\text{Largeur totale} = \text{width} + 2 \times \text{padding} + 2 \times \text{border} + 2 \times \text{margin}$$



---

### 2. Marges et Dimensions

* `width` et `height` : Largeur et hauteur du contenu (en `px` ou `%`).
* `padding` : Marge intérieure (entre le contenu et la bordure).
* `margin` : Marge extérieure (espace autour de la boîte). `margin: 0 auto;` permet de centrer horizontalement un bloc de largeur fixe.
* **Notation abrégée (4 côtés dans le sens horaire : Haut, Droite, Bas, Gauche) :**
```css
margin: 10px 20px 15px 5px; /* Haut Droite Bas Gauche */
padding: 10px 20px;          /* Haut/Bas = 10px, Gauche/Droite = 20px */

```



---

### 3. Bordures et Effets de Boîte

* `border-width` : Épaisseur (`thin`, `medium`, `thick`, ou en `px`).
* `border-style` : Style du trait (`solid`, `dashed`, `dotted`, `double`, `none`).
* `border-color` : Couleur de la bordure.
* `border-radius` : Rayon d'arrondi des angles (en `px` ou `%`). `border-radius: 50%;` transforme une boîte carrée en cercle parfait.
* **Super-propriété `border` :** `border: 2px solid #007bff;`
* `box-shadow` : Ombre portée de la boîte (Décalage X, Décalage Y, Flou, Couleur) :
```css
box-shadow: 4px 4px 10px rgba(0, 0, 0, 0.2);

```



---

### 4. Propriétés des Tableaux et Listes

* **Tableaux :**
* `border-collapse: collapse;` : Fusionne les bordures adjacentes des cellules en une ligne unique (évite le double cadre).
* `table-layout: fixed;` : Fixe la largeur des colonnes selon la première ligne.


* **Listes :**
* `list-style-type` : Type de puce (`disc`, `circle`, `square`, `upper-roman`, `lower-alpha`, `none`).
* `list-style-position` : Position de la puce (`outside`, `inside`).
* `list-style-image` : Image personnalisée pour les puces (`url('puce.png')`).
* **Super-propriété `list-style` :** `list-style: square inside;`



---

## Chapitre 5 : Affichage, Flottement et Positionnement

### 1. Types d'Affichage (`display`)

* `display: block;` : L'élément occupe toute la largeur disponible et crée un retour à la ligne avant et après (`<div>`, `<p>`, `<h1>`...).
* `display: inline;` : L'élément se place dans la ligne de texte courante et ses dimensions `width`/`height` ne sont pas modifiables (`<span>`, `<a>`, `<strong>`...).
* `display: inline-block;` : L'élément reste aligné sur la ligne tout en acceptant les propriétés `width`, `height`, `margin` et `padding`.
* `display: none;` : Masque totalement l'élément de la page et libère son espace.

---

### 2. Flottement et Débordement

* `float: left | right | none;` : Fait flotter un élément sur le côté gauche ou droit de son conteneur, permettant au texte de s'écouler autour.
* `overflow` : Définit le comportement du contenu lorsqu'il dépasse de la boîte :
* `visible` : Le contenu débordant est affiché en dehors de la boîte (défaut).
* `hidden` : Le contenu débordant est tronqué et masqué.
* `scroll` : Des barres de défilement horizontale et verticale sont ajoutées en permanence.
* `auto` : Une barre de défilement n'apparaît que si le contenu déborde effectivement.


* `opacity` : Niveau de transparence de l'élément (de `0.0` : totalement transparent à `1.0` : totalement opaque).

---

### 3. Les Modes de Positionnement (`position`)

Le positionnement permet de placer un élément à l'aide des coordonnées `top`, `bottom`, `left`, `right` :

| Valeur de `position` | Description et Comportement |
| --- | --- |
| `static` | Positionnement normal par défaut selon le flux naturel du document (les coordonnées sont ignorées). |
| `relative` | L'élément est décalé par rapport à sa position normale dans le flux, sans libérer son espace initial. |
| `absolute` | L'élément est retiré du flux et positionné par rapport à son premier ancêtre positionné (autre que `static`). |
| `fixed` | L'élément est fixé par rapport à la fenêtre du navigateur (`viewport`) et ne défile pas avec la page. |
| `sticky` | L'élément se comporte comme `relative` jusqu'à un seuil de défilement, puis devient `fixed`. |

---

## Chapitre 6 : Filtres, Transitions et Animations CSS3

### 1. Filtres Visuels sur les Images (`filter`)

* `filter: blur(4px);` : Applique un effet de flou.
* `filter: grayscale(100%);` : Transforme l'image en noir et blanc complet.
* `filter: invert(100%);` : Inverse les couleurs (effet négatif).

---

### 2. Transitions CSS3

Une transition permet d'animer de manière fluide le passage d'une valeur de propriété à une autre (souvent déclenchée au survol `:hover`) :

* `transition-property` : Propriété(s) ciblée(s) (ex. `background-color`, `all`).
* `transition-duration` : Durée de l'effet en secondes (ex. `0.5s`).
* `transition-delay` : Délai d'attente avant le début de la transition (ex. `0.1s`).
* **Super-propriété `transition` :**
```css
transition: all 0.4s ease-in-out;

```



---

### 3. Animations CSS3 avec `@keyframes`

Une animation s'exécute automatiquement sans interaction de l'utilisateur selon des étapes clés :

```css
/* 1. Définition de la séquence d'animation */
@keyframes pulsation {
    0% {
        transform: scale(1);
        opacity: 1;
    }
    50% {
        transform: scale(1.1);
        opacity: 0.7;
    }
    100% {
        transform: scale(1);
        opacity: 1;
    }
}

/* 2. Application de l'animation à un élément */
.voyant-alerte {
    animation-name: pulsation;
    animation-duration: 2s;
    animation-delay: 0s;
    animation-iteration-count: infinite;
    animation-direction: alternate;
    /* Super-propriété : animation: pulsation 2s infinite alternate; */
}

```

* `animation-iteration-count` : Nombre de répétitions (ex. `3`, `infinite`).
* `animation-direction` : Sens de lecture (`normal`, `reverse`, `alternate`).

---

# PARTIE 2 : EXERCICES THÉORIQUES

---

## Exercice 1 : QCM d'évaluation (20 Questions)

*Pour chaque question, cochez la réponse exacte.*

1. **Quelle balise HTML permet de lier une feuille de style CSS externe ?**
* [ ] A. `<script>`
* [ ] B. `<style>`
* [ ] C. `<link>`
* [ ] D. `<css>`


2. **Quel sélecteur permet de cibler tous les éléments `<h2>` ayant la classe `.titre` ?**
* [ ] A. `h2 #titre`
* [ ] B. `h2.titre`
* [ ] C. `h2 > .titre`
* [ ] D. `h2, .titre`


3. **Quelle propriété CSS permet de transformer un texte entièrement en lettres majuscules ?**
* [ ] A. `text-style: uppercase;`
* [ ] B. `text-transform: uppercase;`
* [ ] C. `font-weight: bold;`
* [ ] D. `text-decoration: uppercase;`


4. **Quelle est la super-propriété correcte combinant la mise en forme du texte ?**
* [ ] A. `text`
* [ ] B. `font`
* [ ] C. `style`
* [ ] D. `typography`


5. **Quelle règle permet d'appliquer une couleur d'arrière-plan semi-transparente noire ?**
* [ ] A. `background-color: rgb(0, 0, 0);`
* [ ] B. `background-color: rgba(0, 0, 0, 0.5);`
* [ ] C. `background-color: #000000;`
* [ ] D. `opacity: 100%;`


6. **Quelle propriété permet de fusionner les bordures doubles d'un tableau en une ligne simple ?**
* [ ] A. `border-style: collapse;`
* [ ] B. `border-collapse: collapse;`
* [ ] C. `table-layout: fixed;`
* [ ] D. `border-spacing: 0;`


7. **Pour créer un cercle parfait à partir d'un bloc carré de dimensions $100\times 100\text{ px}$, on applique :**
* [ ] A. `border-radius: 10px;`
* [ ] B. `border-radius: 50%;`
* [ ] C. `border: round;`
* [ ] D. `clip-path: circle;`


8. **Quelle marge désigne l'espace interne situé entre le contenu d'un élément et sa bordure ?**
* [ ] A. `margin`
* [ ] B. `padding`
* [ ] C. `border-spacing`
* [ ] D. `outline`


9. **Quelle valeur de `display` permet à des éléments de s'aligner sur une même ligne tout en acceptant des dimensions (`width`/`height`) ?**
* [ ] A. `inline`
* [ ] B. `block`
* [ ] C. `inline-block`
* [ ] D. `table-row`


10. **Un élément avec `position: fixed` est positionné par rapport à :**
* [ ] A. Son parent direct.
* [ ] B. La fenêtre du navigateur (*viewport*) et ne bouge pas au défilement.
* [ ] C. La position normale qu'il occupait dans le texte.
* [ ] D. La fin du document.


11. **Pour centrer horizontalement un bloc de largeur fixe `width: 600px;`, on utilise :**
* [ ] A. `text-align: center;`
* [ ] B. `margin: 0 auto;`
* [ ] C. `float: center;`
* [ ] D. `padding: auto;`


12. **Quel filtre CSS transforme une image en niveaux de gris (noir et blanc) ?**
* [ ] A. `filter: blur(10px);`
* [ ] B. `filter: grayscale(100%);`
* [ ] C. `filter: invert(100%);`
* [ ] D. `filter: opacity(50%);`


13. **Quelle propriété spécifie le comportement du contenu lorsqu'il dépasse de la boîte ?**
* [ ] A. `display`
* [ ] B. `overflow`
* [ ] C. `float`
* [ ] D. `visibility`


14. **Quelle règle de transition permet de modifier toutes les propriétés fluides en 0.5 seconde ?**
* [ ] A. `transition: all 0.5s;`
* [ ] B. `animation: transition 0.5s;`
* [ ] C. `transform: duration 0.5s;`
* [ ] D. `speed: 0.5s;`


15. **Quelle directive CSS déclare les étapes d'une séquence d'animation ?**
* [ ] A. `@media`
* [ ] B. `@keyframes`
* [ ] C. `@import`
* [ ] D. `@charset`


16. **Pour qu'une animation se répète indéfiniment sans s'arrêter, on utilise :**
* [ ] A. `animation-iteration-count: loop;`
* [ ] B. `animation-iteration-count: infinite;`
* [ ] C. `animation-repeat: always;`
* [ ] D. `animation-direction: continue;`


17. **Dans la déclaration `text-shadow: 3px 4px 5px #333;`, le nombre `5px` correspond à :**
* [ ] A. Le décalage horizontal X.
* [ ] B. Le décalage vertical Y.
* [ ] C. Le rayon de flou de l'ombre.
* [ ] D. La taille de la police.


18. **Pour masquer les puces standard d'une liste non ordonnée `<ul>`, on utilise :**
* [ ] A. `list-style-type: none;`
* [ ] B. `list-style-position: hidden;`
* [ ] C. `bullet: off;`
* [ ] D. `text-decoration: none;`


19. **Quelle valeur de `position` est nécessaire sur un conteneur parent pour positionner un enfant en `position: absolute` par rapport à lui ?**
* [ ] A. `static`
* [ ] B. `relative` (ou toute position autre que `static`)
* [ ] C. `inline`
* [ ] D. `none`


20. **L'unité de mesure recommandée avec le pixel (`px`) dans le programme officiel est :**
* [ ] A. Le centimètre (`cm`).
* [ ] B. Le pourcentage (`%`).
* [ ] C. Le pouce (`in`).
* [ ] D. Le pica (`pc`).



---

### Corrigé du QCM

1: **C** | 2: **B** | 3: **B** | 4: **B** | 5: **B** | 6: **B** | 7: **B** | 8: **B** | 9: **C** | 10: **B** | 11: **B** | 12: **B** | 13: **B** | 14: **A** | 15: **B** | 16: **B** | 17: **C** | 18: **A** | 19: **B** | 20: **B**

---

## Exercice 2 : Exercices d'association ("Relier par une flèche")

### Association A : Propriétés et Rôles

Reliez chaque propriété CSS3 à sa fonction principale :

| Colonne A (Propriété) |  | Colonne B (Effet produit) |
| --- | --- | --- |
| **1. `border-radius**` | • | **a.** Arrondit les angles d'une boîte ou d'une image. |
| **2. `box-shadow**` | • | **b.** Ajuste le niveau de transparence global d'un élément. |
| **3. `opacity**` | • | **c.** Génère une ombre portée autour de la boîte d'un élément. |
| **4. `text-align**` | • | **d.** Définit l'alignement horizontal du texte. |
| **5. `table-layout**` | • | **e.** Détermine l'algorithme d'agencement des cellules d'un tableau. |

*Réponse attendue :* **1 $\rightarrow$ a, 2 $\rightarrow$ c, 3 $\rightarrow$ b, 4 $\rightarrow$ d, 5 $\rightarrow$ e**.

---

### Association B : Types de Positionnement

Reliez chaque mode de positionnement à sa description :

| Colonne A (Position) |  | Colonne B (Comportement) |
| --- | --- | --- |
| **1. `static**` | • | **a.** Reste solidaire de l'écran lors du défilement. |
| **2. `relative**` | • | **b.** Position par défaut dans le flux normal du document. |
| **3. `absolute**` | • | **c.** Se décale par rapport à son emplacement initial sans libérer sa place. |
| **4. `fixed**` | • | **d.** Se place précisément par rapport à son conteneur parent positionné. |

*Réponse attendue :* **1 $\rightarrow$ b, 2 $\rightarrow$ c, 3 $\rightarrow$ d, 4 $\rightarrow$ a**.

---

## Exercice 3 : Interprétation et Calcul du Modèle de Boîte (*Box Model*)

Soit la règle CSS appliquée à un conteneur `<div class="boite">` :

```css
div.boite {
    width: 350px;
    height: 120px;
    padding: 15px 25px;
    border: 5px solid #007bff;
    margin: 20px auto;
}

```

**Questions :**

1. Quelles sont les valeurs de marge intérieure en haut/bas et à gauche/droite ?
2. Calculez la **largeur totale** occupée par cet élément dans la mise en page (sans compter la marge extérieure).
3. Calculez la **hauteur totale** occupée par cet élément (en incluant le contenu, le padding et la bordure).
4. Quel est le rôle de la valeur `auto` dans la déclaration `margin: 20px auto;` ?

*Éléments de réponse :*

1. *Padding haut/bas :* $15\text{ px}$ ; *Padding gauche/droite :* $25\text{ px}$.
2. $$\text{Largeur totale} = \text{width} + 2 \times \text{padding}_{\text{G/D}} + 2 \times \text{border}$$


$$\text{Largeur totale} = 350 + (2 \times 25) + (2 \times 5) = 350 + 50 + 10 = \mathbf{410\text{ px}}$$


3. $$\text{Hauteur totale} = \text{height} + 2 \times \text{padding}_{\text{H/B}} + 2 \times \text{border}$$


$$\text{Hauteur totale} = 120 + (2 \times 15) + (2 \times 5) = 120 + 30 + 10 = \mathbf{160\text{ px}}$$


4. La valeur `auto` répartit équitablement l'espace disponible à gauche et à droite, permettant de **centrer horizontalement** le bloc dans sa page ou son conteneur parent.

---

## Exercice 4 : Détection et Correction d'Anomalies CSS3

Identifiez et corrigez les **5 erreurs de syntaxe** dans le fragment de feuille de style suivant :

```css
/* 1. Règle pour les titres */
h1 {
    font-color: #003366;
    font-size: 24;
}

/* 2. Règle pour les cartes */
.carte {
    background: url(images/fond.jpg) no-repeat;
    border-radius: 10px 10px;
    box-shadow: 5px 5px #888888;
}

/* 3. Animation */
@keyframes clignote {
    0%   { opacity = 1; }
    100% { opacity = 0; }
}

```

*Corrigé :*

1. `font-color` n'existe pas en CSS : il faut écrire `color: #003366;`.
2. L'unité est obligatoire pour la taille : `font-size: 24px;` (et non `24` seul).
3. Dans `box-shadow`, le rayon de flou est manquant ou doit être explicitement précisé : `box-shadow: 5px 5px 10px #888888;`.
4. Dans `@keyframes`, l'affectation se fait avec deux-points `:` et non avec le signe égal `=` : `opacity: 1;` et `opacity: 0;`.
5. La propriété `border-radius: 10px;` suffit pour 4 coins identiques (la syntaxe `10px 10px` définit les paires diagonales).

---

## Exercice 5 : Vrai / Faux avec Justification

1. **Affirmation 1 :** Un élément configuré avec `display: inline;` peut recevoir une largeur fixe `width: 200px;`.
* *Réponse :* **Faux**. Les éléments purement en ligne (*inline*) ignorent les propriétés `width` et `height`. Il faut utiliser `display: inline-block;` ou `display: block;`.


2. **Affirmation 2 :** La propriété `border-collapse: collapse;` s'applique directement aux balises `<td>` d'un tableau.
* *Réponse :* **Faux**. Elle s'applique à la balise conteneur `<table>` pour gérer la fusion des bordures de l'ensemble du tableau.


3. **Affirmation 3 :** La super-propriété `font` permet de déclarer à la fois la taille et la famille de police dans une seule instruction.
* *Réponse :* **Vrai**. Exemple : `font: 14px Arial, sans-serif;`.


4. **Affirmation 4 :** Une transition CSS (`transition`) s'exécute en boucle infinie dès le chargement de la page sans aucune intervention.
* *Réponse :* **Faux**. C'est le rôle d'une animation (`@keyframes` avec `animation-iteration-count: infinite`). Une transition nécessite un changement d'état (ex. un survol `:hover`).


5. **Affirmation 5 :** Le sélecteur `p, .astuce` cible les paragraphes qui possèdent la classe `.astuce`.
* *Réponse :* **Faux**. La virgule est un sélecteur de groupe qui cible tous les paragraphes `<p>` **ET** tous les éléments de classe `.astuce`. Pour cibler les paragraphes ayant la classe, il faut écrire `p.astuce` (sans virgule).



---

# PARTIE 3 : ATELIERS ET EXERCICES PRATIQUES (10 ATELIERS)

---

## Atelier 1 : Typographie Élégante et Hiérarchie de Texte

* **Objectif :** Mettre en forme un article avec une hiérarchie visuelle claire (`font`, `text-transform`, `text-shadow`, `text-align`).

### Solution CSS (`style1.css`) :

```css
body {
    font-family: "Segoe UI", Arial, sans-serif;
    color: #2c3e50;
    background-color: #f8f9fa;
    margin: 0;
    padding: 20px;
}

h1 {
    font-size: 28px;
    text-transform: uppercase;
    text-align: center;
    color: #1a5276;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
}

h2 {
    font-size: 20px;
    color: #2980b9;
    border-bottom: 2px solid #2980b9;
    padding-bottom: 5px;
}

p {
    font-size: 16px;
    line-height: 1.6;
    text-align: justify;
}

p.introduction {
    font-style: italic;
    font-weight: bold;
    color: #34495e;
}

```

---

## Atelier 2 : Arrière-plans Dégradés et Images de Fond

* **Objectif :** Concevoir une bannière avec un dégradé linéaire (`linear-gradient`) et adapter la taille de l'arrière-plan (`background-size: cover`).

### Solution CSS :

```css
.banniere-accueil {
    width: 100%;
    height: 220px;
    background-color: #007bff;
    background-image: linear-gradient(to right, rgba(0, 123, 255, 0.8), rgba(0, 198, 255, 0.8)), url('fond_tech.jpg');
    background-repeat: no-repeat;
    background-position: center;
    background-size: cover;
    color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    border-radius: 8px;
}

```

---

## Atelier 3 : Cartes de Présentation avec Ombres et Coins Arrondis

* **Objectif :** Styliser des cartes de composants électroniques avec `border-radius` et `box-shadow`.

### Solution CSS :

```css
.carte-composant {
    width: 280px;
    background-color: #ffffff;
    border: 1px solid #e0e0e0;
    border-radius: 12px;
    padding: 20px;
    margin: 15px;
    display: inline-block;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    vertical-align: top;
}

.carte-composant img {
    width: 100%;
    height: 160px;
    border-radius: 8px;
    object-fit: cover;
}

.carte-composant h3 {
    color: #333333;
    margin-top: 10px;
}

```

---

## Atelier 4 : Tableaux Professionnels avec `border-collapse`

* **Objectif :** Mettre en forme un tableau de données claires avec alternance de couleurs de lignes.

### Solution CSS :

```css
table.tableau-notes {
    width: 90%;
    margin: 20px auto;
    border-collapse: collapse;
    font-family: Arial, sans-serif;
    text-align: left;
}

table.tableau-notes caption {
    font-size: 18px;
    font-weight: bold;
    margin-bottom: 10px;
    color: #2c3e50;
}

table.tableau-notes th, 
table.tableau-notes td {
    padding: 12px 15px;
    border: 1px solid #dddddd;
}

table.tableau-notes thead tr {
    background-color: #007bff;
    color: #ffffff;
    text-transform: uppercase;
    font-size: 14px;
}

table.tableau-notes tbody tr:hover {
    background-color: #f1f7ff;
}

```

---

## Atelier 5 : Menu de Navigation Horizontal (`display: inline-block`)

* **Objectif :** Transformer une liste `<ul>` non ordonnée en barre de navigation moderne sans puces.

### Solution CSS :

```css
nav.menu-principal {
    background-color: #1a252f;
    padding: 10px 0;
    text-align: center;
}

nav.menu-principal ul {
    list-style-type: none;
    margin: 0;
    padding: 0;
}

nav.menu-principal li {
    display: inline-block;
    margin: 0 15px;
}

nav.menu-principal a {
    color: #ecf0f1;
    text-decoration: none;
    font-size: 16px;
    font-weight: bold;
    padding: 8px 12px;
    border-radius: 4px;
}

nav.menu-principal a:hover {
    background-color: #34495e;
    color: #3498db;
}

```

---

## Atelier 6 : Positionnement Absolu dans un Conteneur Relatif

* **Objectif :** Créer une vignette de produit avec un badge « En Ligne » positionné précisément dans le coin supérieur droit.

```
+---------------------------------------+
| CONTENEUR RELATIF (.vignette)         |
|                         +-----------+ |
|                         | BADGE ABS | |
|                         | (top/right| |
|                         +-----------+ |
| Image du produit                      |
+---------------------------------------+

```

### Solution CSS :

```css
.vignette-produit {
    position: relative; /* Référentiel pour l'enfant */
    width: 250px;
    height: 200px;
    border: 1px solid #ccc;
    border-radius: 8px;
    overflow: hidden;
}

.badge-statut {
    position: absolute; /* Positionné par rapport à .vignette-produit */
    top: 10px;
    right: 10px;
    background-color: #28a745;
    color: #ffffff;
    padding: 4px 8px;
    font-size: 12px;
    font-weight: bold;
    border-radius: 4px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

```

---

## Atelier 7 : En-tête Fixe et Bouton d'Aide Flottant (`position: fixed`)

* **Objectif :** Créer une barre supérieure fixe et un bouton d'assistance permanent en bas à droite de l'écran.

### Solution CSS :

```css
/* Barre d'en-tête fixée en haut */
header.entete-fixe {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 60px;
    background-color: #2c3e50;
    color: white;
    z-index: 1000;
    display: flex;
    align-items: center;
    padding: 0 20px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.2);
}

/* Bouton d'assistance fixé en bas à droite */
.bouton-flottant {
    position: fixed;
    bottom: 25px;
    right: 25px;
    width: 50px;
    height: 50px;
    background-color: #e74c3c;
    color: white;
    border-radius: 50%;
    text-align: center;
    line-height: 50px;
    font-size: 24px;
    box-shadow: 0 4px 10px rgba(0,0,0,0.3);
    cursor: pointer;
    z-index: 999;
}

```

---

## Atelier 8 : Mise en Page par Flottement et Gestion du Débordement

* **Objectif :** Agencer une page à deux colonnes (`float: left` et `float: right`) avec conteneur à débordement contrôlé (`overflow: auto`).

### Solution CSS :

```css
.conteneur-colonnes {
    width: 95%;
    margin: 20px auto;
    overflow: auto; /* Empêche l'effondrement du conteneur parent flottant */
    border: 1px solid #dcdcdc;
    padding: 15px;
    border-radius: 8px;
}

.colonne-principale {
    width: 68%;
    float: left;
    background-color: #ffffff;
    padding: 15px;
    box-sizing: border-box;
}

.colonne-laterale {
    width: 28%;
    float: right;
    background-color: #edf2f7;
    padding: 15px;
    box-sizing: border-box;
    border-radius: 6px;
}

```

---

## Atelier 9 : Boutons Interactifs avec Transitions Fluides

* **Objectif :** Créer des boutons interactifs qui changent de couleur, de taille et d'ombre au survol avec une transition de 0.3 seconde.

### Solution CSS :

```css
.btn-action {
    background-color: #007bff;
    color: #ffffff;
    border: none;
    padding: 12px 24px;
    font-size: 16px;
    font-weight: bold;
    border-radius: 6px;
    cursor: pointer;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    /* Transition sur toutes les propriétés modifiées */
    transition: all 0.3s ease-in-out;
}

.btn-action:hover {
    background-color: #0056b3;
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
    opacity: 0.9;
}

```

---

## Atelier 10 : Projet d'Animation CSS3 Complète avec `@keyframes`

* **Objectif :** Concevoir une animation de voyant clignotant / pulsant pour indiquer l'état d'un capteur IoT connecté.

### Code Source CSS (`animation.css`) :

```css
/* Définition de la pulsation d'alerte */
@keyframes pulsation-capteur {
    0% {
        box-shadow: 0 0 0 0 rgba(40, 167, 69, 0.7);
        opacity: 1;
    }
    50% {
        box-shadow: 0 0 0 15px rgba(40, 167, 69, 0);
        opacity: 0.8;
    }
    100% {
        box-shadow: 0 0 0 0 rgba(40, 167, 69, 0);
        opacity: 1;
    }
}

/* Style du voyant LED circulaire */
.indicateur-led {
    width: 24px;
    height: 24px;
    background-color: #28a745;
    border-radius: 50%;
    display: inline-block;
    vertical-align: middle;
    margin-right: 10px;
    /* Application de l'animation */
    animation-name: pulsation-capteur;
    animation-duration: 1.5s;
    animation-iteration-count: infinite;
    animation-direction: normal;
}

/* Carte du capteur intégrant l'indicateur */
.boitier-sensor {
    width: 300px;
    padding: 20px;
    background-color: #ffffff;
    border-radius: 10px;
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    font-family: Arial, sans-serif;
}

```