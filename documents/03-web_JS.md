# PARTIE 1 : COURS DÉTAILLÉ SUR LE LANGAGE JAVASCRIPT

---

## Chapitre 1 : Introduction, Intégration et Syntaxe de Base

### 1. Rôle du Langage JavaScript

**JavaScript (JS)** est un langage de script exécuté côté client par le navigateur web. Il apporte le dynamisme et l'interactivité en permettant de :

* Réagir aux actions de l'utilisateur (clics, frappes au clavier, sélection dans un menu).
* Valider et contrôler les données saisies dans les formulaires avant leur envoi.
* Modifier dynamiquement le contenu HTML et les styles CSS du document via le **DOM** (*Document Object Model*).

---

### 2. Modes d'Intégration dans une Page Web

1. **Script externe (Méthode recommandée) :**
Le code est placé dans un fichier d'extension `.js`, relié dans la page HTML via la balise `<script>` :
```html
<script src="traitement.js" type="text/javascript"></script>

```


2. **Script interne :**
Le code est écrit directement entre les balises `<script>` et `</script>` dans l'en-tête `<head>` ou à la fin du corps `<body>` :
```html
<script>
    function saluer() {
        alert("Bienvenue en 3ème Sciences de l'Informatique !");
    }
</script>

```



---

## Chapitre 2 : Variables, Constantes, Types et Portée

### 1. Déclaration des Variables et Constantes

* `let` : Déclare une variable dont la valeur peut être modifiée, avec une **portée de bloc** `{ ... }` :
```javascript
let score = 10;
score = 15; // Valide

```


* `const` : Déclare une constante dont la valeur ne peut plus être réaffectée après initialisation :
```javascript
const PI = 3.14159;
// PI = 3.14; // Génère une erreur !

```



---

### 2. Types de Données Primitifs

JavaScript est un langage à typage dynamique (le type est déduit automatiquement de la valeur) :

* **`number`** : Nombres entiers ou réels (ex. `25`, `-3.14`).
* **`string`** : Chaînes de caractères entre guillemets doubles ou simples (ex. `"STI"`, `'Tunisie'`).
* **`boolean`** : Valeurs logiques booléennes (`true` ou `false`).
* **`array`** : Tableaux indexés (ex. `let matieres = ["STI", "Maths", "Algo"];`).
* **`date`** : Objets temporels représentant une date et une heure.

---

### 3. Portée des Variables (*Scope*)

* **Portée globale :** Une variable déclarée en dehors de toute fonction est accessible partout dans le script.
* **Portée locale :** Une variable déclarée avec `let` ou `const` à l'intérieur d'une fonction ou d'un bloc `{ ... }` n'existe qu'à l'intérieur de ce bloc.

---

## Chapitre 3 : Opérateurs, Entrées/Sorties et Conversions

### 1. Les Opérateurs

* **Opérateurs arithmétiques :** `+` (addition ou concaténation), `-` (soustraction), `*` (multiplication), `/` (division réelle), `%` (modulo : reste de la division euclidienne).
* **Opérateurs de comparaison :** `==` (égal à), `!=` (différent de), `<` (inférieur), `<=` (inférieur ou égal), `>` (supérieur), `>=` (supérieur ou égal).
* **Opérateurs logiques :** `&&` (ET logique), `||` (OU logique), `!` (NON logique).

---

### 2. Instructions d'Entrée / Sortie

```
+-----------------------------------------------------------------------------------+
| METHODES ET PROPRIETES D'ENTREE / SORTIE                                          |
+-------------------+---------------------------------------------------------------+
| prompt(message)   | Affiche une boîte de dialogue avec zone de saisie.            |
|                   | let nom = prompt("Entrez votre nom :");                       |
+-------------------+---------------------------------------------------------------+
| alert(message)    | Affiche un message d'avertissement dans une boîte modale.    |
|                   | alert("Opération réussie !");                                 |
+-------------------+---------------------------------------------------------------+
| document.write()  | Écrit directement du texte ou du code HTML dans le document.  |
|                   | document.write("<h2>Résultat</h2>");                          |
+-------------------+---------------------------------------------------------------+
| innerHTML         | Modifie ou récupère le contenu HTML interne d'un élément.     |
|                   | document.getElementById("zone").innerHTML = "<b>Admis</b>";   |
+-------------------+---------------------------------------------------------------+

```

---

### 3. Fonctions de Conversion et de Vérification Numérique

* `Number(ch)` : Convertit la chaîne `ch` en nombre (retourne `NaN` — *Not a Number* si la conversion échoue).
* `parseInt(ch, [base])` : Convertit une chaîne en entier selon la base spécifiée (ex. `parseInt("1010", 2)` donne `10`).
* `parseFloat(ch)` : Convertit une chaîne en nombre réel (ex. `parseFloat("15.75")` donne `15.75`).
* `isNaN(valeur)` : Retourne `true` si la valeur **n'est pas** convertible en un nombre valide, `false` sinon.
* `n.toString()` : Convertit le nombre `n` en chaîne de caractères.

---

## Chapitre 4 : Objets Prédéfinis et Méthodes Standards

### 1. L'Objet Chaîne de Caractères (`String`)

Soit une variable chaîne `let ch = "Sciences de l'Informatique";`

| Méthode / Propriété | Description | Exemple et Résultat |
| --- | --- | --- |
| `ch.length` | Retourne le nombre total de caractères. | `"STI".length` $\rightarrow$ `3` |
| `ch.charAt(p)` ou `ch[p]` | Retourne le caractère situé à l'indice $p$ (de 0 à $\text{length}-1$). | `"Bonjour".charAt(1)` $\rightarrow$ `"o"` |
| `ch.indexOf(motif, [p])` | Première position du motif à partir de l'indice $p$ (retourne `-1` si absent). | `"informatique".indexOf("for")` $\rightarrow$ `2` |
| `ch.lastIndexOf(motif, [p])` | Dernière position du motif trouvé dans la chaîne. | `"ananas".lastIndexOf("a")` $\rightarrow$ `4` |
| `ch.substring(d, f)` | Extrait la sous-chaîne de l'indice $d$ inclus à l'indice $f$ **exclu**. | `"Informatique".substring(2, 6)` $\rightarrow$ `"form"` |
| `ch.replace(ch1, ch2)` | Remplace la 1ère occurrence de `ch1` par `ch2`. | `"bonjour".replace("jour", "soir")` $\rightarrow$ `"bonsoir"` |
| `ch.toLowerCase()` | Convertit tous les caractères en minuscules. | `"STI".toLowerCase()` $\rightarrow$ `"sti"` |
| `ch.toUpperCase()` | Convertit tous les caractères en majuscules. | `"tunis".toUpperCase()` $\rightarrow$ `"TUNIS"` |
| `ch.trim()` | Supprime les espaces superflus au début et à la fin. | `"  test  ".trim()` $\rightarrow$ `"test"` |
| `ch.charCodeAt(p)` | Retourne le code ASCII du caractère à la position $p$. | `"A".charCodeAt(0)` $\rightarrow$ `65` |
| `String.fromCharCode(n1, ...)` | Construit une chaîne à partir de codes ASCII. | `String.fromCharCode(65, 66)` $\rightarrow$ `"AB"` |

---

### 2. L'Objet Mathématique (`Math`)

* `Math.abs(x)` : Retourne la valeur absolue de $x$ (ex. `Math.abs(-7)` donne `7`).
* `Math.sqrt(x)` : Retourne la racine carrée de $x$ (ex. `Math.sqrt(25)` donne `5`).
* `Math.round(x)` : Retourne l'arrondi à l'entier le plus proche (ex. `Math.round(4.6)` donne `5`).
* `Math.trunc(x)` : Supprime la partie décimale et conserve la partie entière (ex. `Math.trunc(4.9)` donne `4`).
* `Math.random()` : Retourne un nombre réel pseudo-aléatoire dans l'intervalle $[0, 1[$.
* *Formule pour un entier aléatoire entre $Min$ et $Max$ inclus :*

$$\text{Entier} = \text{Math.trunc}(\text{Math.random}() \times (Max - Min + 1)) + Min$$





---

### 3. L'Objet Temporel (`Date`)

* `let d = new Date();` : Crée un objet Date initialisé avec la date et l'heure actuelles du système.
* `let d = new Date("2026-05-14");` : Initialise une date précise.
* `d.getDate()` : Retourne le jour du mois (nombre entier de **1 à 31**).
* `d.getMonth()` : Retourne le mois de l'année (nombre entier de **0 à 11** : 0 = Janvier, 11 = Décembre).
* `d.getFullYear()` : Retourne l'année sur 4 chiffres (ex. `2026`).
* `d.toString()` : Convertit la date en chaîne textuelle complète.

---

### 4. L'Objet Tableau (`Array`)

* **Déclaration :** `let notes = [14.5, 18, 12, 16.5];`
* **Propriété :** `notes.length` (retourne le nombre d'éléments, ici `4`).
* **Accès :** `notes[0]` vaut `14.5`, `notes[notes.length - 1]` donne le dernier élément.

---

## Chapitre 5 : Structures de Contrôle et Fonctions

### 1. Les Structures Conditionnelles

#### A. L'Instruction `if ... else if ... else`

```javascript
let moyenne = 14.5;

if (moyenne >= 16) {
    mention = "Très Bien";
} else if (moyenne >= 14) {
    mention = "Bien";
} else if (moyenne >= 10) {
    mention = "Passable";
} else {
    mention = "Non Admis";
}

```

#### B. L'Instruction à Choix Multiple `switch`

```javascript
let choix = 2;
let message = "";

switch (choix) {
    case 1:
        message = "Afficher les mesures";
        break;
    case 2:
        message = "Activer le servomoteur";
        break;
    case 3:
        message = "Éteindre la LED";
        break;
    default:
        message = "Option invalide";
}

```

---

### 2. Les Structures Itératives (Boucles)

* **Boucle `for` (avec compteur) :**
```javascript
let somme = 0;
for (let i = 1; i <= 10; i++) {
    somme += i;
}

```


* **Boucle `while` (condition préalable) :**
```javascript
let cpt = 0;
while (cpt < 5) {
    cpt++;
}

```


* **Boucle `do ... while` (exécutée au moins une fois) :**
```javascript
let n;
do {
    n = Number(prompt("Entrez un nombre positif :"));
} while (isNaN(n) || n <= 0);

```



---

### 3. Les Fonctions (Modules)

Une fonction regroupe un ensemble d'instructions réutilisables recevant des paramètres et retournant un résultat :

```javascript
function calculerSurface(longueur, largeur) {
    let surface = longueur * largeur;
    return surface;
}

// Appel de la fonction
let s = calculerSurface(10, 5); // s vaut 50

```

---

## Chapitre 6 : Manipulation du DOM et Contrôle des Formulaires

Le DOM permet à JavaScript d'interagir avec les éléments HTML :

### 1. Sélection d'Éléments par Identifiant

```javascript
let element = document.getElementById("identifiant_unique");

```

---

### 2. Manipulation du Contenu et des Attributs

* **Lire ou modifier la valeur d'un champ (`<input>`, `<select>`, `<textarea>`) :**
```javascript
let valeurSaisie = document.getElementById("champ_email").value;
document.getElementById("champ_age").value = 18;

```


* **Modifier le contenu textuel / HTML :**
```javascript
document.getElementById("message").innerHTML = "Saisie <b>valide</b> !";

```


* **Cases à cocher et boutons radio :**
```javascript
document.getElementById("accepter_cgu").checked = true; // Coche la case

```


* **Listes déroulantes (`<select>`) :**
```javascript
let indexChoisi = document.getElementById("liste_villes").selectedIndex;
document.getElementById("liste_villes").selectedIndex = 2; // Sélectionne le 3ème élément

```



---

### 3. Modification Dynamique des Styles CSS

JavaScript peut modifier directement l'apparence des éléments via la propriété `.style` :

```javascript
let champ = document.getElementById("nom");

champ.style.color = "red";
champ.style.backgroundColor = "#ffcccc";
champ.style.border = "2px solid red";
champ.style.fontSize = "16px";
champ.style.display = "none"; // Masque l'élément

```

---

# PARTIE 2 : EXERCICES THÉORIQUES

---

## Exercice 1 : QCM d'évaluation (20 Questions)

*Pour chaque question, cochez la réponse exacte.*

1. **Quel mot-clé standard permet de déclarer une variable locale modifiable dans un bloc ?**
* [ ] A. `var`
* [ ] B. `let`
* [ ] C. `const`
* [ ] D. `dim`


2. **Que renvoie l'instruction `typeof 18.5` en JavaScript ?**
* [ ] A. `"float"`
* [ ] B. `"number"`
* [ ] C. `"integer"`
* [ ] D. `"real"`


3. **Quelle méthode permet d'afficher une boîte de dialogue avec une zone de saisie ?**
* [ ] A. `alert()`
* [ ] B. `confirm()`
* [ ] C. `prompt()`
* [ ] D. `input()`


4. **Quelle méthode sélectionne un élément HTML à partir de son attribut `id` ?**
* [ ] A. `document.queryId()`
* [ ] B. `document.selectElement()`
* [ ] C. `document.getElementById()`
* [ ] D. `document.getId()`


5. **Que renvoie `isNaN("2026")` ?**
* [ ] A. `true`
* [ ] B. `false`
* [ ] C. `NaN`
* [ ] D. `undefined`


6. **Quelle instruction convertit la chaîne `"15.75"` en un nombre réel ?**
* [ ] A. `Integer("15.75")`
* [ ] B. `parseFloat("15.75")`
* [ ] C. `toInt("15.75")`
* [ ] D. `Math.toReal("15.75")`


7. **Soit `let mot = "Programmation";`. Que vaut `mot.substring(3, 7)` ?**
* [ ] A. `"gram"`
* [ ] B. `"gramm"`
* [ ] C. `"ogra"`
* [ ] D. `"rog"`


8. **Quelle méthode supprime les espaces superflus situés au début et à la fin d'une chaîne ?**
* [ ] A. `strip()`
* [ ] B. `trim()`
* [ ] C. `clean()`
* [ ] D. `deleteSpaces()`


9. **Quelle est la valeur de `Math.trunc(8.95)` ?**
* [ ] A. `9`
* [ ] B. `8`
* [ ] C. `8.9`
* [ ] D. `0`


10. **L'expression `Math.random()` génère un nombre réel dans l'intervalle :**
* [ ] A. $[0, 100]$
* [ ] B. $$
* [ ] C. $[0, 1[$
* [ ] D. $]0, 1]$


11. **Pour obtenir le jour du mois (de 1 à 31) à partir d'un objet `Date` `d`, on utilise :**
* [ ] A. `d.getDay()`
* [ ] B. `d.getDate()`
* [ ] C. `d.getMonth()`
* [ ] D. `d.getYear()`


12. **Que renvoie la méthode `d.getMonth()` pour une date située au mois de Janvier ?**
* [ ] A. `1`
* [ ] B. `0`
* [ ] C. `"Janvier"`
* [ ] D. `-1`


13. **Quelle propriété retourne le nombre total d'éléments dans un tableau `tab` ?**
* [ ] A. `tab.size`
* [ ] B. `tab.count`
* [ ] C. `tab.length`
* [ ] D. `tab.total`


14. **Comment vérifier si une case à cocher `#cgu` est actuellement sélectionnée ?**
* [ ] A. `document.getElementById("cgu").selected == true`
* [ ] B. `document.getElementById("cgu").checked == true`
* [ ] C. `document.getElementById("cgu").value == "on"`
* [ ] D. `document.getElementById("cgu").active == true`


15. **Quelle instruction permet de récupérer l'indice de l'option choisie dans une liste `<select>` ?**
* [ ] A. `select.selectedIndex`
* [ ] B. `select.currentIndex`
* [ ] C. `select.valueIndex`
* [ ] D. `select.optionNumber`


16. **Quelle propriété modifie le texte affiché entre les balises `<span id="msg"></span>` ?**
* [ ] A. `.value`
* [ ] B. `.innerHTML`
* [ ] C. `.content`
* [ ] D. `.style`


17. **Dans une boucle `switch`, quel mot-clé permet d'interrompre l'exécution et de sortir du bloc ?**
* [ ] A. `stop`
* [ ] B. `break`
* [ ] C. `exit`
* [ ] D. `return`


18. **Quelle sera la valeur de `x` après `let x = 10 % 3;` ?**
* [ ] A. `3`
* [ ] B. `1`
* [ ] C. `0`
* [ ] D. `3.33`


19. **Quelle instruction colore en vert le texte d'un paragraphe `#info` ?**
* [ ] A. `document.getElementById("info").color = "green";`
* [ ] B. `document.getElementById("info").style.color = "green";`
* [ ] C. `document.getElementById("info").font.color = "green";`
* [ ] D. `document.getElementById("info").style.textColor = "green";`


20. **Que vaut `String.fromCharCode(65)` ?**
* [ ] A. `"65"`
* [ ] B. `"A"`
* [ ] C. `"a"`
* [ ] D. `NaN`



---

### Corrigé du QCM

1: **B** | 2: **B** | 3: **C** | 4: **C** | 5: **B** | 6: **B** | 7: **A** | 8: **B** | 9: **B** | 10: **C** | 11: **B** | 12: **B** | 13: **C** | 14: **B** | 15: **A** | 16: **B** | 17: **B** | 18: **B** | 19: **B** | 20: **B**

---

## Exercice 2 : Exercices d'association ("Relier par une flèche")

### Association A : Méthodes et Objets Prédéfinis

Reliez chaque méthode à sa description exacte :

| Colonne A (Méthode) |  | Colonne B (Description) |
| --- | --- | --- |
| **1. `ch.indexOf(motif)**` | • | **a.** Retourne l'arrondi entier au plus proche. |
| **2. `ch.charAt(p)**` | • | **b.** Retourne la première position d'une sous-chaîne ou `-1`. |
| **3. `Math.round(x)**` | • | **c.** Renvoie le caractère présent à l'indice spécifié. |
| **4. `d.getFullYear()**` | • | **d.** Extrait l'année sur 4 chiffres d'un objet Date. |
| **5. `parseInt(ch, b)**` | • | **e.** Convertit une chaîne en entier dans la base $b$. |

*Réponse attendue :* **1 $\rightarrow$ b, 2 $\rightarrow$ c, 3 $\rightarrow$ a, 4 $\rightarrow$ d, 5 $\rightarrow$ e**.

---

### Association B : Propriétés du DOM et Formulaires

Reliez chaque propriété à son usage :

| Colonne A (Propriété DOM) |  | Colonne B (Usage) |
| --- | --- | --- |
| **1. `.value**` | • | **a.** Modifie la couleur d'arrière-plan de l'élément. |
| **2. `.innerHTML**` | • | **b.** Indique l'état coché/décoché d'un bouton radio. |
| **3. `.checked**` | • | **c.** Contient la valeur texte saisie dans un champ `<input>`. |
| **4. `.selectedIndex**` | • | **d.** Modifie le contenu textuel et balisé à l'intérieur d'un élément. |
| **5. `.style.backgroundColor**` | • | **e.** Numéro de position de l'option choisie dans un menu déroulant. |

*Réponse attendue :* **1 $\rightarrow$ c, 2 $\rightarrow$ d, 3 $\rightarrow$ b, 4 $\rightarrow$ e, 5 $\rightarrow$ a**.

---

## Exercice 3 : Interprétation et Trace d'Exécution

Soit le script JavaScript suivant :

```javascript
let chaine = "Bac-2026-Sciences";
let resultat = "";

for (let i = 0; i < chaine.length; i++) {
    let c = chaine.charAt(i);
    if (c >= "0" && c <= "9") {
        resultat += c;
    }
}

alert("Valeur extraite : " + resultat);

```

**Questions :**

1. Quel est le rôle du test conditionnel `if (c >= "0" && c <= "9")` ?
2. Déterminez la valeur finale contenue dans la variable `resultat`.
3. Que sera affiché dans la boîte d'alerte à la fin de l'exécution ?

*Éléments de réponse :*

1. Il vérifie si le caractère courant `c` est un **chiffre numérique** (compris entre `'0'` et `'9'`).
2. `resultat = "2026"` (seuls les caractères `'2'`, `'0'`, `'2'`, `'6'` sont concaténés).
3. La boîte affiche : `Valeur extraite : 2026`.

---

## Exercice 4 : Détection et Correction d'Anomalies de Code

Identifiez et corrigez les **4 erreurs de syntaxe et de logique** dans la fonction suivante destinée à calculer le périmètre d'un cercle :

```javascript
function calculerPerimetre() {
    let r = document.getElementById("rayon").innerHTML; // Ligne 2
    
    if (isNaN(r) || r < 0) {
        alert("Erreur de saisie");
    } else {
        const PI = 3.14;
        let perimetre = 2 * PI * R;                      // Ligne 8
        document.getElementById("res").value = perimetre; // Ligne 9 (res est un <span>)
    }
}

```

*Corrigé :*

1. **Ligne 2 :** Pour lire la saisie d'un champ `<input id="rayon">`, il faut utiliser `.value` (et convertir avec `Number()`) :
`let r = Number(document.getElementById("rayon").value);`.
2. **Ligne 8 :** Erreur de casse sur la variable : JavaScript est sensible à la casse (`R` majuscule n'existe pas, il faut écrire `r`).
3. **Ligne 9 :** Un élément conteneur non-formulaire (`<span>`, `<div>`, `<p>`) se modifie avec `.innerHTML` et non `.value` :
`document.getElementById("res").innerHTML = perimetre;`.
4. Pour une précision optimale, on peut également employer la constante native `Math.PI`.

---

## Exercice 5 : Vrai / Faux avec Justification

1. **Affirmation 1 :** L'instruction `let x = "10" + 5;` affecte la valeur numérique `15` à la variable `x`.
* *Réponse :* **Faux**. L'opérateur `+` en présence d'une chaîne effectue une concaténation : `x` vaudra la chaîne `"105"`.


2. **Affirmation 2 :** Dans la méthode `ch.substring(2, 5)`, le caractère situé à l'indice 5 est inclus dans la chaîne résultante.
* *Réponse :* **Faux**. Le deuxième paramètre correspond à la borne supérieure **exclue** (la méthode extrait les indices 2, 3 et 4).


3. **Affirmation 3 :** La méthode `d.getMonth()` retourne un nombre compris entre 1 et 12.
* *Réponse :* **Faux**. Les mois sont indexés de **0 à 11** (0 pour Janvier, 11 pour Décembre).


4. **Affirmation 4 :** Une variable déclarée avec `const` à l'intérieur d'une fonction ne peut pas être réaffectée.
* *Réponse :* **Vrai**. La réaffectation d'une constante déclenche une erreur d'exécution.


5. **Affirmation 5 :** Pour masquer un élément HTML `#alerte`, on peut lui appliquer l'instruction `document.getElementById("alerte").style.display = "none";`.
* *Réponse :* **Vrai**. La valeur `none` retire l'élément de l'affichage.



---

# PARTIE 3 : ATELIERS ET EXERCICES PRATIQUES (10 ATELIERS)

---

## Atelier 1 : Calculatrice de Moyenne avec Contrôle Numérique

* **Objectif :** Récupérer deux notes saisies, vérifier qu'il s'agit de nombres valides ($0 \le \text{note} \le 20$), calculer la moyenne pondérée et afficher une décision.

### Code HTML & JS :

```html
<label for="dc">Note Devoir de Contrôle (coeff 1) :</label>
<input type="text" id="dc"><br><br>

<label for="ds">Note Devoir de Synthèse (coeff 2) :</label>
<input type="text" id="ds"><br><br>

<button type="button" onclick="calculerMoyenne()">Calculer</button>
<p id="resultat"></p>

<script>
function calculerMoyenne() {
    let v_dc = Number(document.getElementById("dc").value);
    let v_ds = Number(document.getElementById("ds").value);
    let zone = document.getElementById("resultat");

    if (isNaN(v_dc) || isNaN(v_ds) || v_dc < 0 || v_dc > 20 || v_ds < 0 || v_ds > 20) {
        alert("Veuillez saisir des notes valides entre 0 et 20 !");
        zone.innerHTML = "<span style='color:red;'>Saisie invalide</span>";
        return;
    }

    let moy = (v_dc + (v_ds * 2)) / 3;
    let decision = (moy >= 10) ? "Admis" : "Ajourné";
    let couleur = (moy >= 10) ? "green" : "red";

    zone.innerHTML = "Moyenne : <b>" + moy.toFixed(2) + " / 20</b> - <span style='color:" + couleur + ";'>" + decision + "</span>";
}
</script>

```

---

## Atelier 2 : Normalisation et Formatage Automatique de Nom

* **Objectif :** Nettoyer une chaîne de caractères (`trim()`) et forcer la première lettre en majuscule et le reste en minuscules.

### Code JavaScript :

```html
<label for="nom">Saisir Nom et Prénom :</label>
<input type="text" id="nom" onblur="formaterTexte()">

<script>
function formaterTexte() {
    let champ = document.getElementById("nom");
    let texte = champ.value.trim();

    if (texte.length > 0) {
        let premiereLettre = texte.charAt(0).toUpperCase();
        let reste = texte.substring(1).toLowerCase();
        champ.value = premiereLettre + reste;
    }
}
</script>

```

---

## Atelier 3 : Analyseur et Vérificateur de Mot de Passe

* **Objectif :** Vérifier qu'un mot de passe comporte au moins 8 caractères, dont au moins une lettre majuscule et un chiffre.

### Code JavaScript :

```html
<label for="pwd">Mot de passe :</label>
<input type="password" id="pwd" oninput="verifierMotDePasse()">
<span id="force_pwd"></span>

<script>
function verifierMotDePasse() {
    let mot = document.getElementById("pwd").value;
    let voyant = document.getElementById("force_pwd");
    
    let aMaj = false;
    let aChiffre = false;

    for (let i = 0; i < mot.length; i++) {
        let c = mot.charAt(i);
        if (c >= 'A' && c <= 'Z') aMaj = true;
        if (c >= '0' && c <= '9') aChiffre = true;
    }

    if (mot.length >= 8 && aMaj && aChiffre) {
        voyant.innerHTML = " Fort";
        voyant.style.color = "green";
    } else if (mot.length >= 6) {
        voyant.innerHTML = " Moyen (Majuscule + chiffre requis)";
        voyant.style.color = "orange";
    } else {
        voyant.innerHTML = " Trop court (Min 8 carac)";
        voyant.style.color = "red";
    }
}
</script>

```

---

## Atelier 4 : Jeu Interactif du Nombre Mystère (`Math.random()`)

* **Objectif :** Générer un nombre aléatoire entre 1 et 50 et guider l'utilisateur par des messages "Plus grand" ou "Plus petit".

### Code JavaScript :

```html
<h3>Jeu du Nombre Mystère (1 à 50)</h3>
<input type="number" id="essai" placeholder="Votre proposition">
<button type="button" onclick="jouer()">Tester</button>
<button type="button" onclick="nouvellePartie()">Recommencer</button>
<p id="message_jeu"></p>

<script>
let nombreSecret;
let nbTentatives;

function nouvellePartie() {
    nombreSecret = Math.trunc(Math.random() * 50) + 1;
    nbTentatives = 0;
    document.getElementById("message_jeu").innerHTML = "Partie initialisée ! Devinez le nombre.";
}

function jouer() {
    let prop = Number(document.getElementById("essai").value);
    let msg = document.getElementById("message_jeu");
    nbTentatives++;

    if (isNaN(prop) || prop < 1 || prop > 50) {
        alert("Entrez un entier entre 1 et 50 !");
        return;
    }

    if (prop === nombreSecret) {
        msg.innerHTML = "<b style='color:green;'>Bravo ! Trouvé en " + nbTentatives + " essai(s).</b>";
    } else if (prop < nombreSecret) {
        msg.innerHTML = "C'est <b>Plus grand</b> ! (Essai n°" + nbTentatives + ")";
    } else {
        msg.innerHTML = "C'est <b>Plus petit</b> ! (Essai n°" + nbTentatives + ")";
    }
}

nouvellePartie(); // Initialisation au chargement
</script>

```

---

## Atelier 5 : Affichage Dynamique de Date et Horloge Numérique

* **Objectif :** Exploiter l'objet `Date` pour formater la date courante `JJ/MM/AAAA`.

### Code JavaScript :

```html
<div id="bloc_date" style="padding:10px; background:#eef; border-radius:5px; width:300px;"></div>

<script>
function afficherDateActuelle() {
    let d = new Date();
    let jour = d.getDate();
    let mois = d.getMonth() + 1; // Correction du décalage (0-11)
    let annee = d.getFullYear();

    // Formatage sur 2 chiffres
    if (jour < 10) jour = "0" + jour;
    if (mois < 10) mois = "0" + mois;

    let texteDate = "Date du jour : <b>" + jour + "/" + mois + "/" + annee + "</b>";
    document.getElementById("bloc_date").innerHTML = texteDate;
}

afficherDateActuelle();
</script>

```

---

## Atelier 6 : Recherche et Remplacement de Mots (`replace` / `indexOf`)

* **Objectif :** Remplacer toutes les occurrences d'un mot par un autre dans un texte de formulaire.

### Code JavaScript :

```html
<textarea id="texte_source" rows="4" cols="40">Le langage HTML est facile. Le HTML structure le web.</textarea><br>
Mot à chercher : <input type="text" id="cherche"><br>
Remplacer par : <input type="text" id="remplace"><br>
<button type="button" onclick="remplacerTout()">Remplacer</button>

<script>
function remplacerTout() {
    let contenu = document.getElementById("texte_source").value;
    let mCherche = document.getElementById("cherche").value;
    let mRemplace = document.getElementById("remplace").value;

    if (mCherche.length === 0) {
        alert("Précisez le mot à chercher !");
        return;
    }

    // Boucle de remplacement de toutes les occurrences
    while (contenu.indexOf(mCherche) !== -1) {
        contenu = contenu.replace(mCherche, mRemplace);
    }

    document.getElementById("texte_source").value = contenu;
}
</script>

```

---

## Atelier 7 : Traitement Statistique d'un Tableau de Données (`Array`)

* **Objectif :** Parcourir un tableau de températures relevées par un capteur IoT et calculer : la moyenne, le minimum et le maximum.

### Code JavaScript :

```html
<button type="button" onclick="analyserMesures()">Analyser les données IoT</button>
<div id="stats_iot"></div>

<script>
function analyserMesures() {
    let releves = [22.5, 24.0, 21.0, 26.5, 25.0, 23.5];
    
    let somme = 0;
    let min = releves[0];
    let max = releves[0];

    for (let i = 0; i < releves.length; i++) {
        let val = releves[i];
        somme += val;
        if (val < min) min = val;
        if (val > max) max = val;
    }

    let moy = somme / releves.length;

    document.getElementById("stats_iot").innerHTML = 
        "<p>Nombre de relevés : <b>" + releves.length + "</b></p>" +
        "<p>Moyenne : <b>" + moy.toFixed(1) + " °C</b></p>" +
        "<p>Température Min : <b>" + min + " °C</b> | Max : <b>" + max + " °C</b></p>";
}
</script>

```

---

## Atelier 8 : Calcul Dynamique de Devis avec Liste Déroulante (`selectedIndex`)

* **Objectif :** Mettre à jour le prix total en fonction de la carte microcontrôleur choisie et des capteurs cochés.

### Code JavaScript :

```html
<form>
    Carte choisie :
    <select id="carte" onchange="calculerTotal()">
        <option value="0">-- Choisir --</option>
        <option value="25">ESP32 (25 DT)</option>
        <option value="15">Arduino Uno (15 DT)</option>
    </select>
    <br><br>
    Accessoires :
    <input type="checkbox" id="capteur_dht" value="10" onchange="calculerTotal()"> DHT11 (+10 DT)
    <input type="checkbox" id="capteur_us" value="8" onchange="calculerTotal()"> HC-SR04 (+8 DT)
    <br><br>
    <b>Total à payer : <span id="total">0</span> DT</b>
</form>

<script>
function calculerTotal() {
    let selectCarte = document.getElementById("carte");
    let prixCarte = Number(selectCarte.value);
    let total = prixCarte;

    if (document.getElementById("capteur_dht").checked) {
        total += Number(document.getElementById("capteur_dht").value);
    }
    if (document.getElementById("capteur_us").checked) {
        total += Number(document.getElementById("capteur_us").value);
    }

    document.getElementById("total").innerHTML = total;
}
</script>

```

---

## Atelier 9 : Basculeur de Thème Dynamique (Manipulation des Styles CSS)

* **Objectif :** Modifier les propriétés `backgroundColor`, `color` et `border` de la page par script.

### Code JavaScript :

```html
<button type="button" onclick="appliquerTheme('clair')">Mode Clair</button>
<button type="button" onclick="appliquerTheme('sombre')">Mode Sombre</button>
<div id="boite_contenu" style="padding:20px; margin-top:10px; border:1px solid #ccc;">
    Contenu interactif de la station.
</div>

<script>
function appliquerTheme(mode) {
    let boite = document.getElementById("boite_contenu");
    if (mode === "sombre") {
        document.body.style.backgroundColor = "#1a1a1a";
        boite.style.backgroundColor = "#2d2d2d";
        boite.style.color = "#ffffff";
        boite.style.border = "1px solid #555";
    } else {
        document.body.style.backgroundColor = "#ffffff";
        boite.style.backgroundColor = "#f9f9f9";
        boite.style.color = "#000000";
        boite.style.border = "1px solid #ccc";
    }
}
</script>

```

---

## Atelier 10 : Projet Intégrateur — Validation et Contrôle Complet de Formulaire

* **Objectif :** Concevoir une fonction globale `validerFormulaire()` vérifiant l'ensemble des champs d'une fiche d'inscription avant la soumission.

### Code HTML & JavaScript Complet :

```html
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="utf-8">
    <title>Validation Inscription</title>
</head>
<body>
    <h2>Fiche d'Inscription - Club Robotique & IoT</h2>
    <form id="formInscription" onsubmit="return validerFormulaire()">
        <p>
            <label for="identifiant">Identifiant (Min 4 lettres) :</label><br>
            <input type="text" id="identifiant">
        </p>
        <p>
            <label for="age">Âge (14 à 20 ans) :</label><br>
            <input type="number" id="age">
        </p>
        <p>
            <label for="filiere">Filière :</label><br>
            <select id="filiere">
                <option value="">-- Choisir une filière --</option>
                <option value="3SI">3ème Sciences de l'Informatique</option>
                <option value="3TI">3ème Technologies de l'Informatique</option>
            </select>
        </p>
        <p>
            <input type="checkbox" id="reglement"> J'accepte le règlement intérieur.
        </p>
        <p>
            <input type="submit" value="Confirmer l'inscription">
        </p>
    </form>

    <script>
    function validerFormulaire() {
        let id_val = document.getElementById("identifiant").value.trim();
        let age_val = Number(document.getElementById("age").value);
        let filiere_idx = document.getElementById("filiere").selectedIndex;
        let cgu_coche = document.getElementById("reglement").checked;

        // 1. Contrôle de l'identifiant
        if (id_val.length < 4) {
            alert("L'identifiant doit comporter au moins 4 caractères !");
            document.getElementById("identifiant").style.border = "2px solid red";
            return false;
        } else {
            document.getElementById("identifiant").style.border = "1px solid green";
        }

        // 2. Contrôle de l'âge
        if (isNaN(age_val) || age_val < 14 || age_val > 20) {
            alert("L'âge doit être compris entre 14 et 20 ans !");
            document.getElementById("age").style.border = "2px solid red";
            return false;
        } else {
            document.getElementById("age").style.border = "1px solid green";
        }

        // 3. Contrôle de la sélection
        if (filiere_idx === 0) {
            alert("Veuillez sélectionner votre filière d'études !");
            return false;
        }

        // 4. Contrôle de la case à cocher
        if (!cgu_coche) {
            alert("Vous devez accepter le règlement intérieur pour continuer !");
            return false;
        }

        alert("Inscription validée avec succès !");
        return true;
    }
    </script>
</body>
</html>

```