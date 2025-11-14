/**
 * Quiz and Interaction Handler
 * Manages quiz questions, scoring, and user interactions
 */

class QuizManager {
    constructor() {
        this.score = 0;
        this.totalQuestions = 0;
        this.answers = {};
    }

    /**
     * Check answer and provide feedback
     * @param {string} questionId - Unique question identifier
     * @param {*} userAnswer - User's answer
     * @param {*} correctAnswer - Correct answer
     * @param {string} feedbackId - ID of feedback container
     * @param {Object} explanations - Object with correct/incorrect explanations
     */
    checkAnswer(questionId, userAnswer, correctAnswer, feedbackId, explanations = {}) {
        const isCorrect = this.compareAnswers(userAnswer, correctAnswer);
        this.answers[questionId] = {
            userAnswer,
            correctAnswer,
            isCorrect,
            timestamp: new Date()
        };

        if (isCorrect) {
            this.score++;
        }
        this.totalQuestions++;

        const message = isCorrect 
            ? `<strong><i class="fas fa-check-circle"></i> Correct!</strong><br>${explanations.correct || ''}`
            : `<strong><i class="fas fa-times-circle"></i> Not quite.</strong><br>${explanations.incorrect || ''}<br><small>Correct answer: ${correctAnswer}</small>`;

        const type = isCorrect ? 'success' : 'error';
        
        if (typeof VisualizationUtils !== 'undefined') {
            VisualizationUtils.showFeedback(feedbackId, message, type);
        }

        return isCorrect;
    }

    /**
     * Compare user answer with correct answer
     * @param {*} userAnswer 
     * @param {*} correctAnswer 
     * @returns {boolean}
     */
    compareAnswers(userAnswer, correctAnswer) {
        if (Array.isArray(correctAnswer)) {
            return correctAnswer.includes(userAnswer);
        }
        
        if (typeof correctAnswer === 'number' && typeof userAnswer === 'number') {
            return Math.abs(userAnswer - correctAnswer) < 0.01;
        }

        return String(userAnswer).toLowerCase() === String(correctAnswer).toLowerCase();
    }

    /**
     * Get current score
     * @returns {Object} Score object
     */
    getScore() {
        const percentage = this.totalQuestions > 0 
            ? (this.score / this.totalQuestions * 100).toFixed(1)
            : 0;
            
        return {
            score: this.score,
            total: this.totalQuestions,
            percentage: parseFloat(percentage)
        };
    }

    /**
     * Reset quiz
     */
    reset() {
        this.score = 0;
        this.totalQuestions = 0;
        this.answers = {};
    }

    /**
     * Get summary of all answers
     * @returns {Object}
     */
    getSummary() {
        return {
            ...this.getScore(),
            answers: this.answers
        };
    }
}

/**
 * Interactive Element Handler
 * Manages interactive UI elements
 */
class InteractionHandler {
    /**
     * Toggle element visibility
     * @param {string} elementId 
     */
    static toggle(elementId) {
        const element = document.getElementById(elementId);
        if (element) {
            element.classList.toggle('hidden');
        }
    }

    /**
     * Toggle between two states
     * @param {HTMLElement} element 
     * @param {string} state1 
     * @param {string} state2 
     * @returns {string} New state
     */
    static toggleState(element, state1, state2) {
        const currentText = element.textContent.trim();
        const newText = currentText === state1 ? state2 : state1;
        element.textContent = newText;
        return newText;
    }

    /**
     * Add click handler with debounce
     * @param {string} elementId 
     * @param {Function} callback 
     * @param {number} delay - Debounce delay in ms
     */
    static addClickHandler(elementId, callback, delay = 300) {
        const element = document.getElementById(elementId);
        if (!element) return;

        let timeout;
        element.addEventListener('click', (event) => {
            clearTimeout(timeout);
            timeout = setTimeout(() => callback(event), delay);
        });
    }

    /**
     * Add input handler with debounce
     * @param {string} elementId 
     * @param {Function} callback 
     * @param {number} delay 
     */
    static addInputHandler(elementId, callback, delay = 300) {
        const element = document.getElementById(elementId);
        if (!element) return;

        let timeout;
        element.addEventListener('input', (event) => {
            clearTimeout(timeout);
            timeout = setTimeout(() => callback(event), delay);
        });
    }

    /**
     * Disable button temporarily
     * @param {string} buttonId 
     * @param {number} duration - Duration in ms
     */
    static disableTemporarily(buttonId, duration = 1000) {
        const button = document.getElementById(buttonId);
        if (!button) return;

        button.disabled = true;
        setTimeout(() => {
            button.disabled = false;
        }, duration);
    }

    /**
     * Update element text with animation
     * @param {string} elementId 
     * @param {string} newText 
     */
    static updateText(elementId, newText) {
        const element = document.getElementById(elementId);
        if (!element) return;

        element.style.opacity = '0';
        setTimeout(() => {
            element.textContent = newText;
            element.style.opacity = '1';
        }, 150);
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { QuizManager, InteractionHandler };
}
