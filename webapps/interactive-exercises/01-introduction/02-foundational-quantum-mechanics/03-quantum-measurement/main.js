/**
 * Measurement Exercise - Main Orchestration
 * Coordinates all interactive elements and event handling
 */

let measurementController;
let basisSelector;

/**
 * Initialize all measurement exercise components
 */
function initializeMeasurementExercise() {
    // Create controller instances
    measurementController = new MeasurementController();
    basisSelector = new BasisSelector();
    
    // Initialize each section
    initializeCollapseSection();
    initializeBasisSection();
    initializeStatisticsSection();
    
    // Set up keyboard accessibility
    setupKeyboardAccessibility();
}

/**
 * Initialize Exercise 1: Wave Function Collapse
 */
function initializeCollapseSection() {
    const firstMeasureBtn = document.getElementById('first-measure-btn');
    const secondMeasureBtn = document.getElementById('second-measure-btn');
    const resetMeasureBtn = document.getElementById('reset-measure-btn');
    const outcomeDisplay = document.getElementById('measurement-outcome');
    const feedback = document.getElementById('measure-feedback');
    const historyList = document.getElementById('history-list');
    const historySection = document.getElementById('history');
    const explainBtn = document.getElementById('explain-collapse-btn');
    
    if (firstMeasureBtn) {
        firstMeasureBtn.addEventListener('click', () => {
            const result = measurementController.firstMeasurement();
            
            // Display outcome
            outcomeDisplay.classList.add('success');
            outcomeDisplay.textContent = `First Measurement Result: |${result}⟩`;
            
            // Show feedback
            const feedback_msg = `Measured |${result}⟩. The superposition collapsed to a definite state!`;
            showFeedback(feedback, feedback_msg, 'success');
            
            // Update history
            updateMeasurementHistory();
            
            // Enable second measurement button
            secondMeasureBtn.disabled = false;
            
            // Animation
            AnimationController?.pulse(firstMeasureBtn);
        });
    }
    
    if (secondMeasureBtn) {
        secondMeasureBtn.disabled = true;
        secondMeasureBtn.addEventListener('click', () => {
            const result = measurementController.secondMeasurement();
            
            // Display outcome
            outcomeDisplay.classList.add('success');
            outcomeDisplay.textContent = `First: |${measurementController.firstMeasurementResult}⟩ → Second: |${result}⟩`;
            
            // Show feedback - explain collapse
            const feedbackMsg = `Second measurement returns the same result |${result}⟩. 
                The state is already collapsed from the first measurement!`;
            showFeedback(feedback, feedbackMsg, 'success');
            
            // Update history
            updateMeasurementHistory();
            
            // Disable button
            secondMeasureBtn.disabled = true;
            
            // Animation
            AnimationController?.pulse(secondMeasureBtn);
        });
    }
    
    if (resetMeasureBtn) {
        resetMeasureBtn.addEventListener('click', () => {
            measurementController.reset();
            
            // Clear displays
            outcomeDisplay.classList.remove('success');
            outcomeDisplay.textContent = '';
            outcomeDisplay.classList.add('empty');
            feedback.classList.remove('show');
            historySection.style.display = 'none';
            historyList.innerHTML = '';
            
            // Reset buttons
            firstMeasureBtn.disabled = false;
            secondMeasureBtn.disabled = true;
            
            // Animation
            AnimationController?.fade(resetMeasureBtn);
        });
    }
    
    if (explainBtn) {
        explainBtn.addEventListener('click', () => {
            const explanation = `
<h4>Wave Function Collapse</h4>
<p>Before measurement, the qubit |+⟩ = (|0⟩ + |1⟩)/√2 is in superposition 
- both outcomes are equally likely.</p>
<p><strong>The measurement forces the state to "choose":</strong></p>
<ul>
<li>With 50% probability → collapses to |0⟩</li>
<li>With 50% probability → collapses to |1⟩</li>
</ul>
<p><strong>After the first measurement:</strong> The state is definite (|0⟩ or |1⟩), 
not superposition anymore.</p>
<p><strong>Second measurement:</strong> Always returns the same result. 
No more randomness - the state is fixed.</p>
<p>This is NOT because we didn't know the result before. 
The superposition was real, but measurement forces a definite outcome.</p>
            `;
            showFeedback(feedback, explanation, 'info');
        });
    }
}

/**
 * Initialize Exercise 2: Measurement Bases
 */
function initializeBasisSection() {
    const measureZBtn = document.getElementById('measure-z-btn');
    const measureXBtn = document.getElementById('measure-x-btn');
    const measureYBtn = document.getElementById('measure-y-btn');
    const basisResult = document.getElementById('basis-result');
    const explainBasesBtn = document.getElementById('explain-bases-btn');
    
    const measureInBasis = (basis) => {
        // Measure in specified basis
        const result = measurementController.measureBasis(basis);
        
        // Display result
        const resultHTML = `
<h4>Measurement Result</h4>
<p><strong>Basis:</strong> ${result.basis} (${result.basisName})</p>
<p><strong>Outcome:</strong> ${result.outcome}</p>
<p><strong>Eigenstate:</strong> ${result.eigenstate}</p>
<p><strong>Explanation:</strong> ${result.explanation}</p>
        `;
        showFeedback(basisResult, resultHTML, 'success');
    };
    
    if (measureZBtn) {
        measureZBtn.addEventListener('click', () => {
            measureInBasis('z');
            AnimationController?.pulse(measureZBtn);
        });
    }
    
    if (measureXBtn) {
        measureXBtn.addEventListener('click', () => {
            measureInBasis('x');
            AnimationController?.pulse(measureXBtn);
        });
    }
    
    if (measureYBtn) {
        measureYBtn.addEventListener('click', () => {
            measureInBasis('y');
            AnimationController?.pulse(measureYBtn);
        });
    }
    
    if (explainBasesBtn) {
        explainBasesBtn.addEventListener('click', () => {
            const explanation = `
<h4>Measurement Bases</h4>
<p>The same quantum state |+⟩ behaves differently depending on how we measure it:</p>

<h5>Z-Basis (Standard/Computational)</h5>
<p>Measures the state in the Z-axis direction.</p>
<p><strong>For |+⟩:</strong> 50% chance |0⟩, 50% chance |1⟩</p>

<h5>X-Basis (Hadamard)</h5>
<p>Measures the state in a rotated direction.</p>
<p><strong>For |+⟩:</strong> 100% chance |+⟩ (eigenstate!)</p>
<p>This is remarkable: |+⟩ is an eigenstate of X, so measurement always returns |+⟩</p>

<h5>Y-Basis</h5>
<p>Measures along another direction (imaginary axis)</p>
<p><strong>For |+⟩:</strong> 50% chance |+i⟩, 50% chance |-i⟩</p>

<h5>Key Insight</h5>
<p>The same state gives completely different statistics depending on the measurement basis.
This is not hidden variables - it's because measurement in different bases extracts 
different information from the quantum state.</p>
            `;
            showFeedback(basisResult, explanation, 'info');
        });
    }
}

/**
 * Initialize Exercise 3: Statistical Analysis
 */
function initializeStatisticsSection() {
    const shotsInput = document.getElementById('shots-input');
    const runBtn = document.getElementById('run-experiment-btn');
    const resetBtn = document.getElementById('reset-experiment-btn');
    const progressBar = document.getElementById('experiment-progress');
    const progressText = document.getElementById('progress-text');
    const statisticsDisplay = document.getElementById('statistics-display');
    const feedback = document.getElementById('experiment-feedback');
    
    if (runBtn) {
        runBtn.addEventListener('click', async () => {
            const numShots = parseInt(shotsInput.value) || 1000;
            
            // Disable controls during experiment
            runBtn.disabled = true;
            resetBtn.disabled = true;
            shotsInput.disabled = true;
            
            // Start progress animation
            progressBar.classList.add('active');
            
            try {
                // Run experiment with progress callback
                await measurementController.runExperiment(numShots, (progress) => {
                    const percentage = Math.round(progress * 100);
                    progressBar.style.width = percentage + '%';
                    progressBar.textContent = percentage + '%';
                    progressText.textContent = `Running: ${percentage}%`;
                });
                
                // Update statistics display
                updateStatisticsDisplay();
                
                // Show completion feedback
                showFeedback(feedback, 
                    `Experiment complete! Ran ${numShots} measurements. 
                    Results closely match theoretical 50/50 distribution.`, 
                    'success');
                
            } catch (error) {
                showFeedback(feedback, 'Experiment failed: ' + error.message, 'error');
            } finally {
                // Re-enable controls
                runBtn.disabled = false;
                resetBtn.disabled = false;
                shotsInput.disabled = false;
                progressBar.classList.remove('active');
            }
        });
    }
    
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            measurementController.reset();
            progressBar.style.width = '0%';
            progressBar.textContent = '';
            progressText.textContent = 'Ready to run';
            
            // Reset display
            document.getElementById('count-0').textContent = '-';
            document.getElementById('count-1').textContent = '-';
            document.getElementById('percent-0').textContent = '-%';
            document.getElementById('percent-1').textContent = '-%';
            document.getElementById('bar-0').style.height = '0%';
            document.getElementById('bar-1').style.height = '0%';
            
            feedback.classList.remove('show');
        });
    }
}

/**
 * Update measurement history display
 */
function updateMeasurementHistory() {
    const historyList = document.getElementById('history-list');
    const historySection = document.getElementById('history');
    const history = measurementController.getMeasurementHistory();
    
    if (history.length > 0) {
        historySection.style.display = 'block';
        historyList.innerHTML = '';
        
        history.forEach((record) => {
            const item = document.createElement('span');
            item.className = 'history-item';
            item.textContent = `${record.measurement}: |${record.outcome}⟩`;
            historyList.appendChild(item);
        });
    }
}

/**
 * Update statistics display with experiment results
 */
function updateStatisticsDisplay() {
    const results = measurementController.getExperimentResults();
    
    // Update counts
    document.getElementById('count-0').textContent = results['0'].count;
    document.getElementById('count-1').textContent = results['1'].count;
    
    // Update percentages
    document.getElementById('percent-0').textContent = 
        results['0'].percentage.toFixed(1) + '%';
    document.getElementById('percent-1').textContent = 
        results['1'].percentage.toFixed(1) + '%';
    
    // Update histogram bars
    const maxHeight = 300;
    const bar0 = document.getElementById('bar-0');
    const bar1 = document.getElementById('bar-1');
    
    const height0 = (results['0'].percentage / 100) * maxHeight;
    const height1 = (results['1'].percentage / 100) * maxHeight;
    
    bar0.style.setProperty('--final-height', height0 + 'px');
    bar1.style.setProperty('--final-height', height1 + 'px');
    
    bar0.classList.add('animating');
    bar1.classList.add('animating');
    
    bar0.style.height = height0 + 'px';
    bar1.style.height = height1 + 'px';
}

/**
 * Show feedback message
 * @param {Element} container - Container element
 * @param {string} message - Message HTML or text
 * @param {string} type - 'success', 'info', 'warning', 'error'
 */
function showFeedback(container, message, type = 'info') {
    if (!container) return;
    
    container.classList.remove('success', 'info', 'warning', 'error');
    container.classList.add(type, 'show');
    container.innerHTML = message;
    
    // Auto-hide after 8 seconds for info messages
    if (type === 'info') {
        setTimeout(() => {
            container.classList.remove('show');
        }, 8000);
    }
}

/**
 * Set up keyboard accessibility
 */
function setupKeyboardAccessibility() {
    // Focus management
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                button.click();
            }
        });
    });
    
    // Skip link functionality
    const skipLink = document.querySelector('a[href="#main-content"]');
    if (skipLink) {
        skipLink.addEventListener('click', (e) => {
            e.preventDefault();
            const mainContent = document.getElementById('main-content') || 
                                document.querySelector('main') ||
                                document.querySelector('.container');
            if (mainContent) {
                mainContent.focus();
                mainContent.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
}

/**
 * Initialize on DOM ready
 */
document.addEventListener('DOMContentLoaded', () => {
    initializeMeasurementExercise();
    
    // Render math if KaTeX available
    if (typeof renderMathInElement !== 'undefined') {
        renderMathInElement(document.body, {
            delimiters: [
                { left: '$$', right: '$$', display: true },
                { left: '$', right: '$', display: false }
            ]
        });
    }
});

/**
 * Export for testing
 */
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        measurementController,
        basisSelector,
        initializeMeasurementExercise,
        updateStatisticsDisplay,
        showFeedback
    };
}
