/**
 * Quantum Entanglement - Main Controller
 * Coordinates all interactive elements
 */

// Initialize controllers
const entanglementController = new EntanglementController();
const animationController = new AnimationController();

/**
 * Initialize when DOM is loaded
 */
document.addEventListener('DOMContentLoaded', function() {
    initializeBellStateSelector();
    initializeEntanglementButtons();
    initializeMeasurementButtons();
    initializeBellTest();
    addAccessibilityFeatures();
});

/**
 * Initialize Bell state selector
 */
function initializeBellStateSelector() {
    const selector = document.getElementById('bell-state-select');
    if (!selector) return;

    selector.addEventListener('change', function() {
        if (entanglementController.isEntangled) {
            entanglementController.createEntangledPair(this.value);
            VisualizationUtils.showFeedback(
                'entanglement-feedback',
                'Bell state changed. Create new entangled pair to apply.',
                'info'
            );
        }
    });

    // Create initial entangled pair
    entanglementController.createEntangledPair(selector.value);
    entanglementController.updateVisualization();
}

/**
 * Initialize entanglement buttons
 */
function initializeEntanglementButtons() {
    const createBtn = document.getElementById('create-entanglement-btn');
    const separateBtn = document.getElementById('separate-qubits-btn');

    if (createBtn) {
        createBtn.addEventListener('click', function() {
            const bellState = document.getElementById('bell-state-select').value;
            entanglementController.createEntangledPair(bellState);
            entanglementController.updateVisualization();

            const info = entanglementController.getBellStateInfo();
            VisualizationUtils.showFeedback(
                'entanglement-feedback',
                `<strong>✓ Entangled Pair Created!</strong><br>State: ${info.name}<br>${info.formula}`,
                'success'
            );

            if (typeof AnimationController !== 'undefined') {
                const animator = new AnimationController();
                animator.pulse('qubit-a-state', 2, 500);
                animator.pulse('qubit-b-state', 2, 500);
            }
        });
    }

    if (separateBtn) {
        separateBtn.addEventListener('click', function() {
            entanglementController.separateQubits();
            entanglementController.updateVisualization();

            VisualizationUtils.showFeedback(
                'entanglement-feedback',
                '<strong>✓ Qubits Separated</strong><br>Entanglement broken. Qubits are now independent.',
                'info'
            );
        });
    }
}

/**
 * Initialize measurement buttons
 */
function initializeMeasurementButtons() {
    const measureABtn = document.getElementById('measure-qubit-a-btn');
    const measureBBtn = document.getElementById('measure-qubit-b-btn');
    const resetBtn = document.getElementById('reset-measurement-btn');

    if (measureABtn) {
        measureABtn.addEventListener('click', function() {
            if (!entanglementController.isEntangled) {
                VisualizationUtils.showFeedback(
                    'measurement-feedback',
                    'Please create an entangled pair first!',
                    'error'
                );
                return;
            }

            const outcome = entanglementController.measureQubitA();
            const outcomeElement = document.getElementById('outcome-a');
            if (outcomeElement) {
                outcomeElement.textContent = outcome;
                outcomeElement.className = 'outcome result-' + outcome;
            }

            // Update B outcome if B was already measured
            if (entanglementController.lastMeasurementB !== null) {
                const outcomeB = document.getElementById('outcome-b');
                if (outcomeB) {
                    outcomeB.textContent = entanglementController.lastMeasurementB;
                    outcomeB.className = 'outcome result-' + entanglementController.lastMeasurementB;
                }
            }

            updateMeasurementStats();

            VisualizationUtils.showFeedback(
                'measurement-feedback',
                `<strong>✓ Qubit A Measured: |${outcome}⟩</strong><br>
                 ${entanglementController.isEntangled ? 'Qubit B is now in state |' + entanglementController.lastMeasurementB + '⟩' : ''}`,
                'success'
            );

            if (typeof AnimationController !== 'undefined') {
                const animator = new AnimationController();
                animator.pulse('outcome-a', 1, 400);
            }
        });
    }

    if (measureBBtn) {
        measureBBtn.addEventListener('click', function() {
            if (!entanglementController.isEntangled) {
                VisualizationUtils.showFeedback(
                    'measurement-feedback',
                    'Please create an entangled pair first!',
                    'error'
                );
                return;
            }

            const outcome = entanglementController.measureQubitB();
            const outcomeElement = document.getElementById('outcome-b');
            if (outcomeElement) {
                outcomeElement.textContent = outcome;
                outcomeElement.className = 'outcome result-' + outcome;
            }

            // Update A outcome if A was already measured
            if (entanglementController.lastMeasurementA !== null) {
                const outcomeA = document.getElementById('outcome-a');
                if (outcomeA) {
                    outcomeA.textContent = entanglementController.lastMeasurementA;
                    outcomeA.className = 'outcome result-' + entanglementController.lastMeasurementA;
                }
            }

            updateMeasurementStats();

            VisualizationUtils.showFeedback(
                'measurement-feedback',
                `<strong>✓ Qubit B Measured: |${outcome}⟩</strong><br>
                 ${entanglementController.isEntangled ? 'This confirms Qubit A is |' + entanglementController.lastMeasurementA + '⟩' : ''}`,
                'success'
            );

            if (typeof AnimationController !== 'undefined') {
                const animator = new AnimationController();
                animator.pulse('outcome-b', 1, 400);
            }
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            const bellState = document.getElementById('bell-state-select').value;
            entanglementController.createEntangledPair(bellState);

            document.getElementById('outcome-a').textContent = '-';
            document.getElementById('outcome-a').className = 'outcome';
            document.getElementById('outcome-b').textContent = '-';
            document.getElementById('outcome-b').className = 'outcome';

            updateMeasurementStats();
            VisualizationUtils.showFeedback(
                'measurement-feedback',
                'Measurements reset. New entangled pair created.',
                'info'
            );
        });
    }
}

/**
 * Update measurement statistics display
 */
function updateMeasurementStats() {
    const countElement = document.getElementById('measurements-count');
    const percentElement = document.getElementById('correlation-percent');

    if (countElement) {
        countElement.textContent = entanglementController.measurementCount;
    }
    if (percentElement) {
        percentElement.textContent = entanglementController.getCorrelationPercentage();
    }
}

/**
 * Initialize Bell test experiment
 */
function initializeBellTest() {
    const runBtn = document.getElementById('run-bell-test-btn');
    if (!runBtn) return;

    runBtn.addEventListener('click', function() {
        if (!entanglementController.isEntangled) {
            VisualizationUtils.showFeedback(
                'experiment-feedback',
                'Please create an entangled pair first!',
                'error'
            );
            return;
        }

        const shotsInput = document.getElementById('shots-input');
        const shots = parseInt(shotsInput.value);

        if (shots < 10 || shots > 10000) {
            VisualizationUtils.showFeedback(
                'experiment-feedback',
                'Please enter a number between 10 and 10,000.',
                'error'
            );
            return;
        }

        // Disable button during experiment
        runBtn.disabled = true;
        runBtn.textContent = 'Running...';

        // Simulate progress
        const progressElement = document.getElementById('experiment-progress');
        const progressText = document.getElementById('progress-text');
        let progress = 0;

        const progressInterval = setInterval(() => {
            if (progress < 90) {
                progress += Math.random() * 30;
                if (progressElement) {
                    progressElement.style.width = Math.min(progress, 90) + '%';
                }
                if (progressText) {
                    progressText.textContent = `Running experiment: ${Math.floor(Math.min(progress, 90))}% complete...`;
                }
            }
        }, 100);

        // Run Bell test
        setTimeout(() => {
            const results = entanglementController.runBellTest(shots);

            // Complete progress
            clearInterval(progressInterval);
            if (progressElement) {
                progressElement.style.width = '100%';
            }
            if (progressText) {
                progressText.textContent = `Experiment complete! ${shots} measurements performed.`;
            }

            // Display results
            const displayElement = document.getElementById('statistics-display');
            if (displayElement) {
                displayElement.innerHTML = entanglementController.formatResults(results);
            }

            const bellState = entanglementController.getBellStateInfo();
            const expectedCorrelation = ['phi-plus', 'phi-minus'].includes(entanglementController.selectedBellState) ? 100 : 100;

            VisualizationUtils.showFeedback(
                'experiment-feedback',
                `<strong>✓ Bell Test Complete!</strong><br>
                 Bell State: ${bellState.name}<br>
                 Shots: ${shots}<br>
                 Correlation: ${Math.round((results.correlations / shots) * 100)}%<br>
                 <em>This demonstrates quantum entanglement - instant correlation between measurements!</em>`,
                'success'
            );

            // Re-enable button
            runBtn.disabled = false;
            runBtn.textContent = '🧪 Run Experiment';
        }, 1000 + shots / 10);
    });
}

/**
 * Add accessibility features
 */
function addAccessibilityFeatures() {
    // Add ARIA labels for interactive elements
    const allButtons = document.querySelectorAll('button');
    allButtons.forEach((btn, index) => {
        if (!btn.getAttribute('aria-label')) {
            btn.setAttribute('role', 'button');
            btn.setAttribute('tabindex', '0');
        }
    });

    // Keyboard support for buttons
    allButtons.forEach(btn => {
        btn.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });

    // Add focus visible styling
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-nav');
        }
    });

    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-nav');
    });
}

// Add keyboard navigation styling
const style = document.createElement('style');
style.textContent = `
    body.keyboard-nav button:focus,
    body.keyboard-nav input:focus,
    body.keyboard-nav select:focus {
        outline: 3px solid #667eea;
        outline-offset: 2px;
    }
`;
document.head.appendChild(style);
