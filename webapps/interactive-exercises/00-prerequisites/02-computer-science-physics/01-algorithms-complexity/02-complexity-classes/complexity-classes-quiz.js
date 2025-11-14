/**
 * Complexity Classes Quiz Component
 * Interactive quiz about P, NP, BQP, and complexity theory
 */

export class ComplexityClassesQuiz {
    constructor() {
        this.questions = [
            {
                id: 1,
                question: "Which complexity class contains problems that can be solved in polynomial time on a classical computer?",
                options: [
                    "NP",
                    "P",
                    "NP-complete",
                    "BQP"
                ],
                correct: 1,
                explanation: "P (Polynomial time) contains all decision problems that can be solved by a deterministic algorithm in polynomial time."
            },
            {
                id: 2,
                question: "What does NP stand for in complexity theory?",
                options: [
                    "Non-Polynomial",
                    "Nondeterministic Polynomial",
                    "New Problem",
                    "Not Possible"
                ],
                correct: 1,
                explanation: "NP stands for Nondeterministic Polynomial - problems where solutions can be verified in polynomial time."
            },
            {
                id: 3,
                question: "Which of these is an example of an NP-complete problem?",
                options: [
                    "Sorting a list",
                    "Finding shortest paths",
                    "Traveling Salesman Problem",
                    "Matrix multiplication"
                ],
                correct: 2,
                explanation: "The Traveling Salesman Problem is NP-complete - we can verify solutions efficiently, but finding optimal solutions is hard."
            },
            {
                id: 4,
                question: "If P = NP, what would be true?",
                options: [
                    "All problems would be solvable in polynomial time",
                    "Quantum computers would be useless",
                    "Cryptography would be impossible",
                    "All NP problems would be in P"
                ],
                correct: 3,
                explanation: "If P = NP, every problem whose solution can be verified quickly could also be solved quickly, including many currently hard problems."
            },
            {
                id: 5,
                question: "Which complexity class contains problems efficiently solvable by quantum computers?",
                options: [
                    "P",
                    "NP",
                    "BQP",
                    "NP-complete"
                ],
                correct: 2,
                explanation: "BQP (Bounded-Error Quantum Polynomial) contains problems that quantum computers can solve in polynomial time with bounded error."
            },
            {
                id: 6,
                question: "What is the relationship between NP-complete and NP?",
                options: [
                    "NP-complete = NP",
                    "NP-complete ⊂ NP",
                    "NP ⊂ NP-complete",
                    "They are disjoint"
                ],
                correct: 1,
                explanation: "NP-complete is a subset of NP - all NP-complete problems are in NP, but not all NP problems are NP-complete."
            },
            {
                id: 7,
                question: "Why is integer factorization likely not in P?",
                options: [
                    "No one has found a polynomial-time algorithm yet",
                    "It's proven to be hard",
                    "It's NP-complete",
                    "It requires exponential time"
                ],
                correct: 0,
                explanation: "While no polynomial-time classical algorithm is known for factoring, it hasn't been proven that none exists. Shor's quantum algorithm shows it's in BQP."
            },
            {
                id: 8,
                question: "Which of these relationships is definitely known to be true?",
                options: [
                    "P = NP",
                    "P ⊂ NP",
                    "NP ⊂ P",
                    "BQP ⊂ NP"
                ],
                correct: 1,
                explanation: "P ⊂ NP is definitely true - any problem solvable in polynomial time can also be verified in polynomial time."
            },
            {
                id: 9,
                question: "What makes a problem NP-hard?",
                options: [
                    "It's in NP",
                    "It's at least as hard as any NP problem",
                    "It can be solved in polynomial time",
                    "It only requires logarithmic space"
                ],
                correct: 1,
                explanation: "NP-hard problems are at least as hard as the hardest problems in NP. They may not even be in NP themselves."
            },
            {
                id: 10,
                question: "Why are quantum computers believed to provide advantage over classical computers?",
                options: [
                    "They can solve all NP problems",
                    "They can solve problems in BQP that are not in P",
                    "They make P = NP",
                    "They eliminate the need for algorithms"
                ],
                correct: 1,
                explanation: "Quantum computers can solve problems in BQP (like factoring via Shor's algorithm) that are not known to be in P, providing computational advantage."
            }
        ];

        this.currentQuestion = 0;
        this.score = 0;
        this.answers = [];
        this.quizStarted = false;
    }

    /**
     * Start the quiz
     */
    startQuiz() {
        this.currentQuestion = 0;
        this.score = 0;
        this.answers = [];
        this.quizStarted = true;
        this.renderQuestion();
    }

    /**
     * Render current question
     */
    renderQuestion() {
        const question = this.questions[this.currentQuestion];
        const quizContainer = document.getElementById('quiz-container');

        if (!quizContainer) {
            console.error('Quiz container not found');
            return;
        }

        const html = `
            <div class="quiz-card">
                <div class="quiz-header">
                    <h3>Question ${this.currentQuestion + 1} of ${this.questions.length}</h3>
                    <div class="quiz-progress">
                        <div class="progress-bar" style="width: ${(this.currentQuestion / this.questions.length) * 100}%"></div>
                    </div>
                </div>

                <div class="quiz-question">
                    <p>${question.question}</p>
                </div>

                <div class="quiz-options">
                    ${question.options.map((option, index) => `
                        <button class="quiz-option-btn" data-index="${index}">
                            <span class="option-letter">${String.fromCharCode(65 + index)}</span>
                            <span class="option-text">${option}</span>
                        </button>
                    `).join('')}
                </div>

                <div id="question-feedback" class="feedback-container" style="display: none;"></div>

                <div class="quiz-navigation">
                    <button id="quit-quiz-btn" class="btn btn-secondary">
                        <i class="fas fa-times"></i> Quit Quiz
                    </button>
                    <button id="next-question-btn" class="btn btn-primary" style="display: none;">
                        Next Question <i class="fas fa-arrow-right"></i>
                    </button>
                </div>
            </div>
        `;

        quizContainer.innerHTML = html;
        this.attachQuestionListeners();
    }

    /**
     * Attach event listeners to question elements
     */
    attachQuestionListeners() {
        // Option buttons
        document.querySelectorAll('.quiz-option-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(btn.getAttribute('data-index'));
                this.selectAnswer(index);
            });
        });

        // Quit button
        const quitBtn = document.getElementById('quit-quiz-btn');
        if (quitBtn) {
            quitBtn.addEventListener('click', () => this.quitQuiz());
        }

        // Next button
        const nextBtn = document.getElementById('next-question-btn');
        if (nextBtn) {
            nextBtn.addEventListener('click', () => this.nextQuestion());
        }
    }

    /**
     * Handle answer selection
     */
    selectAnswer(selectedIndex) {
        const question = this.questions[this.currentQuestion];
        const isCorrect = selectedIndex === question.correct;

        // Disable all option buttons
        document.querySelectorAll('.quiz-option-btn').forEach(btn => {
            btn.disabled = true;
            const index = parseInt(btn.getAttribute('data-index'));

            if (index === question.correct) {
                btn.classList.add('correct');
            } else if (index === selectedIndex && !isCorrect) {
                btn.classList.add('incorrect');
            }
        });

        // Record answer
        this.answers.push({
            questionId: question.id,
            selected: selectedIndex,
            correct: question.correct,
            isCorrect: isCorrect
        });

        if (isCorrect) {
            this.score++;
        }

        // Show feedback
        this.showFeedback(isCorrect, question.explanation);

        // Show next button
        document.getElementById('next-question-btn').style.display = 'block';
    }

    /**
     * Show feedback for answer
     */
    showFeedback(isCorrect, explanation) {
        const feedbackContainer = document.getElementById('question-feedback');

        const html = `
            <div class="feedback ${isCorrect ? 'success' : 'error'}">
                <div class="feedback-icon">
                    <i class="fas ${isCorrect ? 'fa-check-circle' : 'fa-times-circle'}"></i>
                </div>
                <div class="feedback-content">
                    <h4>${isCorrect ? 'Correct!' : 'Incorrect'}</h4>
                    <p>${explanation}</p>
                </div>
            </div>
        `;

        feedbackContainer.innerHTML = html;
        feedbackContainer.style.display = 'block';
    }

    /**
     * Move to next question or show results
     */
    nextQuestion() {
        this.currentQuestion++;

        if (this.currentQuestion < this.questions.length) {
            this.renderQuestion();
        } else {
            this.showResults();
        }
    }

    /**
     * Show quiz results
     */
    showResults() {
        const quizContainer = document.getElementById('quiz-container');
        const percentage = Math.round((this.score / this.questions.length) * 100);

        let performanceLevel = '';
        let performanceMessage = '';
        let performanceIcon = '';

        if (percentage >= 90) {
            performanceLevel = 'Outstanding';
            performanceMessage = 'Excellent! You have a deep understanding of complexity classes and their relationships.';
            performanceIcon = 'fa-trophy';
        } else if (percentage >= 80) {
            performanceLevel = 'Excellent';
            performanceMessage = 'Great work! You understand the fundamentals of complexity theory.';
            performanceIcon = 'fa-star';
        } else if (percentage >= 70) {
            performanceLevel = 'Good';
            performanceMessage = 'Well done! You grasp the key concepts of P, NP, and quantum complexity classes.';
            performanceIcon = 'fa-medal';
        } else if (percentage >= 60) {
            performanceLevel = 'Fair';
            performanceMessage = 'Not bad! Review the relationships between complexity classes and quantum advantages.';
            performanceIcon = 'fa-certificate';
        } else {
            performanceLevel = 'Needs Review';
            performanceMessage = 'Keep studying! Focus on understanding what makes problems hard and quantum advantages.';
            performanceIcon = 'fa-book';
        }

        const html = `
            <div class="quiz-results">
                <div class="results-header">
                    <i class="fas ${performanceIcon} results-icon"></i>
                    <h2>Quiz Complete!</h2>
                </div>

                <div class="results-score">
                    <div class="score-circle">
                        <svg viewBox="0 0 100 100">
                            <circle cx="50" cy="50" r="45" fill="none" stroke="#e0e0e0" stroke-width="10"/>
                            <circle cx="50" cy="50" r="45" fill="none" stroke="var(--primary-color)" stroke-width="10"
                                    stroke-dasharray="${percentage * 2.83}, 283"
                                    transform="rotate(-90 50 50)"/>
                        </svg>
                        <div class="score-text">
                            <span class="score-number">${percentage}%</span>
                            <span class="score-label">${this.score}/${this.questions.length}</span>
                        </div>
                    </div>
                </div>

                <div class="results-performance">
                    <h3>${performanceLevel}</h3>
                    <p>${performanceMessage}</p>
                </div>

                <div class="results-breakdown">
                    <h4>Question Breakdown</h4>
                    <div class="breakdown-list">
                        ${this.answers.map((answer, index) => `
                            <div class="breakdown-item ${answer.isCorrect ? 'correct' : 'incorrect'}">
                                <span class="breakdown-number">Q${index + 1}</span>
                                <i class="fas ${answer.isCorrect ? 'fa-check' : 'fa-times'}"></i>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="results-actions">
                    <button id="retake-quiz-btn" class="btn btn-primary">
                        <i class="fas fa-redo"></i> Retake Quiz
                    </button>
                    <button id="review-content-btn" class="btn btn-secondary">
                        <i class="fas fa-book"></i> Review Content
                    </button>
                </div>
            </div>
        `;

        quizContainer.innerHTML = html;

        // Attach result button listeners
        document.getElementById('retake-quiz-btn').addEventListener('click', () => {
            this.startQuiz();
        });

        document.getElementById('review-content-btn').addEventListener('click', () => {
            this.quitQuiz();
            // Scroll to content section
            const contentSection = document.querySelector('.content-section');
            if (contentSection) {
                contentSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    /**
     * Quit quiz and return to content
     */
    quitQuiz() {
        const quizContainer = document.getElementById('quiz-container');
        quizContainer.style.display = 'none';
        this.quizStarted = false;
    }

    /**
     * Show quiz container and start
     */
    launch() {
        const quizContainer = document.getElementById('quiz-container');
        if (!quizContainer) {
            // Create quiz container if it doesn't exist
            const container = document.createElement('div');
            container.id = 'quiz-container';
            container.className = 'quiz-overlay';
            document.body.appendChild(container);
        }

        document.getElementById('quiz-container').style.display = 'block';
        this.startQuiz();
    }
}

// Initialize quiz when DOM is loaded (backward compatibility handled below)

// Export an instance and default export for compatibility
export const complexityClassesQuiz = new ComplexityClassesQuiz();
export default complexityClassesQuiz;

// DOM-friendly attachment (backward compatibility)
document.addEventListener('DOMContentLoaded', function() {
    const quizBtn = document.getElementById('complexity-classes-quiz-btn');
    if (quizBtn) {
        quizBtn.addEventListener('click', () => complexityClassesQuiz.launch());
    }
});
