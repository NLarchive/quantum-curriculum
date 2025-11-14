/**
 * Computational Complexity Module Main Entry Point
 * Integrates content display and interactive quiz components
 */

import * as ContentModule from './complexity-content.js';
import { ComputationalComplexityQuiz } from './complexity-quiz.js';

class ComputationalComplexityApp {
    constructor() {
        const ContentClass = ContentModule.default || ContentModule.ComputationalComplexityContent || (ContentModule.complexityContent && ContentModule.complexityContent.constructor);
        this.content = new ContentClass();
        this.quiz = new ComputationalComplexityQuiz();
        this.currentView = 'overview'; // overview, concepts, quantum, practice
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

        document.getElementById('concepts-btn')?.addEventListener('click', () => {
            this.currentView = 'concepts';
            this.renderConcepts();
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
        document.getElementById('complexity-quiz-btn')?.addEventListener('click', () => {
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
        const buttons = ['overview-btn', 'concepts-btn', 'quantum-btn', 'practice-btn'];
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
                        ${overview.keyConcepts.slice(0, 3).map(concept => `
                            <div class="concept-card">
                                <h4>${concept.name}</h4>
                                <p>${concept.description}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="action-buttons">
                    <button id="complexity-quiz-btn" class="btn btn-primary">
                        <i class="fas fa-brain"></i> Take Quiz
                    </button>
                    <button id="concepts-btn" class="btn btn-secondary">
                        <i class="fas fa-book"></i> Explore Concepts
                    </button>
                </div>
            </div>
        `;

        // Re-attach quiz button listener
        document.getElementById('complexity-quiz-btn')?.addEventListener('click', () => {
            this.quiz.launch();
        });
    }

    /**
     * Render concepts section
     */
    renderConcepts() {
        const contentArea = document.getElementById('content-area');
        if (!contentArea) return;

        const concepts = this.content.getKeyConcepts();

        contentArea.innerHTML = `
            <div class="content-section">
                <h2>Key Concepts in Computational Complexity</h2>

                <div class="concepts-detailed">
                    ${concepts.map(concept => `
                        <div class="concept-detailed">
                            <h3>${concept.name}</h3>
                            <p class="concept-description">${concept.description}</p>
                            <div class="concept-examples">
                                <h4>Examples:</h4>
                                <ul>
                                    ${concept.examples.map(ex => `<li>${ex}</li>`).join('')}
                                </ul>
                            </div>
                            ${concept.notation ? `
                                <div class="concept-notation">
                                    <h4>Notation:</h4>
                                    <p><code>${concept.notation}</code></p>
                                </div>
                            ` : ''}
                        </div>
                    `).join('')}
                </div>

                <div class="complexity-hierarchy">
                    <h3>Complexity Hierarchy</h3>
                    <div class="hierarchy-visual">
                        <div class="complexity-level constant">O(1) - Constant</div>
                        <div class="complexity-level log">O(log n) - Logarithmic</div>
                        <div class="complexity-level linear">O(n) - Linear</div>
                        <div class="complexity-level nlogn">O(n log n) - Linearithmic</div>
                        <div class="complexity-level quadratic">O(n²) - Quadratic</div>
                        <div class="complexity-level cubic">O(n³) - Cubic</div>
                        <div class="complexity-level exponential">O(2^n) - Exponential</div>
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
                    <h3>Where Quantum Advantage Comes From</h3>
                    <div class="advantages-grid">
                        ${quantum.advantages.map(adv => `
                            <div class="advantage-card">
                                <h4>${adv.problem}</h4>
                                <p>${adv.explanation}</p>
                                <div class="complexity-comparison">
                                    <span class="classical">Classical: ${adv.classicalComplexity}</span>
                                    <span class="quantum">Quantum: ${adv.quantumComplexity}</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="complexity-classes">
                    <h3>Complexity Classes and Quantum</h3>
                    <div class="classes-explanation">
                        <p>${quantum.complexityClasses.explanation}</p>
                        <div class="class-definitions">
                            ${quantum.complexityClasses.classes.map(cls => `
                                <div class="class-definition">
                                    <h4>${cls.name} (${cls.abbreviation})</h4>
                                    <p>${cls.description}</p>
                                </div>
                            `).join('')}
                        </div>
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
                <p class="section-intro">Test your understanding of computational complexity with these practice problems.</p>

                <div class="practice-problems">
                    ${practice.map((problem, index) => `
                        <div class="practice-problem">
                            <h3>Problem ${index + 1}: ${problem.title}</h3>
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
                    <button id="complexity-quiz-btn" class="btn btn-primary">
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
        document.getElementById('complexity-quiz-btn')?.addEventListener('click', () => {
            this.quiz.launch();
        });
    }

    /**
     * Handle legacy quiz submission (for backward compatibility)
     */
    handleLegacyQuiz() {
        let score = 0;
        const answers = {
            q1: 'sorting',
            q2: 'nondeterministic-polynomial',
            q3: 'L'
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
    const app = new ComputationalComplexityApp();
    app.init();
});