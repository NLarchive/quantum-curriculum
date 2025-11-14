/**
 * Computational Complexity Quiz Component
 * Interactive quiz about Big-O notation and algorithm analysis
 */

export class ComputationalComplexityQuiz {
    constructor() {
        this.questions = [
            {
                id: 1,
                question: "What does Big-O notation represent?",
                options: [
                    "Exact running time of an algorithm",
                    "Upper bound on algorithm growth rate",
                    "Lower bound on algorithm growth rate",
                    "Average case performance"
                ],
                correct: 1,
                explanation: "Big-O notation describes the upper bound - the worst-case growth rate of an algorithm as input size increases."
            },
            {
                id: 2,
                question: "Which of these represents the fastest growing complexity?",
                options: [
                    "O(log n)",
                    "O(n)",
                    "O(n²)",
                    "O(2^n)"
                ],
                correct: 3,
                explanation: "O(2^n) exponential growth is fastest - each additional input element doubles the computation time."
            },
            {
                id: 3,
                question: "What complexity class does binary search belong to?",
                options: [
                    "O(1)",
                    "O(log n)",
                    "O(n)",
                    "O(n²)"
                ],
                correct: 1,
                explanation: "Binary search repeatedly divides the search space in half, giving O(log n) complexity."
            },
            {
                id: 4,
                question: "Which algorithm analysis technique gives the most precise bound?",
                options: [
                    "Big-O",
                    "Big-Ω",
                    "Big-Θ",
                    "Little-o"
                ],
                correct: 2,
                explanation: "Big-Θ provides both upper and lower bounds, giving the tightest (most precise) asymptotic bound."
            },
            {
                id: 5,
                question: "Why is understanding computational complexity important for quantum computing?",
                options: [
                    "Quantum computers don't follow classical complexity rules",
                    "It helps explain where quantum advantage comes from",
                    "Classical complexity doesn't apply to quantum algorithms",
                    "Quantum computers can solve any problem instantly"
                ],
                correct: 1,
                explanation: "Complexity theory shows us which problems quantum computers can solve faster than classical computers, like factoring (Shor's algorithm) and search (Grover's algorithm)."
            },
            {
                id: 6,
                question: "What does O(n²) complexity mean?",
                options: [
                    "Algorithm takes n² operations",
                    "Algorithm scales quadratically with input size",
                    "Algorithm is twice as slow as linear algorithms",
                    "Algorithm uses n² memory"
                ],
                correct: 1,
                explanation: "O(n²) means the algorithm's running time grows quadratically - if input doubles, time quadruples."
            },
            {
                id: 7,
                question: "Which complexity class would you prefer for a sorting algorithm?",
                options: [
                    "O(2^n) - exponential",
                    "O(n²) - quadratic",
                    "O(n log n) - linearithmic",
                    "O(n³) - cubic"
                ],
                correct: 2,
                explanation: "O(n log n) is the best we can achieve for comparison-based sorting, and is much better than quadratic or exponential algorithms."
            },
            {
                id: 8,
                question: "What is the relationship between Big-O and Big-Ω?",
                options: [
                    "They are the same thing",
                    "Big-O is upper bound, Big-Ω is lower bound",
                    "Big-Ω is always larger than Big-O",
                    "They measure different aspects of algorithms"
                ],
                correct: 1,
                explanation: "Big-O gives an upper bound (worst case), while Big-Ω gives a lower bound (best case) on algorithm performance."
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
            performanceLevel = 'Excellent';
            performanceMessage = 'Outstanding! You have a strong grasp of computational complexity.';
            performanceIcon = 'fa-trophy';
        } else if (percentage >= 70) {
            performanceLevel = 'Good';
            performanceMessage = 'Well done! You understand the fundamentals of algorithm analysis.';
            performanceIcon = 'fa-medal';
        } else if (percentage >= 50) {
            performanceLevel = 'Fair';
            performanceMessage = 'Not bad! Review Big-O notation and complexity classes.';
            performanceIcon = 'fa-certificate';
        } else {
            performanceLevel = 'Needs Improvement';
            performanceMessage = 'Keep learning! Focus on understanding how algorithms scale.';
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

// Initialize quiz when DOM is loaded (backward compat handled below)

// Export an instance for convenience and default export
export const computationalComplexityQuiz = new ComputationalComplexityQuiz();
export default computationalComplexityQuiz;

// DOM-friendly attachment (kept for backward compatibility)
document.addEventListener('DOMContentLoaded', function() {
    const quizBtn = document.getElementById('complexity-quiz-btn');
    if (quizBtn) {
        quizBtn.addEventListener('click', () => computationalComplexityQuiz.launch());
    }
});
