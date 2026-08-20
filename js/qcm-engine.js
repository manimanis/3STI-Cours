/**
 * qcm-engine.js
 * Moteur Universel et Modulaire de QCM Interactifs pour le projet 3STI-Cours
 * Conçu pour gérer des exercices QCM indépendants ou groupés avec :
 * - Gestion des exercices QCM distincts (ex: 4 exercices de 5 questions)
 * - Validation, score partiel et score global consolidé
 * - Retours pédagogiques immédiats avec explications détaillées
 * - Animations visuelles et célébration par confettis
 */

(function () {
  'use strict';

  /**
   * Initialise une application QCM interactive basée sur Vue 3
   * @param {string} containerId - ID du conteneur HTML (ex: 'se-app' ou 'iot-app')
   * @param {Object} config - Configuration du QCM
   * @param {Array} config.groups - Liste des groupes d'exercices [{ id, title, domain, description, questions }]
   * @param {Function} [config.onScoreUpdate] - Callback optionnel lors du changement de score
   * @returns {Object|null} - Instance de l'application Vue
   */
  window.initQCMEngine = function (containerId, config) {
    const container = document.getElementById(containerId);
    if (!container || !window.Vue) {
      console.warn(`[QCMEngine] Conteneur '#${containerId}' ou bibliothèque Vue.js introuvable.`);
      return null;
    }

    const { createApp, ref, computed } = window.Vue;

    // Normalisation des groupes d'exercices
    const rawGroups = config.groups || [
      {
        id: 'ex-default',
        title: config.title || 'Exercice QCM',
        domain: config.domain || 'Général',
        description: config.description || '',
        questions: config.questions || []
      }
    ];

    const rawAssociations = config.associations || [];

    const app = createApp({
      data() {
        return {
          groups: rawGroups.map((g, gIdx) => ({
            id: g.id || `qcm-group-${gIdx + 1}`,
            title: g.title || `Exercice ${gIdx + 1}`,
            domain: g.domain || '',
            description: g.description || '',
            questions: g.questions || [],
            userAnswers: new Array(g.questions.length).fill(null),
            submitted: false,
            score: 0
          })),
          associations: rawAssociations.map((ex, exIdx) => ({
            id: ex.id || `assoc-ex-${exIdx + 1}`,
            title: ex.title || `Association ${exIdx + 1}`,
            badge: ex.badge || 'Association',
            icon: ex.icon || 'bi bi-puzzle-fill',
            description: ex.description || 'Reliez chaque élément de la Colonne A à son correspondant dans la Colonne B.',
            leftHeader: ex.leftHeader || 'Colonne A',
            rightHeader: ex.rightHeader || 'Colonne B',
            items: (ex.items || []).map(item => ({
              id: item.id || '',
              text: item.text || '',
              correctKey: (item.correctKey || '').toLowerCase(),
              explanation: item.explanation || '',
              selectedKey: ''
            })),
            targets: (ex.targets || []).map(t => ({
              key: (t.key || '').toLowerCase(),
              text: t.text || ''
            })),
            selectedLeftIndex: null,
            submitted: false,
            score: 0,
            showSolution: false
          }))
        };
      },
      computed: {
        totalQuestions() {
          return this.groups.reduce((acc, g) => acc + g.questions.length, 0);
        },
        totalScore() {
          return this.groups.reduce((acc, g) => acc + (g.submitted ? g.score : 0), 0);
        },
        allSubmitted() {
          return this.groups.length > 0 && this.groups.every(g => g.submitted);
        },
        globalProgressPercentage() {
          if (this.totalQuestions === 0) return 0;
          return Math.round((this.totalScore / this.totalQuestions) * 100);
        }
      },
      methods: {
        /**
         * Sélection d'une option pour une question d'un groupe donné
         */
        selectAnswer(groupIndex, questionIndex, optionIndex) {
          const group = this.groups[groupIndex];
          if (!group || group.submitted || !group.userAnswers) return;
          group.userAnswers[questionIndex] = optionIndex;
        },

        /**
         * Classe CSS dynamique d'une option
         */
        getOptionClass(groupIndex, questionIndex, optionIndex) {
          const group = this.groups[groupIndex];
          if (!group || !group.questions || !group.questions[questionIndex]) return 'btn-outline-secondary';
          const chosen = group.userAnswers ? group.userAnswers[questionIndex] : null;
          const correct = group.questions[questionIndex].correct;

          if (!group.submitted) {
            return chosen === optionIndex
              ? 'btn-primary text-white fw-bold shadow-sm'
              : 'btn-outline-secondary';
          }

          // Après validation de l'exercice
          if (optionIndex === correct) {
            return 'btn-success text-white fw-bold shadow-sm';
          }
          if (chosen === optionIndex && optionIndex !== correct) {
            return 'btn-danger text-white fw-bold shadow-sm';
          }
          return 'btn-outline-secondary opacity-50';
        },

        /**
         * Validation d'un groupe d'exercice particulier
         */
        submitGroup(groupIndex) {
          const group = this.groups[groupIndex];
          if (!group || !group.questions) return;
          let score = 0;
          group.questions.forEach((q, idx) => {
            if (group.userAnswers && group.userAnswers[idx] === q.correct) {
              score++;
            }
          });
          group.score = score;
          group.submitted = true;

          // Célébration par confettis si réussite élevée (>= 80% soit 4/5 ou 5/5)
          const successRatio = group.questions.length > 0 ? score / group.questions.length : 0;
          if (successRatio >= 0.8 && window.confetti) {
            window.confetti({
              particleCount: 80,
              spread: 70,
              origin: { y: 0.65 }
            });
          }

          if (typeof config.onScoreUpdate === 'function') {
            config.onScoreUpdate(this.totalScore, this.totalQuestions);
          }
        },

        /**
         * Réinitialisation d'un groupe d'exercice
         */
        resetGroup(groupIndex) {
          const group = this.groups[groupIndex];
          if (!group) return;
          group.userAnswers = new Array((group.questions || []).length).fill(null);
          group.submitted = false;
          group.score = 0;

          if (typeof config.onScoreUpdate === 'function') {
            config.onScoreUpdate(this.totalScore, this.totalQuestions);
          }
        },

        /**
         * Validation globale de tous les groupes d'exercices
         */
        submitAll() {
          this.groups.forEach((_, idx) => {
            this.submitGroup(idx);
          });
          if (this.globalProgressPercentage >= 70 && window.confetti) {
            window.confetti({
              particleCount: 150,
              spread: 90,
              origin: { y: 0.6 }
            });
          }
        },

        /**
         * Réinitialisation de tous les groupes d'exercices
         */
        resetAll() {
          this.groups.forEach((_, idx) => {
            this.resetGroup(idx);
          });
        },

        // --- Méthodes pour les Exercices d'Association ---
        getAssocSelectClass(assoc, item) {
          if (!assoc || !item) return '';
          if (!assoc.submitted) {
            return item.selectedKey ? 'border-primary shadow-xs' : '';
          }
          return item.selectedKey === item.correctKey 
            ? 'border-success bg-success-subtle text-success-emphasis' 
            : 'border-danger bg-danger-subtle text-danger-emphasis';
        },

        getAssocTargetText(assoc, targetKey) {
          if (!assoc || !assoc.targets) return '';
          const t = assoc.targets.find(target => target.key.toLowerCase() === (targetKey || '').toLowerCase());
          return t ? t.text : '';
        },

        submitAssoc(aIdx) {
          const ex = this.associations[aIdx];
          if (!ex || !ex.items) return;
          let sc = 0;
          ex.items.forEach(item => {
            if (item.selectedKey && item.selectedKey.toLowerCase() === item.correctKey.toLowerCase()) {
              sc++;
            }
          });
          ex.score = sc;
          ex.submitted = true;

          if (sc >= Math.ceil(ex.items.length * 0.8) && window.confetti) {
            window.confetti({
              particleCount: 90,
              spread: 70,
              origin: { y: 0.65 }
            });
          }
        },

        resetAssoc(aIdx) {
          const ex = this.associations[aIdx];
          if (!ex || !ex.items) return;
          ex.items.forEach(item => {
            item.selectedKey = '';
          });
          ex.submitted = false;
          ex.score = 0;
          ex.showSolution = false;
        }
      }
    });

    app.mount(container);
    return app;
  };

  /**
   * =========================================================================
   * 2. MOTEUR INTERACTIF D'EXERCICES D'ASSOCIATION ("Relier par une flèche")
   * =========================================================================
   * Conserve le tableau initial avec les propositions (Colonne A & Colonne B)
   * et place les sélecteurs 1. [Options A-E] à la suite du tableau.
   * 
   * @param {string} containerId - ID de l'élément HTML conteneur (ex: 'association-se-app')
   * @param {Object} config - Configuration des exercices d'association
   * @param {Array} config.exercises - Liste des exercices [{ id, title, badge, icon, description, leftHeader, rightHeader, items, targets }]
   * @returns {Object|null} - Instance de l'application Vue
   */
  window.initAssociationEngine = function (containerId, config) {
    const container = document.getElementById(containerId);
    if (!container || !window.Vue) {
      console.warn(`[AssociationEngine] Conteneur '#${containerId}' ou Vue.js introuvable.`);
      return null;
    }

    const { createApp } = window.Vue;
    const rawExercises = (config && config.exercises) || [];

    // Si le conteneur est vide ou ne contient pas de template Vue personnalisé, injection du template HTML interactif
    if (!container.innerHTML.trim() || !container.querySelector('.assoc-card')) {
      container.innerHTML = `
        <div class="association-app-wrapper">
          <div v-for="(ex, exIdx) in exercises" :key="exIdx" class="card card-custom mb-4 shadow-sm assoc-card" :id="ex.id || ('assoc-' + exIdx)">
            <div class="card-header bg-body-tertiary d-flex justify-content-between align-items-center flex-wrap gap-2 py-3">
              <div class="fw-bold fs-6">
                <i :class="ex.icon || 'bi bi-puzzle-fill'" class="text-primary me-2"></i> {{ ex.title }}
              </div>
              <span class="badge bg-primary-subtle text-primary border border-primary-subtle px-3 py-1 fw-bold">
                {{ ex.badge || 'Association' }} &bull; {{ ex.items.length }} paires
              </span>
            </div>
            
            <div class="card-body">
              <p class="small text-muted mb-3">{{ ex.description }}</p>

              <!-- Tableau initial des propositions -->
              <div class="table-responsive">
                <table class="table table-bordered table-sm align-middle small mb-3">
                  <thead class="table-light">
                    <tr>
                      <th style="width: 45%;">{{ ex.leftHeader || 'Colonne A (Composant / Notion)' }}</th>
                      <th class="text-center" style="width: 30px;"></th>
                      <th style="width: 52%;">{{ ex.rightHeader || 'Colonne B (Définition / Rôle)' }}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(item, iIdx) in ex.items" :key="iIdx">
                      <td class="fw-bold">{{ item.text }}</td>
                      <td class="text-center text-muted">&bull;</td>
                      <td>
                        <span v-if="ex.targets[iIdx]">
                          <strong>{{ ex.targets[iIdx].key.toLowerCase() }}.</strong> {{ ex.targets[iIdx].text }}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <!-- Zone de Sélection interactive à la suite du tableau -->
              <div class="p-3 bg-body-tertiary rounded-3 border mb-3">
                <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2">
                  <span class="fw-bold small text-primary">
                    <i class="bi bi-pencil-square me-1"></i> Réponse : Associez chaque numéro (1 à {{ ex.items.length }}) à sa lettre correspondante (A-{{ String.fromCharCode(64 + ex.targets.length) }}) :
                  </span>
                  <span v-if="ex.submitted" class="badge" :class="ex.score >= Math.ceil(ex.items.length * 0.8) ? 'bg-success' : 'bg-warning text-dark'">
                    Score : {{ ex.score }} / {{ ex.items.length }} ({{ Math.round((ex.score / ex.items.length) * 100) }}%)
                  </span>
                </div>

                <div class="d-flex flex-wrap align-items-center gap-3 py-1">
                  <div v-for="(item, iIdx) in ex.items" :key="iIdx" class="d-flex align-items-center gap-2">
                    <label class="fw-bold small mb-0">{{ iIdx + 1 }}.</label>
                    <select class="form-select form-select-sm fw-bold text-center" 
                            style="width: 80px;" 
                            v-model="item.selectedKey" 
                            :disabled="ex.submitted"
                            :class="getSelectClass(ex, item)">
                      <option value="">--</option>
                      <option v-for="t in ex.targets" :key="t.key" :value="t.key.toLowerCase()">
                        {{ t.key.toUpperCase() }}
                      </option>
                    </select>
                    <span v-if="ex.submitted" class="small">
                      <i v-if="item.selectedKey === item.correctKey" class="bi bi-check-circle-fill text-success fs-6"></i>
                      <span v-else class="text-danger fw-bold">
                        <i class="bi bi-x-circle-fill"></i> ({{ item.correctKey.toUpperCase() }})
                      </span>
                    </span>
                  </div>
                </div>
              </div>

              <!-- Boutons d'Action -->
              <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mt-3 pt-2 border-top">
                <div class="d-flex gap-2">
                  <button v-if="!ex.submitted" class="btn btn-primary px-4 fw-bold shadow-sm" @click="submitExercise(exIdx)">
                    <i class="bi bi-send-check me-2"></i> Valider l'association
                  </button>
                  <button v-else class="btn btn-outline-secondary px-4 fw-bold" @click="resetExercise(exIdx)">
                    <i class="bi bi-arrow-clockwise me-2"></i> Recommencer
                  </button>
                </div>

                <!-- Solution toggle -->
                <button class="btn btn-sm btn-outline-info" type="button" @click="ex.showSolution = !ex.showSolution">
                  <i class="bi" :class="ex.showSolution ? 'bi-eye-slash-fill' : 'bi-eye-fill'"></i>
                  {{ ex.showSolution ? 'Masquer le corrigé' : 'Afficher la solution attendue' }}
                </button>
              </div>

              <!-- Corrigé détaillé -->
              <div v-if="ex.showSolution" class="mt-3 p-3 bg-success-subtle border border-success-subtle rounded-3 small">
                <h6 class="fw-bold text-success-emphasis mb-2"><i class="bi bi-check2-all me-1"></i> Solution officielle attendue :</h6>
                <ul class="mb-0 ps-3 text-success-emphasis">
                  <li v-for="(item, iIdx) in ex.items" :key="iIdx" class="mb-1">
                    <strong>{{ item.text }}</strong> &rarr; <span class="badge bg-success">{{ item.correctKey.toUpperCase() }}</span>
                    <span class="text-muted ms-1">({{ getTargetText(ex, item.correctKey) }})</span>
                    <div v-if="item.explanation" class="text-dark-emphasis small fst-italic mt-1">
                      {{ item.explanation }}
                    </div>
                  </li>
                </ul>
              </div>

            </div>
          </div>
        </div>
      `;
    }

    const app = createApp({
      data() {
        return {
          exercises: rawExercises.map((ex, exIdx) => ({
            id: ex.id || `assoc-ex-${exIdx + 1}`,
            title: ex.title || `Association ${exIdx + 1}`,
            badge: ex.badge || 'Association',
            icon: ex.icon || 'bi bi-puzzle-fill',
            description: ex.description || 'Reliez chaque élément de la Colonne A à son correspondant dans la Colonne B.',
            leftHeader: ex.leftHeader || 'Colonne A (Composant / Notion)',
            rightHeader: ex.rightHeader || 'Colonne B (Définition / Rôle)',
            items: (ex.items || []).map(item => ({
              id: item.id || '',
              text: item.text || '',
              correctKey: (item.correctKey || '').toLowerCase(),
              explanation: item.explanation || '',
              selectedKey: ''
            })),
            targets: (ex.targets || []).map(t => ({
              key: (t.key || '').toLowerCase(),
              text: t.text || ''
            })),
            submitted: false,
            score: 0,
            showSolution: false
          }))
        };
      },
      methods: {
        getSelectClass(ex, item) {
          if (!ex || !item) return '';
          if (!ex.submitted) {
            return item.selectedKey ? 'border-primary shadow-xs' : '';
          }
          return item.selectedKey === item.correctKey 
            ? 'border-success bg-success-subtle text-success-emphasis' 
            : 'border-danger bg-danger-subtle text-danger-emphasis';
        },

        getTargetText(ex, targetKey) {
          if (!ex || !ex.targets) return '';
          const t = ex.targets.find(target => target.key.toLowerCase() === (targetKey || '').toLowerCase());
          return t ? t.text : '';
        },

        submitExercise(exIdx) {
          const ex = this.exercises[exIdx];
          if (!ex || !ex.items) return;
          let sc = 0;
          ex.items.forEach(item => {
            if (item.selectedKey && item.selectedKey.toLowerCase() === item.correctKey.toLowerCase()) {
              sc++;
            }
          });
          ex.score = sc;
          ex.submitted = true;

          if (sc >= Math.ceil(ex.items.length * 0.8) && window.confetti) {
            window.confetti({
              particleCount: 90,
              spread: 70,
              origin: { y: 0.65 }
            });
          }
        },

        resetExercise(exIdx) {
          const ex = this.exercises[exIdx];
          if (!ex || !ex.items) return;
          ex.items.forEach(item => {
            item.selectedKey = '';
          });
          ex.submitted = false;
          ex.score = 0;
          ex.showSolution = false;
        }
      }
    });

    app.mount(container);
    return app;
  };
})();

