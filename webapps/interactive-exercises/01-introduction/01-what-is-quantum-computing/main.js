/**
 * Classical vs Quantum Computing - Main Controller
 * Coordinates all interactive elements
 */

// Initialize managers
const bitManager = new BitStateManager();
const powerCalculator = new ComputationalPowerCalculator();
const appMatcher = new ApplicationMatcher();
const quizManager = new QuizManager();
const animationController = new AnimationController();

/**
 * Initialize page when DOM is loaded
 */
document.addEventListener('DOMContentLoaded', function() {
    initializeBitToggles();
    initializeComputationalPower();
    initializeApplicationMatcher();
    initializeQuizzes();
    addAccessibilityFeatures();
});

/**
 * Initialize bit toggle functionality
 */
function initializeBitToggles() {
    const classicalBit = document.getElementById('classical-bit');
    const quantumBit = document.getElementById('quantum-bit');

    if (classicalBit) {
        classicalBit.addEventListener('click', function() {
            bitManager.toggleClassicalBit(this);
        });
    }

    if (quantumBit) {
        quantumBit.addEventListener('click', function() {
            bitManager.toggleQubit(this);
            // Show explanation
            VisualizationUtils.showFeedback('bit-feedback', bitManager.getExplanation(), 'info');
        });
    }
}

/**
 * Initialize computational power slider and visualization
 */
function initializeComputationalPower() {
    const slider = document.getElementById('bitSlider');
    
    if (slider) {
        slider.addEventListener('input', function() {
            powerCalculator.updatePower(this.value);
        });

        // Initialize with default value
        powerCalculator.updatePower(slider.value);
    }

    // Add "Show Comparison" button functionality
    const compareBtn = document.getElementById('show-comparison');
    if (compareBtn) {
        compareBtn.addEventListener('click', function() {
            const comparison = powerCalculator.getComparison();
            const message = `
                <h4>Power Comparison:</h4>
                <p><strong>Classical:</strong> ${comparison.classical}</p>
                <p><strong>Quantum:</strong> ${comparison.quantum}</p>
                <p><strong>Key Insight:</strong> ${comparison.advantage}</p>
            `;
            VisualizationUtils.showFeedback('power-comparison', message, 'success');
        });
    }
}

/**
 * Initialize application matcher
 */
function initializeApplicationMatcher() {
    // Add click handlers to application buttons
    document.querySelectorAll('.app-button').forEach(button => {
        button.addEventListener('click', function() {
            const appId = this.getAttribute('data-app');
            appMatcher.selectApplication(appId);
            animationController.pulse(this.id, 1);
        });
    });

    // Submit button
    const submitBtn = document.getElementById('submit-matches');
    if (submitBtn) {
        submitBtn.addEventListener('click', function() {
            // Check answers
            const results = appMatcher.checkAllAnswers();
            const feedback = appMatcher.getFeedback();
            
            const type = results.percentage >= 75 ? 'success' : 
                        results.percentage >= 50 ? 'info' : 'error';
            
            VisualizationUtils.showFeedback('match-feedback', feedback, type);
            
            // Animate result
            animationController.countUp('match-score', 0, results.correct, 1000, 0);
        });
    }

    // Reset button
    const resetBtn = document.getElementById('reset-matches');
    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            appMatcher.reset();
            VisualizationUtils.hideFeedback('match-feedback');
            VisualizationUtils.hideFeedback('app-info');
        });
    }
}

/**
 * Initialize quiz questions
 */
function initializeQuizzes() {
    // Quiz 1: Bit vs Qubit understanding
    const quiz1Btn = document.getElementById('quiz1-btn');
    if (quiz1Btn) {
        quiz1Btn.addEventListener('click', function() {
            const isCorrect = quizManager.checkAnswer(
                'quiz1',
                'superposition',
                'superposition',
                'quiz1-feedback',
                {
                    correct: 'You understand the fundamental difference: qubits can be in superposition while classical bits cannot.',
                    incorrect: 'Remember: the key quantum property is superposition - the ability to be in multiple states simultaneously.'
                }
            );

            if (isCorrect) {
                animationController.pulse('quiz1-btn', 2);
            } else {
                animationController.shake('quiz1-btn');
            }
        });
    }

    // Quiz 2: Computational power
    const quiz2Btn = document.getElementById('quiz2-btn');
    if (quiz2Btn) {
        quiz2Btn.addEventListener('click', function() {
            const n = document.getElementById('bitSlider').value;
            const power = Math.pow(2, n);
            
            const message = `With ${n} qubits, quantum computers can process ${powerCalculator.formatNumber(power)} states simultaneously, while classical computers process them one at a time.`;
            
            quizManager.checkAnswer(
                'quiz2',
                power,
                power,
                'quiz2-feedback',
                {
                    correct: message,
                    incorrect: 'Check the calculation again.'
                }
            );

            animationController.pulse('quiz2-btn', 2);
        });
    }

    // Quiz 3: Applications (uses appMatcher)
    const quiz3Btn = document.getElementById('quiz3-btn');
    if (quiz3Btn) {
        quiz3Btn.addEventListener('click', function() {
            const results = appMatcher.checkAllAnswers();
            const feedback = appMatcher.getFeedback();
            
            VisualizationUtils.showFeedback('quiz3-feedback', feedback, 
                results.percentage >= 75 ? 'success' : 'info');
        });
    }

    // Show overall progress
    updateOverallProgress();
}

/**
 * Update overall progress tracker
 */
function updateOverallProgress() {
    const score = quizManager.getScore();
    const progressElement = document.getElementById('overall-progress');
    
    if (progressElement) {
        progressElement.innerHTML = `
            <div class="stat-box">
                <h3>${score.score}/${score.total}</h3>
                <p>Questions Answered</p>
            </div>
            <div class="stat-box">
                <h3>${score.percentage}%</h3>
                <p>Success Rate</p>
            </div>
        `;
    }
}

/**
 * Add accessibility features
 */
function addAccessibilityFeatures() {
    // Add keyboard navigation for bit toggles
    document.querySelectorAll('.bit-box').forEach(box => {
        box.setAttribute('tabindex', '0');
        box.setAttribute('role', 'button');
        box.setAttribute('aria-label', 'Toggle bit state');
        
        box.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });

    // Add ARIA labels to sliders
    const slider = document.getElementById('bitSlider');
    if (slider) {
        slider.setAttribute('aria-label', 'Number of bits/qubits');
        slider.setAttribute('aria-valuemin', '1');
        slider.setAttribute('aria-valuemax', '20');
        slider.addEventListener('input', function() {
            this.setAttribute('aria-valuenow', this.value);
        });
    }

    // Add screen reader announcements for feedback
    const feedbackContainers = document.querySelectorAll('[id$="-feedback"]');
    feedbackContainers.forEach(container => {
        container.setAttribute('role', 'alert');
        container.setAttribute('aria-live', 'polite');
    });
}

/**
 * Export functions for inline event handlers (backward compatibility)
 */
window.toggleBit = function(element) {
    bitManager.toggleClassicalBit(element);
};

window.toggleQubit = function(element) {
    bitManager.toggleQubit(element);
    VisualizationUtils.showFeedback('bit-feedback', bitManager.getExplanation(), 'info');
};

window.updateComputationalPower = function(n) {
    powerCalculator.updatePower(n);
};

window.selectApp = function(appId) {
    appMatcher.selectApplication(appId);
};

window.quizQuestion1 = function() {
    document.getElementById('quiz1-btn').click();
};

window.quizQuestion2 = function() {
    document.getElementById('quiz2-btn').click();
};

window.quizQuestion3 = function() {
    document.getElementById('quiz3-btn').click();
};
