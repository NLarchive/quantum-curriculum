/**
 * Multi-Qubit Systems Exercise - Main Controller
 */

let multiQubitController;

document.addEventListener('DOMContentLoaded', function() {
    multiQubitController = new MultiQubitController();
    
    initializeNumQubitSelector();
    initializeStateCreator();
    initializeMeasurement();
    initializeEntanglementAnalysis();
    addAccessibilityFeatures();
});

/**
 * Initialize number of qubits selector
 */
function initializeNumQubitSelector() {
    const select = document.getElementById('num-qubits-select');
    if (!select) return;

    select.addEventListener('change', function() {
        multiQubitController.numQubits = parseInt(this.value);
        multiQubitController.initializeState();
        updateStateDisplay();
    });
}

/**
 * Initialize state creation buttons
 */
function initializeStateCreator() {
    const bellStateBtn = document.getElementById('bell-state-btn');
    const ghzStateBtn = document.getElementById('ghz-state-btn');
    const tensorProductBtn = document.getElementById('tensor-product-btn');

    if (bellStateBtn) {
        bellStateBtn.addEventListener('click', function() {
            const stateType = document.getElementById('bell-type-select')?.value || 'phi-plus';
            multiQubitController.createBellState(stateType);
            updateStateDisplay();
            showFeedback('State created: Bell state ' + stateType);
        });
    }

    if (ghzStateBtn) {
        ghzStateBtn.addEventListener('click', function() {
            multiQubitController.createGHZState();
            updateStateDisplay();
            showFeedback('State created: GHZ state |000⟩ + |111⟩');
        });
    }

    if (tensorProductBtn) {
        tensorProductBtn.addEventListener('click', function() {
            // Create |+⟩ ⊗ |+⟩ for 2 qubits
            const state1 = [1/Math.sqrt(2), 1/Math.sqrt(2)];
            const state2 = [1/Math.sqrt(2), 1/Math.sqrt(2)];
            const product = multiQubitController.createTensorProduct(state1, state2);
            multiQubitController.state = product;
            updateStateDisplay();
            showFeedback('Created tensor product: |+⟩ ⊗ |+⟩');
        });
    }
}

/**
 * Update state display
 */
function updateStateDisplay() {
    const visualization = document.getElementById('state-visualization');
    if (!visualization) return;

    const data = multiQubitController.getVisualizationData();
    let html = '<table class="state-table"><thead><tr><th>State</th><th>Amplitude</th><th>Probability</th><th>Visualization</th></tr></thead><tbody>';
    
    data.states.forEach(state => {
        const amplitudeMag = Math.abs(state.amplitude).toFixed(3);
        const probPercent = (state.probability * 100).toFixed(1);
        const barWidth = (state.probability * 100);
        
        html += `<tr>
            <td class="state-label">|${state.label}⟩</td>
            <td>${amplitudeMag}</td>
            <td>${probPercent}%</td>
            <td><div class="prob-bar" style="width: ${barWidth}px;"></div></td>
        </tr>`;
    });
    
    html += '</tbody></table>';
    visualization.innerHTML = html;

    // Update entanglement info
    updateEntanglementInfo(data);
}

/**
 * Update entanglement information
 */
function updateEntanglementInfo(data) {
    const infoDiv = document.getElementById('entanglement-info');
    if (!infoDiv) return;

    const entropy = data.entropy;
    let entanglementStatus = '';
    
    if (entropy < 1e-6) {
        entanglementStatus = 'Separable - Not entangled';
    } else if (entropy > 0.9) {
        entanglementStatus = 'Maximally entangled';
    } else {
        entanglementStatus = 'Partially entangled';
    }

    infoDiv.innerHTML = `
        <p><strong>Entanglement Entropy:</strong> ${entropy.toFixed(3)} bits</p>
        <p><strong>Status:</strong> ${entanglementStatus}</p>
    `;
}

/**
 * Initialize measurement buttons
 */
function initializeMeasurement() {
    const measureFullBtn = document.getElementById('measure-full-btn');
    const measureFirstBtn = document.getElementById('measure-first-btn');
    const resetBtn = document.getElementById('reset-measurement-btn');

    if (measureFullBtn) {
        measureFullBtn.addEventListener('click', function() {
            const result = multiQubitController.measureSystem();
            showFeedback(`Measured: |${result.label}⟩ (probability: ${(result.probability*100).toFixed(1)}%)`);
            updateStateDisplay();
        });
    }

    if (measureFirstBtn) {
        measureFirstBtn.addEventListener('click', function() {
            const result = multiQubitController.measureFirstQubit();
            showFeedback(`First qubit measured: ${result.outcome} (probability: ${(result.probability*100).toFixed(1)}%)`);
            updateStateDisplay();
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            multiQubitController.reset();
            updateStateDisplay();
            showFeedback('State reset');
        });
    }
}

/**
 * Initialize entanglement analysis
 */
function initializeEntanglementAnalysis() {
    const analyzeBtn = document.getElementById('analyze-entanglement-btn');
    if (!analyzeBtn) return;

    analyzeBtn.addEventListener('click', function() {
        const data = multiQubitController.getVisualizationData();
        const analysisDiv = document.getElementById('entanglement-analysis');
        
        if (analysisDiv) {
            let analysis = `<h4>Entanglement Analysis</h4>
                <p><strong>Number of Qubits:</strong> ${data.numQubits}</p>
                <p><strong>Von Neumann Entropy:</strong> ${data.entropy.toFixed(4)} bits</p>
                <p><strong>Maximum Possible Entropy:</strong> ${data.numQubits} bits</p>
                <p><strong>Separability:</strong> ${data.isSeparable ? 'Separable' : 'Entangled'}</p>`;
            
            analysisDiv.innerHTML = analysis;
            analysisDiv.style.display = 'block';
        }
    });
}

/**
 * Show feedback message
 */
function showFeedback(message) {
    const feedbackDiv = document.getElementById('feedback-box');
    if (feedbackDiv) {
        feedbackDiv.textContent = message;
        feedbackDiv.classList.add('show');
        setTimeout(() => feedbackDiv.classList.remove('show'), 5000);
    }
}

/**
 * Add accessibility features
 */
function addAccessibilityFeatures() {
    const buttons = document.querySelectorAll('button');
    buttons.forEach(btn => {
        btn.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                this.click();
            }
        });
    });
}
