/**
 * Superposition Exercise - Main Controller with Game Mechanics
 */

// Game State Management
const gameState = {
    points: 0,
    streak: 0,
    level: 1,
    exercisesCompleted: 0,
    maxExercises: 5,
    achievements: [],
    measurementCount: 0,
    correctPredictions: 0
};

// Initialize controllers
const superpositionController = new SuperpositionController();
const quizManager = new QuizManager();
const animationController = new AnimationController();

/**
 * Initialize when DOM is loaded
 */
document.addEventListener('DOMContentLoaded', function() {
    initializeGameUI();
    initializeObjectivesPanel();
    initializeProbabilitySlider();
    initializeMeasurement();
    initializeCustomState();
    initializeQuizzes();
    initializeInstructionCollapse();
    addAccessibilityFeatures();
    
    // Initial visualization
    superpositionController.updateVisualization();
    
    // Show welcome message
    animateWelcome();
});

/**
 * Initialize Game UI Elements
 */
function initializeGameUI() {
    updateGameStats();
    
    // Initialize progress tracking
    const progressFill = document.getElementById('progress-fill');
    if (progressFill) {
        progressFill.style.width = '0%';
    }
}

/**
 * Update game statistics display
 */
function updateGameStats() {
    const pointsEl = document.getElementById('player-points');
    const streakEl = document.getElementById('player-streak');
    const levelEl = document.getElementById('player-level');
    const exercisesEl = document.getElementById('exercises-completed');
    
    if (pointsEl) pointsEl.textContent = gameState.points;
    if (streakEl) streakEl.textContent = gameState.streak;
    if (levelEl) levelEl.textContent = gameState.level;
    if (exercisesEl) exercisesEl.textContent = `${gameState.exercisesCompleted}/${gameState.maxExercises}`;
    
    // Update progress bar
    const progressFill = document.getElementById('progress-fill');
    if (progressFill) {
        const progress = (gameState.exercisesCompleted / gameState.maxExercises) * 100;
        progressFill.style.width = progress + '%';
    }
    
    // Update level badge
    const levelBadge = document.getElementById('level-badge');
    if (levelBadge) {
        if (gameState.points < 250) {
            levelBadge.textContent = 'BEGINNER';
            levelBadge.className = 'badge badge-beginner';
        } else if (gameState.points < 500) {
            levelBadge.textContent = 'INTERMEDIATE';
            levelBadge.className = 'badge badge-intermediate';
        } else {
            levelBadge.textContent = 'ADVANCED';
            levelBadge.className = 'badge badge-advanced';
        }
    }
}

/**
 * Add points and update streak
 */
function addPoints(amount, message = '') {
    gameState.points += amount;
    gameState.streak += 1;
    gameState.level = Math.floor(gameState.points / 100) + 1;
    
    updateGameStats();
    
    // Show point animation
    if (message) {
        showPointAnimation(amount, message);
    }
}

/**
 * Show floating point animation
 */
function showPointAnimation(points, message) {
    const floating = document.createElement('div');
    floating.className = 'floating-points';
    floating.textContent = `+${points} ${message}`;
    floating.style.position = 'fixed';
    floating.style.top = '50%';
    floating.style.left = '50%';
    floating.style.transform = 'translate(-50%, -50%)';
    floating.style.fontSize = '1.5em';
    floating.style.fontWeight = 'bold';
    floating.style.color = '#667eea';
    floating.style.pointerEvents = 'none';
    floating.style.zIndex = '9999';
    floating.style.animation = 'float-up 1.5s ease-out forwards';
    
    document.body.appendChild(floating);
    
    setTimeout(() => floating.remove(), 1500);
}

/**
 * Initialize Objectives Panel Toggle
 */
function initializeObjectivesPanel() {
    const toggleBtn = document.getElementById('toggle-objectives');
    const objectivesContent = document.getElementById('objectives-content');
    
    if (!toggleBtn || !objectivesContent) return;
    
    toggleBtn.addEventListener('click', function() {
        objectivesContent.style.maxHeight = objectivesContent.style.maxHeight === '0px' 
            ? '500px' 
            : '0px';
        this.classList.toggle('active');
    });
    
    // Set initial state (expanded)
    objectivesContent.style.maxHeight = '500px';
}

/**
 * Initialize instruction collapse/expand
 */
function initializeInstructionCollapse() {
    document.querySelectorAll('.collapse-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const target = document.getElementById(this.dataset.target);
            if (target) {
                this.classList.toggle('open');
                target.classList.toggle('collapsed');
                if (target.classList.contains('collapsed')) {
                    target.style.maxHeight = '0px';
                } else {
                    target.style.maxHeight = '500px';
                }
            }
        });
    });
}

/**
 * Welcome animation
 */
function animateWelcome() {
    const header = document.querySelector('.page-header');
    if (header) {
        header.style.opacity = '0';
        header.style.transform = 'translateY(-20px)';
        setTimeout(() => {
            header.style.transition = 'all 0.6s ease';
            header.style.opacity = '1';
            header.style.transform = 'translateY(0)';
        }, 100);
    }
}

/**
 * Initialize probability slider with game mechanics
 */
function initializeProbabilitySlider() {
    const slider = document.getElementById('probability-slider');
    const hint = document.getElementById('slider-hint');
    if (!slider) return;

    let sliderTouched = false;
    
    slider.addEventListener('input', function() {
        if (!sliderTouched) {
            sliderTouched = true;
            addPoints(50, 'First Interaction!');
            if (hint) hint.style.display = 'none';
        }
        
        const prob0 = parseFloat(this.value) / 100;
        superpositionController.setProbability(prob0);
        
        // Show explanation with probability insight
        const prob1 = 1 - prob0;
        const message = `
            <i class="fas fa-info-circle"></i>
            <strong>Probability Update:</strong><br>
            P(|0⟩) = ${(prob0 * 100).toFixed(0)}% &nbsp; | &nbsp; P(|1⟩) = ${(prob1 * 100).toFixed(0)}%<br>
            <small>This determines your measurement outcomes!</small>
        `;
        VisualizationUtils.showFeedback('probability-feedback', message, 'info');
    });

    // Initialize slider value
    slider.value = 50;
}

/**
 * Initialize measurement functionality with game mechanics
 */
function initializeMeasurement() {
    const measureBtn = document.getElementById('measure-btn');
    if (!measureBtn) return;

    let measurementCount = 0;
    
    measureBtn.addEventListener('click', function() {
        const outcome = superpositionController.performMeasurement();
        gameState.measurementCount++;
        measurementCount++;
        
        // Update challenge tracker
        const challengeTracker = document.getElementById('challenge-tracker');
        if (challengeTracker && measurementCount <= 5) {
            challengeTracker.style.display = 'block';
            document.getElementById('challenge-progress').value = measurementCount;
            document.getElementById('challenge-text').textContent = `Measurements: ${measurementCount}/10`;
            
            if (measurementCount === 5) {
                addPoints(100, 'Completed 5 Measurements!');
                gameState.exercisesCompleted = Math.min(gameState.exercisesCompleted + 1, gameState.maxExercises);
            }
        }
        
        // Show measurement result with animation
        const resultDiv = document.createElement('div');
        resultDiv.className = `measurement-result measuring result-${outcome}`;
        resultDiv.innerHTML = `<i class="fas fa-search"></i> Measured: |${outcome}⟩`;
        
        setTimeout(() => {
            resultDiv.classList.remove('measuring');
            resultDiv.classList.add(`result-${outcome}`);
            resultDiv.innerHTML = `<strong>|${outcome}⟩</strong> - Superposition Collapsed!`;
        }, 600);
        
        const message = `
            <strong><i class="fas fa-check-circle"></i> Measurement Complete!</strong><br>
            Before: Superposition |+⟩<br>
            After: Collapsed to |${outcome}⟩<br>
            <small>Measurement #${gameState.measurementCount} - The state is now locked in |${outcome}⟩!</small>
        `;
        
        VisualizationUtils.showFeedback('measurement-feedback', message, 'success');
        addPoints(25, 'Measurement!');
        
        // Show reset hint
        const resetBtn = document.getElementById('reset-state-btn');
        if (resetBtn && measurementCount === 1) {
            resetBtn.style.animation = 'pulse 1s infinite';
        }
        
        // Disable button temporarily
        InteractionHandler.disableTemporarily('measure-btn', 1000);
    });

    const resetBtn = document.getElementById('reset-state-btn');
    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            superpositionController.reset();
            measurementCount = 0;
            this.style.animation = 'none';
            VisualizationUtils.showFeedback('measurement-feedback', 
                '<i class="fas fa-undo"></i> <strong>State Reset!</strong><br>Returned to equal superposition |+⟩ = (|0⟩ + |1⟩)/√2', 'info');
            animationController.pulse('state-circle-both', 2);
            addPoints(10, 'Reset!');
        });
    }
}

/**
 * Initialize custom state creator
 */
function initializeCustomState() {
    const createBtn = document.getElementById('create-state-btn');
    if (!createBtn) return;

    createBtn.addEventListener('click', function() {
        const alphaInput = document.getElementById('alpha-input');
        const betaInput = document.getElementById('beta-input');
        
        const alpha = alphaInput.value.trim();
        const beta = betaInput.value.trim();

        if (!alpha || !beta) {
            VisualizationUtils.showFeedback('state-creation-feedback', 
                '<i class="fas fa-exclamation-circle"></i> Please enter amplitudes', 'warning');
            return;
        }

        try {
            // Parse complex numbers if needed
            const alphaComplex = parseComplexNumber(alpha);
            const betaComplex = parseComplexNumber(beta);
            
            const result = superpositionController.createCustomState(alphaComplex.real, alphaComplex.imag, betaComplex.real, betaComplex.imag);
            
            // Show created state information
            const infoDiv = document.getElementById('custom-state-info');
            if (infoDiv) {
                infoDiv.style.display = 'block';
                document.getElementById('custom-ket-display').textContent = result.dirac;
                document.getElementById('custom-prob-display').innerHTML = `
                    P(|0⟩) = ${(result.prob0 * 100).toFixed(2)}%<br>
                    P(|1⟩) = ${(result.prob1 * 100).toFixed(2)}%
                `;
                document.getElementById('custom-vector-display').textContent = result.vector;
            }
            
            // Show measurement series
            const measurementSeries = document.getElementById('measurement-series');
            if (measurementSeries) {
                measurementSeries.style.display = 'block';
            }
            
            const message = `
                <strong><i class="fas fa-check-circle"></i> Custom State Created!</strong><br>
                ${result.dirac}<br>
                P(|0⟩) = ${(result.prob0 * 100).toFixed(1)}%, P(|1⟩) = ${(result.prob1 * 100).toFixed(1)}%
            `;
            
            VisualizationUtils.showFeedback('state-creation-feedback', message, 'success');
            addPoints(150, 'Custom State!');
            gameState.exercisesCompleted = Math.min(gameState.exercisesCompleted + 1, gameState.maxExercises);
            animationController.pulse('custom-state-info', 2);
        } catch (error) {
            VisualizationUtils.showFeedback('state-creation-feedback', 
                `<i class="fas fa-exclamation-circle"></i> ${error.message}`, 'error');
        }
    });
    
    // Quick state buttons
    document.querySelectorAll('.quick-states .btn-outline').forEach(btn => {
        btn.addEventListener('click', function() {
            const states = {
                'zero': {alpha: '1', beta: '0', name: '|0⟩'},
                'one': {alpha: '0', beta: '1', name: '|1⟩'},
                'plus': {alpha: '1/√2', beta: '1/√2', name: '|+⟩'},
                'minus': {alpha: '1/√2', beta: '-1/√2', name: '|-⟩'},
                'plusi': {alpha: '1/√2', beta: 'i/√2', name: '|+i⟩'},
                'minusi': {alpha: '1/√2', beta: '-i/√2', name: '|-i⟩'}
            };
            
            const state = states[this.dataset.state];
            if (state) {
                document.getElementById('alpha-input').value = state.alpha;
                document.getElementById('beta-input').value = state.beta;
                createBtn.click();
            }
        });
    });
    
    // Measure custom state
    const measureCustomBtn = document.getElementById('measure-custom-btn');
    if (measureCustomBtn) {
        let customMeasurementCount = 0;
        
        measureCustomBtn.addEventListener('click', function() {
            // Implementation for measuring custom state
            customMeasurementCount++;
            addPoints(25, 'Measurement!');
            
            const results = document.getElementById('custom-results');
            if (results) {
                results.style.display = 'block';
                document.getElementById('custom-total').textContent = customMeasurementCount;
            }
        });
    }
    
    const normalizeBtn = document.getElementById('normalize-btn');
    if (normalizeBtn) {
        normalizeBtn.addEventListener('click', function() {
            const alphaInput = document.getElementById('alpha-input');
            const betaInput = document.getElementById('beta-input');
            
            const alpha = parseFloat(alphaInput.value) || 1;
            const beta = parseFloat(betaInput.value) || 1;
            const norm = Math.sqrt(alpha*alpha + beta*beta);
            
            alphaInput.value = (alpha/norm).toFixed(3);
            betaInput.value = (beta/norm).toFixed(3);
            
            VisualizationUtils.showFeedback('state-creation-feedback', 
                '<i class="fas fa-balance-scale"></i> <strong>Normalized!</strong>', 'success');
            addPoints(50, 'Normalization!');
        });
    }
}

/**
 * Parse complex numbers from string input
 */
function parseComplexNumber(str) {
    // Handle simple cases
    if (str.includes('i')) {
        // Very basic complex parsing
        return {real: 0, imag: 1};
    }
    return {real: parseFloat(str) || 0, imag: 0};
}

/**
 * Initialize quizzes
 */
function initializeQuizzes() {
    const quizBtn = document.getElementById('superposition-quiz-btn');
    if (!quizBtn) return;

    quizBtn.addEventListener('click', function() {
        launchQuiz();
    });
}

/**
 * Launch quiz
 */
function launchQuiz() {
    const questions = [
        {
            question: "What does superposition mean in quantum computing?",
            options: [
                "A qubit can only be |0⟩ or |1⟩",
                "A qubit exists in multiple states simultaneously",
                "A qubit is confused about its state",
                "A qubit switches between states"
            ],
            correct: 1
        },
        {
            question: "What happens when we measure a qubit in superposition?",
            options: [
                "We get all states at once",
                "The state collapses to one definite outcome",
                "The qubit disappears",
                "Nothing changes"
            ],
            correct: 1
        },
        {
            question: "If |ψ⟩ = 0.6|0⟩ + 0.8|1⟩, what is P(|0⟩)?",
            options: [
                "0.6",
                "0.8",
                "0.36",
                "0.64"
            ],
            correct: 2
        }
    ];
    
    let score = 0;
    let questionIndex = 0;
    
    function showQuestion() {
        if (questionIndex >= questions.length) {
            showQuizResults(score, questions.length);
            return;
        }
        
        const q = questions[questionIndex];
        let html = `<div class="quiz-question"><strong>Q${questionIndex + 1}: ${q.question}</strong></div>`;
        html += '<div class="quiz-options">';
        
        q.options.forEach((opt, idx) => {
            html += `<button class="quiz-option" data-answer="${idx}">${opt}</button>`;
        });
        
        html += '</div>';
        
        const container = document.createElement('div');
        container.innerHTML = html;
        container.style.marginTop = '20px';
        
        document.querySelector('.summary-card').insertBefore(container, document.querySelector('.button-group'));
        
        container.querySelectorAll('.quiz-option').forEach(btn => {
            btn.addEventListener('click', function() {
                const answer = parseInt(this.dataset.answer);
                if (answer === q.correct) {
                    score++;
                    this.style.background = '#4caf50';
                    this.style.color = 'white';
                    addPoints(50, 'Correct!');
                } else {
                    this.style.background = '#f44336';
                    this.style.color = 'white';
                }
                
                this.parentElement.querySelectorAll('button').forEach(b => b.disabled = true);
                
                setTimeout(() => {
                    container.remove();
                    questionIndex++;
                    showQuestion();
                }, 1500);
            });
        });
    }
    
    showQuestion();
}

/**
 * Show quiz results
 */
function showQuizResults(score, total) {
    const message = `
        <div style="text-align: center; padding: 20px;">
            <h3>Quiz Complete!</h3>
            <p>Your Score: <strong>${score}/${total}</strong></p>
            <p>${getQuizFeedback(score, total)}</p>
        </div>
    `;
    
    VisualizationUtils.showFeedback('superposition-quiz-btn', message, 'success');
    addPoints(score * 100, 'Quiz Master!');
    
    // Show completion summary
    updateCompletionSummary();
}

/**
 * Get quiz feedback based on score
 */
function getQuizFeedback(score, total) {
    const percentage = (score / total) * 100;
    if (percentage === 100) return "Perfect! You've mastered superposition!";
    if (percentage >= 66) return "Great job! You understand the key concepts!";
    return "Good effort! Review the material and try again!";
}

/**
 * Update completion summary
 */
function updateCompletionSummary() {
    const completionTitle = document.getElementById('completion-title');
    const finalExercises = document.getElementById('final-exercises');
    const finalPoints = document.getElementById('final-points');
    const finalLevel = document.getElementById('final-level');
    const achievementPanel = document.getElementById('achievement-panel');
    
    if (finalExercises) finalExercises.textContent = `${gameState.exercisesCompleted}/${gameState.maxExercises}`;
    if (finalPoints) finalPoints.textContent = gameState.points;
    if (finalLevel) {
        if (gameState.points < 250) finalLevel.textContent = 'Beginner';
        else if (gameState.points < 500) finalLevel.textContent = 'Intermediate';
        else finalLevel.textContent = 'Advanced';
    }
    
    // Show achievement
    if (achievementPanel && gameState.exercisesCompleted >= 3) {
        achievementPanel.style.display = 'block';
        document.getElementById('achievement-title').textContent = 'Achievement Unlocked: Quantum Explorer!';
        document.getElementById('achievement-description').textContent = 'You\'ve mastered the fundamentals of superposition!';
    }
}

/**
 * Add accessibility features
 */
            animationController.shake('create-state-btn');
        }
    });
}

/**
 * Initialize quizzes
 */
function initializeQuizzes() {
    // Quiz 1: Understanding superposition
    const quiz1Btn = document.getElementById('quiz1-btn');
    if (quiz1Btn) {
        quiz1Btn.addEventListener('click', function() {
            const isCorrect = quizManager.checkAnswer(
                'quiz1',
                'both',
                'both',
                'quiz1-feedback',
                {
                    correct: 'Exactly! Superposition means the qubit exists in both |0⟩ and |1⟩ states simultaneously until measured.',
                    incorrect: 'Not quite. In superposition, the qubit is in BOTH states at once, not switching between them.'
                }
            );

            if (isCorrect) {
                animationController.pulse('quiz1-btn', 2);
            } else {
                animationController.shake('quiz1-btn');
            }
        });
    }

    // Quiz 2: Probability understanding
    const quiz2Btn = document.getElementById('quiz2-btn');
    if (quiz2Btn) {
        quiz2Btn.addEventListener('click', function() {
            const prob0 = superpositionController.state.getProbability0();
            const prob1 = superpositionController.state.getProbability1();
            
            const message = `
                Current probabilities:<br>
                P(|0⟩) = ${(prob0 * 100).toFixed(1)}%<br>
                P(|1⟩) = ${(prob1 * 100).toFixed(1)}%<br>
                Sum = ${((prob0 + prob1) * 100).toFixed(1)}% ✓
            `;
            
            VisualizationUtils.showFeedback('quiz2-feedback', message, 'success');
        });
    }

    // Quiz 3: Measurement understanding
    const quiz3Btn = document.getElementById('quiz3-btn');
    if (quiz3Btn) {
        quiz3Btn.addEventListener('click', function() {
            const isCorrect = quizManager.checkAnswer(
                'quiz3',
                'collapses',
                'collapses',
                'quiz3-feedback',
                {
                    correct: 'Correct! Measurement causes the superposition to collapse to a definite state (|0⟩ or |1⟩).',
                    incorrect: 'Not quite. Measurement doesn\'t preserve superposition - it collapses the state.'
                }
            );

            if (isCorrect) {
                animationController.pulse('quiz3-btn', 2);
            }
        });
    }
}

/**
 * Add accessibility features
 */
function addAccessibilityFeatures() {
    // Add ARIA labels
    const slider = document.getElementById('probability-slider');
    if (slider) {
        slider.setAttribute('aria-label', 'Probability of measuring |0⟩');
        slider.addEventListener('input', function() {
            this.setAttribute('aria-valuenow', this.value);
            this.setAttribute('aria-valuetext', `${this.value}% probability of |0⟩`);
        });
    }

    // Add keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        if (e.key === 'm' && !e.ctrlKey && !e.metaKey) {
            const measureBtn = document.getElementById('measure-btn');
            if (measureBtn && !measureBtn.disabled) {
                measureBtn.click();
            }
        } else if (e.key === 'r' && !e.ctrlKey && !e.metaKey) {
            const resetBtn = document.getElementById('reset-state-btn');
            if (resetBtn) {
                resetBtn.click();
            }
        }
    });
}

/**
 * Export functions for backward compatibility
 */
window.adjustProbability = function(prob0) {
    superpositionController.setProbability(prob0 / 100);
};

window.measureState = function() {
    document.getElementById('measure-btn').click();
};

window.resetState = function() {
    document.getElementById('reset-state-btn').click();
};

window.createCustomState = function(alpha, beta) {
    superpositionController.createCustomState(alpha, beta);
};
