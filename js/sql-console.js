/**
 * Module Spécifique : Bases de Données & SQL (04-bd.html)
 * Gestion de la Console SQL Interactive (AlaSQL) et du QCM
 */

const { createApp, ref, onMounted } = Vue;

createApp({
  setup() {
    const queryInput = ref("SELECT * FROM Eleve;");
    const queryResult = ref(null);
    const queryError = ref(null);
    const querySuccessMsg = ref(null);
    const queryHistory = ref([]);
    const activeTable = ref('Eleve');

    // Initialisation de la base de données pédagogique en mémoire avec AlaSQL
    const initDatabase = () => {
      try {
        alasql('DROP TABLE IF EXISTS Note;');
        alasql('DROP TABLE IF EXISTS Matiere;');
        alasql('DROP TABLE IF EXISTS Eleve;');
        alasql('DROP TABLE IF EXISTS Classe;');

        // 1. Table Classe
        alasql('CREATE TABLE Classe (id_classe INT PRIMARY KEY, nom_classe STRING);');
        alasql("INSERT INTO Classe VALUES (1, '3ème STI 1'), (2, '3ème STI 2'), (3, '4ème SI');");

        // 2. Table Eleve
        alasql('CREATE TABLE Eleve (id_eleve INT PRIMARY KEY, nom STRING, prenom STRING, date_naissance STRING, id_classe INT);');
        alasql(`INSERT INTO Eleve VALUES 
          (101, 'Ben Ali', 'Sami', '2008-04-12', 1),
          (102, 'Trabelsi', 'Nour', '2008-09-25', 1),
          (103, 'Gharbi', 'Yassine', '2007-11-03', 2),
          (104, 'Mejri', 'Salma', '2008-02-18', 2),
          (105, 'Khlifi', 'Amine', '2008-06-30', 1);`);

        // 3. Table Matiere
        alasql('CREATE TABLE Matiere (code_mat STRING PRIMARY KEY, libelle STRING, coef FLOAT);');
        alasql(`INSERT INTO Matiere VALUES 
          ('STI', 'Systèmes & Technologies Info', 3.0),
          ('ALGO', 'Algorithmique & Prog', 3.0),
          ('MATH', 'Mathématiques', 3.0),
          ('TIC', 'Technologies de Comm', 1.5);`);

        // 4. Table Note
        alasql('CREATE TABLE Note (id_note INT PRIMARY KEY, id_eleve INT, code_mat STRING, note FLOAT);');
        alasql(`INSERT INTO Note VALUES 
          (1, 101, 'STI', 16.5),
          (2, 101, 'ALGO', 14.0),
          (3, 102, 'STI', 18.0),
          (4, 102, 'MATH', 15.5),
          (5, 103, 'STI', 12.0),
          (6, 104, 'ALGO', 17.0),
          (7, 105, 'STI', 13.5);`);

        querySuccessMsg.value = "Base de données initialisée avec succès (Tables : Classe, Eleve, Matiere, Note).";
        queryError.value = null;
      } catch (err) {
        queryError.value = "Erreur lors de l'initialisation de la BD : " + err.message;
      }
    };

    // Exécution d'une requête SQL
    const executeQuery = () => {
      const sql = queryInput.value.trim();
      if (!sql) return;

      queryError.value = null;
      querySuccessMsg.value = null;
      queryResult.value = null;

      try {
        const res = alasql(sql);
        
        // Ajouter à l'historique
        if (!queryHistory.value.includes(sql)) {
          queryHistory.value.unshift(sql);
          if (queryHistory.value.length > 5) queryHistory.value.pop();
        }

        if (Array.isArray(res)) {
          if (res.length > 0 && typeof res[0] === 'object') {
            const columns = Object.keys(res[0]);
            queryResult.value = {
              columns: columns,
              rows: res,
              count: res.length
            };
            querySuccessMsg.value = `Requête exécutée avec succès (${res.length} enregistrement(s) trouvé(s)).`;
          } else {
            querySuccessMsg.value = `Requête exécutée avec succès. Résultat : ${JSON.stringify(res)}`;
          }
        } else {
          querySuccessMsg.value = `Commande SQL exécutée avec succès (Résultat : ${res}).`;
        }
      } catch (err) {
        queryError.value = "Erreur SQL : " + err.message;
      }
    };

    const setQuery = (sql) => {
      queryInput.value = sql;
      executeQuery();
    };

    const showTable = (tableName) => {
      activeTable.value = tableName;
      setQuery(`SELECT * FROM ${tableName};`);
    };

    const resetDatabase = () => {
      initDatabase();
      showTable('Eleve');
    };

    onMounted(() => {
      initDatabase();
      executeQuery();
    });

    // 2. QCM Interactif BDR & SQL
    const questions = ref([
      {
        question: "1. Quelle clause SQL permet de trier les résultats par ordre décroissant ?",
        options: [
          { text: "ORDER BY ... DESC", correct: true },
          { text: "GROUP BY ... DESC", correct: false },
          { text: "SORT BY ... DOWN", correct: false },
          { text: "ARRANGE BY ... DECR", correct: false }
        ],
        selected: null,
        validated: false,
        explanation: "La clause 'ORDER BY nom_colonne DESC' trie les lignes du résultat par ordre décroissant (du plus grand au plus petit ou de Z à A)."
      },
      {
        question: "2. Quelle instruction SQL (DDL) permet d'ajouter une nouvelle colonne dans une table existante ?",
        options: [
          { text: "UPDATE TABLE Eleve ADD COLUMN ...", correct: false },
          { text: "MODIFY TABLE Eleve INSERT ...", correct: false },
          { text: "ALTER TABLE Eleve ADD COLUMN ...", correct: true },
          { text: "INSERT INTO Eleve (colonne)", correct: false }
        ],
        selected: null,
        validated: false,
        explanation: "La commande de définition 'ALTER TABLE nom_table ADD [COLUMN] ...' est utilisée pour modifier la structure d'une table."
      },
      {
        question: "3. Quelle contrainte d'intégrité garantit qu'une valeur de clé étrangère fait obligatoirement référence à une clé primaire existante ?",
        options: [
          { text: "Contrainte de domaine (CHECK)", correct: false },
          { text: "Contrainte référentielle (FOREIGN KEY ... REFERENCES)", correct: true },
          { text: "Contrainte de non-nullité (NOT NULL)", correct: false },
          { text: "Contrainte de valeur par défaut (DEFAULT)", correct: false }
        ],
        selected: null,
        validated: false,
        explanation: "L'intégrité référentielle (FOREIGN KEY) assure la cohérence des liens entre tables et empêche l'existence d'enregistrements 'orphelins'."
      },
      {
        question: "4. Pour rechercher tous les élèves dont le prénom commence par la lettre 'S', quelle condition WHERE utilise-t-on ?",
        options: [
          { text: "WHERE prenom = 'S*'", correct: false },
          { text: "WHERE prenom IN ('S')", correct: false },
          { text: "WHERE prenom CONTAINS 'S'", correct: false },
          { text: "WHERE prenom LIKE 'S%'", correct: true }
        ],
        selected: null,
        validated: false,
        explanation: "L'opérateur 'LIKE' avec le caractère joker '%' représente zéro, un ou plusieurs caractères quelconques ('S%' = commence par 'S')."
      }
    ]);

    const selectOption = (qIndex, oIndex) => {
      if (questions.value[qIndex].validated) return;
      questions.value[qIndex].selected = oIndex;
    };

    const validateQuiz = () => {
      let score = 0;
      questions.value.forEach(q => {
        q.validated = true;
        if (q.selected !== null && q.options[q.selected].correct) {
          score++;
        }
      });

      if (score === questions.value.length && typeof confetti !== 'undefined') {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    };

    const resetQuiz = () => {
      questions.value.forEach(q => {
        q.selected = null;
        q.validated = false;
      });
    };

    return {
      queryInput,
      queryResult,
      queryError,
      querySuccessMsg,
      queryHistory,
      activeTable,
      executeQuery,
      setQuery,
      showTable,
      resetDatabase,
      questions,
      selectOption,
      validateQuiz,
      resetQuiz
    };
  }
}).mount('#sql-app');
