/**
 * Complexity Classes Module Main Entry Point
 * Integrates content display and interactive quiz components
 */

import { ComplexityClassesContent } from './complexity-classes-content.js';
import { ComplexityClassesQuiz } from './complexity-classes-quiz.js';

class ComplexityClassesApp {
    constructor() {
        this.content = new ComplexityClassesContent();
        this.quiz = new ComplexityClassesQuiz();
        this.currentView = 'overview'; // overview, classes, relationships, quantum, practice
    }

    /**
     * Initialize the application
     */
    init() {
        this.setupEventListeners();
        this.renderOverview();
        this.updateNavigation();
    }

    /**
     * Setup event listeners for navigation and interactions
     */
    setupEventListeners() {
        // Navigation buttons
        document.getElementById('overview-btn')?.addEventListener('click', () => {
            this.currentView = 'overview';
            this.renderOverview();
            this.updateNavigation();
        });

        document.getElementById('classes-btn')?.addEventListener('click', () => {
            this.currentView = 'classes';
            this.renderClasses();
            this.updateNavigation();
        });

        document.getElementById('relationships-btn')?.addEventListener('click', () => {
            this.currentView = 'relationships';
            this.renderRelationships();
            this.updateNavigation();
        });

        document.getElementById('quantum-btn')?.addEventListener('click', () => {
            this.currentView = 'quantum';
            this.renderQuantumConnections();
            this.updateNavigation();
        });

        document.getElementById('practice-btn')?.addEventListener('click', () => {
            this.currentView = 'practice';
            this.renderPractice();
            this.updateNavigation();
        });

        // Quiz button
        document.getElementById('complexity-classes-quiz-btn')?.addEventListener('click', () => {
            this.quiz.launch();
        });

        // Legacy quiz support (remove after full migration)
        document.getElementById('submit')?.addEventListener('click', () => {
            this.handleLegacyQuiz();
        });
    }

    /**
     * Update navigation active states
     */
    updateNavigation() {
        const buttons = ['overview-btn', 'classes-btn', 'relationships-btn', 'quantum-btn', 'practice-btn'];
        buttons.forEach(btnId => {
            const btn = document.getElementById(btnId);
            if (btn) {
                btn.classList.toggle('active', btnId.replace('-btn', '') === this.currentView);
            }
        });
    }

    /**
     * Render overview section
     */
    renderOverview() {
        const contentArea = document.getElementById('content-area');
        if (!contentArea) return;

        const overview = this.content.getOverview();

        contentArea.innerHTML = `
            <div class="content-section">
                <h2>${overview.title}</h2>
                <p class="overview-description">${overview.description}</p>

                <div class="learning-objectives">
                    <h3>Learning Objectives</h3>
                    <ul>
                        ${overview.objectives.map(obj => `<li>${obj}</li>`).join('')}
                    </ul>
                </div>

                <div class="key-concepts-preview">
                    <h3>Key Concepts</h3>
                    <div class="concepts-grid">
                        ${overview.keyConcepts.map(concept => `
                            <div class="concept-card">
                                <h4>${concept.name}</h4>
                                <p>${concept.description}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="action-buttons">
                    <button id="complexity-classes-quiz-btn" class="btn btn-primary">
                        <i class="fas fa-brain"></i> Take Quiz
                    </button>
                    <button id="classes-btn" class="btn btn-secondary">
                        <i class="fas fa-layer-group"></i> Explore Classes
                    </button>
                </div>
            </div>
        `;

        // Re-attach quiz button listener
        document.getElementById('complexity-classes-quiz-btn')?.addEventListener('click', () => {
            this.quiz.launch();
        });
    }

    /**
     * Render complexity classes section
     */
    renderClasses() {
        const contentArea = document.getElementById('content-area');
        if (!contentArea) return;

        const classesData = this.content.getComplexityClasses();

        contentArea.innerHTML = `
            <div class="content-section">
                <h2>Complexity Classes</h2>
                <p class="section-intro">${classesData.explanation}</p>

                <div class="classes-grid">
                    ${classesData.classes.map(cls => `
                        <div class="class-card">
                            <div class="class-header">
                                <h3>${cls.name}</h3>
                                <span class="class-abbrev">${cls.abbreviation}</span>
                            </div>
                            <p class="class-description">${cls.description}</p>
                            <div class="class-examples">
                                <h4>Examples:</h4>
                                <ul>
                                    ${cls.examples.map(ex => `<li>${ex}</li>`).join('')}
                                </ul>
                            </div>
                            <div class="class-significance">
                                <h4>Significance:</h4>
                                <p>${cls.significance}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    /**
     * Render relationships section
     */
    renderRelationships() {
        const contentArea = document.getElementById('content-area');
        if (!contentArea) return;

        const relationships = this.content.getClassRelationships();

        contentArea.innerHTML = `
            <div class="content-section">
                <h2>Class Relationships</h2>

                <div class="hierarchy-section">
                    <h3>Complexity Hierarchy</h3>
                    <div class="hierarchy-diagram">
                        ${relationships.hierarchy.map(relation => `
                            <div class="hierarchy-level">
                                <code>${relation}</code>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="known-results">
                    <h3>Known Results</h3>
                    <ul class="results-list">
                        ${relationships.knownResults.map(result => `<li>${result}</li>`).join('')}
                    </ul>
                </div>

                <div class="open-questions">
                    <h3>Open Questions</h3>
                    <div class="questions-grid">
                        ${relationships.openQuestions.map(q => `
                            <div class="question-card">
                                <h4>${q.question}</h4>
                                <p><strong>Significance:</strong> ${q.significance}</p>
                                <p><strong>Implications:</strong> ${q.implications}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Render quantum connections section
     */
    renderQuantumConnections() {
        const contentArea = document.getElementById('content-area');
        if (!contentArea) return;

        const quantum = this.content.getQuantumConnections();

        contentArea.innerHTML = `
            <div class="content-section">
                <h2>Quantum Computing Connections</h2>
                <p class="section-intro">${quantum.introduction}</p>

                <div class="quantum-advantages">
                    <h3>Quantum Advantages</h3>
                    <div class="advantages-grid">
                        ${quantum.quantumAdvantages.map(adv => `
                            <div class="advantage-card">
                                <h4>${adv.problem}</h4>
                                <div class="complexity-comparison">
                                    <span class="classical">Classical: ${adv.classicalComplexity}</span>
                                    <span class="quantum">Quantum: ${adv.quantumComplexity}</span>
                                </div>
                                <p class="advantage-significance">${adv.significance}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="quantum-relationships">
                    <h3>Class Relationships</h3>
                    <div class="relationships-list">
                        ${quantum.complexityClassRelationships.believedRelationships.map(rel => `
                            <div class="relationship-item">
                                <code>${rel}</code>
                            </div>
                        `).join('')}
                    </div>
                    <div class="relationship-implications">
                        <h4>Implications</h4>
                        <p>${quantum.complexityClassRelationships.implications}</p>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Render practice section
     */
    renderPractice() {
        const contentArea = document.getElementById('content-area');
        if (!contentArea) return;

        const practice = this.content.getPracticeProblems();

        contentArea.innerHTML = `
            <div class="content-section">
                <h2>Practice Problems</h2>
                <p class="section-intro">Test your understanding of complexity classes with these practice problems.</p>

                <div class="practice-problems">
                    ${practice.map((problem, index) => `
                        <div class="practice-problem">
                            <h3>Problem ${index + 1}: ${problem.title}</h3>
                            <p><strong>Difficulty:</strong> ${problem.difficulty}</p>
                            <p>${problem.description}</p>
                            <div class="problem-solution" style="display: none;">
                                <h4>Solution:</h4>
                                <p>${problem.solution}</p>
                            </div>
                            <button class="show-solution-btn btn btn-secondary" data-index="${index}">
                                Show Solution
                            </button>
                        </div>
                    `).join('')}
                </div>

                <div class="practice-actions">
                    <button id="complexity-classes-quiz-btn" class="btn btn-primary">
                        <i class="fas fa-brain"></i> Take Interactive Quiz
                    </button>
                </div>
            </div>
        `;

        // Attach solution toggle listeners
        document.querySelectorAll('.show-solution-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = e.target.getAttribute('data-index');
                const solution = e.target.previousElementSibling;
                const isVisible = solution.style.display !== 'none';

                solution.style.display = isVisible ? 'none' : 'block';
                e.target.textContent = isVisible ? 'Show Solution' : 'Hide Solution';
            });
        });

        // Re-attach quiz button listener
        document.getElementById('complexity-classes-quiz-btn')?.addEventListener('click', () => {
            this.quiz.launch();
        });
    }

    /**
     * Handle legacy quiz submission (for backward compatibility)
     */
    handleLegacyQuiz() {
        let score = 0;
        const answers = {
            q1: 'NP',
            q2: 'Bounded-error Quantum Polynomial',
            q3: 'QMA'
        };

        for (let q in answers) {
            const selected = document.querySelector(`input[name="${q}"]:checked`);
            if (selected && selected.value === answers[q]) {
                score++;
            }
        }

        document.getElementById('result').textContent = `Score: ${score}/${Object.keys(answers).length}`;

        // Suggest using the new quiz
        setTimeout(() => {
            if (confirm('Try our new interactive quiz for a better learning experience!')) {
                this.quiz.launch();
            }
        }, 2000);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const app = new ComplexityClassesApp();
    app.init();
});