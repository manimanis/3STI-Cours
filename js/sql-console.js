/**
 * Module Spécifique : Bases de Données & SQL (04-bd.html)
 * Gestion de la Console SQL Interactive (AlaSQL) avec Coloration Syntaxique en Direct
 */

const { createApp, ref, computed, onMounted, nextTick } = Vue;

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

    // Calcul de la coloration syntaxique SQL en temps réel
    const escapeHtml = (str) => {
      return (str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    };

    const highlightedSql = computed(() => {
      const sql = queryInput.value || '';
      const trailingFix = sql.endsWith('\n') ? ' ' : '';
      if (window.hljs) {
        try {
          return window.hljs.highlight(sql, { language: 'sql', ignoreIllegals: true }).value + trailingFix;
        } catch (e) {
          // fallback
        }
      }
      return escapeHtml(sql) + trailingFix;
    });

    const syncScroll = (e) => {
      const pre = document.querySelector('.sql-highlight-layer');
      if (pre && e && e.target) {
        pre.scrollTop = e.target.scrollTop;
        pre.scrollLeft = e.target.scrollLeft;
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        const textarea = e.target;
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const val = textarea.value;

        textarea.value = val.substring(0, start) + '  ' + val.substring(end);
        textarea.selectionStart = textarea.selectionEnd = start + 2;
        queryInput.value = textarea.value;

        nextTick(() => syncScroll({ target: textarea }));
      } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        executeQuery();
      }
    };

    const handleInput = (e) => {
      syncScroll(e);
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
      nextTick(() => {
        const ta = document.querySelector('.sql-input-area');
        if (ta) syncScroll({ target: ta });
      });
    };

    const showTable = (tableName) => {
      activeTable.value = tableName;
      setQuery(`SELECT * FROM ${tableName};`);
    };

    const resetDatabase = () => {
      initDatabase();
      setQuery("SELECT * FROM Eleve;");
    };

    onMounted(() => {
      initDatabase();
      executeQuery();
    });

    return {
      queryInput,
      queryResult,
      queryError,
      querySuccessMsg,
      queryHistory,
      activeTable,
      highlightedSql,
      syncScroll,
      handleKeyDown,
      handleInput,
      executeQuery,
      setQuery,
      showTable,
      resetDatabase
    };
  }
}).mount('#sql-app');
