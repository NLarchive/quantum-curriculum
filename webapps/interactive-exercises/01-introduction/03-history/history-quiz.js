/**
 * History Quiz Component
 * Interactive quiz about quantum computing history milestones
 */

class HistoryQuiz {
    constructor() {
        this.questions = [
            {
                id: 1,
                question: "Who first proposed the concept of quantum superposition?",
                options: [
                    "Max Planck",
                    "Erwin Schrödinger",
                    "Richard Feynman",
                    "David Deutsch"
                ],
                correct: 1,
                explanation: "Erwin Schrödinger developed the wave mechanics formulation of quantum mechanics, which describes superposition states."
            },
            {
                id: 2,
                question: "In what year did Richard Feynman propose quantum computers?",
                options: [
                    "1965",
                    "1982",
                    "1994",
                    "2000"
                ],
                correct: 1,
                explanation: "Richard Feynman proposed quantum computers in 1982 at MIT, suggesting that quantum systems could efficiently simulate other quantum systems."
            },
            {
                id: 3,
                question: "Who developed Shor's algorithm for factoring large numbers?",
                options: [
                    "Peter Shor",
                    "Lov Grover",
                    "David Deutsch",
                    "Charles Bennett"
                ],
                correct: 0,
                explanation: "Peter Shor developed his famous algorithm in 1994, demonstrating quantum advantage for factoring and discrete logarithm problems."
            },
            {
                id: 4,
                question: "What was the first physical realization of a quantum gate?",
                options: [
                    "Ion trap qubit",
                    "Superconducting qubit",
                    "NMR quantum computer",
                    "Photonic qubit"
                ],
                correct: 2,
                explanation: "Nuclear Magnetic Resonance (NMR) systems were the first to physically implement quantum gates in the 1990s."
            },
            {
                id: 5,
                question: "Which company achieved 'quantum supremacy' in 2019?",
                options: [
                    "IBM",
                    "Google",
                    "Microsoft",
                    "Amazon"
                ],
                correct: 1,
                explanation: "Google announced quantum supremacy with their Sycamore processor in 2019, performing a specific task faster than classical supercomputers."
            },
            {
                id: 6,
                question: "What breakthrough did Charles Bennett and Gilles Brassard make in 1984?",
                options: [
                    "Quantum teleportation",
                    "Quantum key distribution (BB84)",
                    "Quantum error correction",
                    "Quantum annealing"
                ],
                correct: 1,
                explanation: "Bennett and Brassard developed BB84, the first quantum key distribution protocol for secure communication."
            },
            {
                id: 7,
                question: "Who proved that quantum error correction is possible?",
                options: [
                    "John Preskill",
                    "Peter Shor",
                    "Andrew Steane",
                    "Both Shor and Steane"
                ],
                correct: 3,
                explanation: "Both Peter Shor and Andrew Steane independently developed quantum error correction codes in 1995-1996, proving that fault-tolerant quantum computing is theoretically possible."
            },
            {
                id: 8,
                question: "What is the NISQ era?",
                options: [
                    "Near-term Intermediate-Scale Quantum",
                    "Noisy Intermediate-Scale Quantum",
                    "New Integrated Superconducting Quantum",
                    "Non-Interferometric Sequential Quantum"
                ],
                correct: 1,
                explanation: "NISQ (Noisy Intermediate-Scale Quantum) describes the current era of 50-1000 qubit devices without full error correction."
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
            performanceMessage = 'Outstanding! You have a deep understanding of quantum computing history.';
            performanceIcon = 'fa-trophy';
        } else if (percentage >= 70) {
            performanceLevel = 'Good';
            performanceMessage = 'Well done! You have a solid grasp of quantum computing milestones.';
            performanceIcon = 'fa-medal';
        } else if (percentage >= 50) {
            performanceLevel = 'Fair';
            performanceMessage = 'Not bad! Review the timeline to strengthen your understanding.';
            performanceIcon = 'fa-certificate';
        } else {
            performanceLevel = 'Needs Improvement';
            performanceMessage = 'Keep learning! Explore the history section to learn more.';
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
                            <circle cx="50" cy="50" r="45" fill="none" stroke="var(--primary-color)" 
                                    stroke-width="10" stroke-dasharray="${percentage * 2.83}, 283"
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
                    <button id="review-timeline-btn" class="btn btn-secondary">
                        <i class="fas fa-history"></i> Review Timeline
                    </button>
                </div>
            </div>
        `;

        quizContainer.innerHTML = html;

        // Attach result button listeners
        document.getElementById('retake-quiz-btn').addEventListener('click', () => {
            this.startQuiz();
        });

        document.getElementById('review-timeline-btn').addEventListener('click', () => {
            this.quitQuiz();
            document.querySelector('.timeline').scrollIntoView({ behavior: 'smooth' });
        });
    }

    /**
     * Quit quiz and return to timeline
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

// Initialize quiz when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const historyQuiz = new HistoryQuiz();
    
    // Attach to quiz button
    const quizBtn = document.getElementById('history-quiz-btn');
    if (quizBtn) {
        quizBtn.onclick = function() {
            historyQuiz.launch();
        };
    }
});
