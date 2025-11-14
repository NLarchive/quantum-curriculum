/**
 * Probability Theory - Main Controller
 */

const probabilityCtrl = new ProbabilityController();
let distributionData = null;

document.addEventListener('DOMContentLoaded', function() {
    initializeDistributionsExercise();
    initializeBornRuleExercise();
    initializeBayesianExercise();
    initializeStatisticsExercise();
});

/**
 * Exercise 1: Probability Distributions
 */
function initializeDistributionsExercise() {
    probabilityCtrl.setCanvas('distributionCanvas');
    
    const distTypeSelect = document.getElementById('distribution-type');
    const binomialParams = document.getElementById('binomial-params');
    const normalParams = document.getElementById('normal-params');
    const poissonParams = document.getElementById('poisson-params');
    const probPSlider = document.getElementById('prob-p');
    const probPDisplay = document.getElementById('prob-p-display');
    
    // Show/hide parameter groups based on distribution type
    distTypeSelect.addEventListener('change', function() {
        binomialParams.style.display = 'none';
        normalParams.style.display = 'none';
        poissonParams.style.display = 'none';
        
        switch(this.value) {
            case 'binomial':
                binomialParams.style.display = 'block';
                break;
            case 'normal':
                normalParams.style.display = 'block';
                break;
            case 'poisson':
                poissonParams.style.display = 'block';
                break;
        }
    });
    
    // Update probability display
    probPSlider.addEventListener('input', function() {
        probPDisplay.textContent = parseFloat(this.value).toFixed(2);
    });
    
    // Plot distribution button
    document.getElementById('plot-distribution-btn').addEventListener('click', function() {
        plotCurrentDistribution();
    });
    
    // Initial plot
    plotCurrentDistribution();
}

function plotCurrentDistribution() {
    const distType = document.getElementById('distribution-type').value;
    let data, title, params;
    
    switch(distType) {
        case 'binomial':
            const n = parseInt(document.getElementById('trials-n').value);
            const p = parseFloat(document.getElementById('prob-p').value);
            data = DistributionCalculator.binomial(n, p);
            title = `Binomial(n=${n}, p=${p.toFixed(2)})`;
            params = { n, p };
            break;
            
        case 'uniform':
            const numValues = 10;
            data = DistributionCalculator.uniform(numValues);
            title = `Uniform(n=${numValues})`;
            params = { numValues };
            break;
            
        case 'normal':
            const mu = parseFloat(document.getElementById('mean-mu').value);
            const sigma = parseFloat(document.getElementById('std-sigma').value);
            data = DistributionCalculator.normal(mu, sigma);
            title = `Normal(μ=${mu.toFixed(1)}, σ=${sigma.toFixed(1)})`;
            params = { mu, sigma };
            break;
            
        case 'poisson':
            const lambda = parseFloat(document.getElementById('lambda').value);
            data = DistributionCalculator.poisson(lambda);
            title = `Poisson(λ=${lambda.toFixed(1)})`;
            params = { lambda };
            break;
    }
    
    distributionData = data;
    
    // Plot
    probabilityCtrl.plotDistribution(data.values, data.probabilities, data.type, title);
    
    // Calculate and display statistics
    const stats = DistributionCalculator.theoreticalStats(distType, params) ||
                  DistributionCalculator.calculateStats(data.values, data.probabilities);
    
    document.getElementById('stat-mean').textContent = stats.mean.toFixed(4);
    document.getElementById('stat-variance').textContent = stats.variance.toFixed(4);
    document.getElementById('stat-std').textContent = stats.stdDev.toFixed(4);
}

/**
 * Exercise 2: Born Rule & Quantum Measurement
 */
function initializeBornRuleExercise() {
    const bornCtrl = new ProbabilityController();
    bornCtrl.setCanvas('bornCanvas');
    
    document.getElementById('compute-born-btn').addEventListener('click', function() {
        computeBornProbabilities(bornCtrl);
    });
    
    document.getElementById('simulate-btn').addEventListener('click', function() {
        simulateMeasurements();
    });
    
    // Initial computation
    computeBornProbabilities(bornCtrl);
}

function computeBornProbabilities(controller) {
    const alphaReal = parseFloat(document.getElementById('alpha-real').value);
    const alphaImag = parseFloat(document.getElementById('alpha-imag').value);
    const betaReal = parseFloat(document.getElementById('beta-real').value);
    const betaImag = parseFloat(document.getElementById('beta-imag').value);
    
    // Create complex amplitudes
    const alpha = { real: alphaReal, imag: alphaImag };
    const beta = { real: betaReal, imag: betaImag };
    
    // Calculate probabilities (Born rule)
    const prob0 = alphaReal * alphaReal + alphaImag * alphaImag;
    const prob1 = betaReal * betaReal + betaImag * betaImag;
    const normalization = prob0 + prob1;
    
    // Normalize
    const prob0Norm = prob0 / normalization;
    const prob1Norm = prob1 / normalization;
    
    // Display results
    document.getElementById('norm-check').textContent = normalization.toFixed(4) + 
        (Math.abs(normalization - 1) < 0.001 ? ' ✓ (normalized)' : ' ✗ (not normalized!)');
    document.getElementById('norm-check').style.color = Math.abs(normalization - 1) < 0.001 ? '#10b981' : '#ef4444';
    
    document.getElementById('prob-0').textContent = prob0Norm.toFixed(4);
    document.getElementById('prob-1').textContent = prob1Norm.toFixed(4);
    
    // Calculate relative phase
    const phaseAlpha = Math.atan2(alphaImag, alphaReal);
    const phaseBeta = Math.atan2(betaImag, betaReal);
    const relativePhase = phaseBeta - phaseAlpha;
    document.getElementById('relative-phase').textContent = 
        `${relativePhase.toFixed(3)} rad (${(relativePhase * 180 / Math.PI).toFixed(1)}°)`;
    
    // Visualize
    controller.plotBornRule(prob0Norm, prob1Norm, alpha, beta);
}

function simulateMeasurements() {
    const alphaReal = parseFloat(document.getElementById('alpha-real').value);
    const alphaImag = parseFloat(document.getElementById('alpha-imag').value);
    const betaReal = parseFloat(document.getElementById('beta-real').value);
    const betaImag = parseFloat(document.getElementById('beta-imag').value);
    const numShots = parseInt(document.getElementById('num-shots').value);
    
    // Calculate probabilities
    const prob0Raw = alphaReal * alphaReal + alphaImag * alphaImag;
    const prob1Raw = betaReal * betaReal + betaImag * betaImag;
    const norm = prob0Raw + prob1Raw;
    const prob0 = prob0Raw / norm;
    
    // Simulate measurements
    let count0 = 0;
    for (let i = 0; i < numShots; i++) {
        if (Math.random() < prob0) {
            count0++;
        }
    }
    const count1 = numShots - count0;
    
    const observed0 = count0 / numShots;
    const observed1 = count1 / numShots;
    
    // Statistical error (shot noise)
    const error0 = Math.sqrt(prob0 * (1 - prob0) / numShots);
    const error1 = Math.sqrt(prob1Raw / norm * (1 - prob1Raw / norm) / numShots);
    
    let resultHTML = `<h4>Simulation Results (${numShots} shots)</h4>`;
    resultHTML += `<p><strong>|0⟩:</strong> ${count0} counts → ${(observed0 * 100).toFixed(2)}% 
                   (expected: ${(prob0 * 100).toFixed(2)}% ± ${(error0 * 100).toFixed(2)}%)</p>`;
    resultHTML += `<p><strong>|1⟩:</strong> ${count1} counts → ${(observed1 * 100).toFixed(2)}% 
                   (expected: ${(prob1Raw / norm * 100).toFixed(2)}% ± ${(error1 * 100).toFixed(2)}%)</p>`;
    resultHTML += `<p><em>Note: Statistical fluctuations scale as 1/√N</em></p>`;
    
    document.getElementById('simulation-result').innerHTML = resultHTML;
}

/**
 * Exercise 3: Bayesian Inference
 */
function initializeBayesianExercise() {
    const bayesCtrl = new ProbabilityController();
    bayesCtrl.setCanvas('bayesCanvas');
    
    const priorSlider = document.getElementById('prior');
    const sensitivitySlider = document.getElementById('sensitivity');
    const specificitySlider = document.getElementById('specificity');
    
    // Update displays
    priorSlider.addEventListener('input', function() {
        document.getElementById('prior-display').textContent = (parseFloat(this.value) * 100).toFixed(1) + '%';
    });
    
    sensitivitySlider.addEventListener('input', function() {
        document.getElementById('sensitivity-display').textContent = (parseFloat(this.value) * 100).toFixed(0) + '%';
    });
    
    specificitySlider.addEventListener('input', function() {
        document.getElementById('specificity-display').textContent = (parseFloat(this.value) * 100).toFixed(0) + '%';
    });
    
    document.getElementById('compute-bayes-btn').addEventListener('click', function() {
        computeBayesian(bayesCtrl);
    });
    
    // Initial computation
    computeBayesian(bayesCtrl);
}

function computeBayesian(controller) {
    const prior = parseFloat(document.getElementById('prior').value); // P(Disease)
    const sensitivity = parseFloat(document.getElementById('sensitivity').value); // P(Pos|Disease)
    const specificity = parseFloat(document.getElementById('specificity').value); // P(Neg|No Disease)
    
    // P(Pos|No Disease) = 1 - specificity (false positive rate)
    const falsePositiveRate = 1 - specificity;
    
    // P(Positive) = P(Pos|Disease)*P(Disease) + P(Pos|No Disease)*P(No Disease)
    const probPositive = sensitivity * prior + falsePositiveRate * (1 - prior);
    
    // Bayes' theorem: P(Disease|Positive) = P(Pos|Disease)*P(Disease) / P(Positive)
    const posterior = (sensitivity * prior) / probPositive;
    
    // Display results
    document.getElementById('prob-positive').textContent = (probPositive * 100).toFixed(2) + '%';
    document.getElementById('posterior').textContent = (posterior * 100).toFixed(2) + '%';
    
    let interpretation = '';
    if (posterior < 0.1) {
        interpretation = 'Despite testing positive, low disease prevalence means most positives are false alarms.';
    } else if (posterior < 0.5) {
        interpretation = 'Testing positive increases disease probability, but more likely a false positive.';
    } else if (posterior < 0.9) {
        interpretation = 'Testing positive makes disease moderately likely. Further testing recommended.';
    } else {
        interpretation = 'High posterior probability—disease is very likely given positive test.';
    }
    
    document.getElementById('bayes-interpretation').textContent = interpretation;
    
    // Visualize
    controller.plotBayesian(prior, posterior, sensitivity, specificity);
}

/**
 * Exercise 4: Statistical Analysis
 */
function initializeStatisticsExercise() {
    const statsCtrl = new ProbabilityController();
    statsCtrl.setCanvas('statsCanvas');
    
    document.getElementById('analyze-data-btn').addEventListener('click', function() {
        analyzeData(statsCtrl);
    });
    
    document.getElementById('hypothesis-test-btn').addEventListener('click', function() {
        performHypothesisTest();
    });
    
    // Initial analysis
    analyzeData(statsCtrl);
}

function analyzeData(controller) {
    const dataInput = document.getElementById('data-input').value;
    
    // Parse data (format: "value, frequency" per line)
    const lines = dataInput.trim().split('\n');
    const data = [];
    
    for (const line of lines) {
        const parts = line.split(',').map(s => s.trim());
        if (parts.length === 2) {
            const value = parseFloat(parts[0]);
            const frequency = parseInt(parts[1]);
            if (!isNaN(value) && !isNaN(frequency)) {
                data.push({ value, frequency });
            }
        }
    }
    
    if (data.length === 0) {
        document.getElementById('stats-result').innerHTML = '<p style="color:#ef4444;">Invalid data format. Use "value, frequency" format.</p>';
        return;
    }
    
    // Calculate statistics
    const stats = new MeasurementStatistics(data);
    
    document.getElementById('total-measurements').textContent = stats.totalCount;
    document.getElementById('mean-value').textContent = stats.mean().toFixed(4);
    document.getElementById('variance-value').textContent = stats.variance().toFixed(4);
    document.getElementById('std-dev-value').textContent = stats.stdDev().toFixed(4);
    document.getElementById('std-error').textContent = stats.standardError().toFixed(4);
    
    // Visualize as bar chart
    const values = data.map(d => d.value);
    const probabilities = stats.probabilities;
    controller.plotDistribution(values, probabilities, 'discrete', 'Measurement Statistics');
}

function performHypothesisTest() {
    const dataInput = document.getElementById('data-input').value;
    const expectedValue = parseFloat(document.getElementById('expected-value').value);
    
    // Parse data
    const lines = dataInput.trim().split('\n');
    const data = [];
    
    for (const line of lines) {
        const parts = line.split(',').map(s => s.trim());
        if (parts.length === 2) {
            const value = parseFloat(parts[0]);
            const frequency = parseInt(parts[1]);
            if (!isNaN(value) && !isNaN(frequency)) {
                data.push({ value, frequency });
            }
        }
    }
    
    if (data.length === 0) {
        document.getElementById('hypothesis-result').innerHTML = '<p style="color:#ef4444;">Invalid data format.</p>';
        return;
    }
    
    const stats = new MeasurementStatistics(data);
    const testResult = stats.zTest(expectedValue);
    
    let resultHTML = `<h4>Hypothesis Test Results</h4>`;
    resultHTML += `<p><strong>Null Hypothesis:</strong> μ = ${expectedValue}</p>`;
    resultHTML += `<p><strong>Observed Mean:</strong> ${stats.mean().toFixed(4)}</p>`;
    resultHTML += `<p><strong>Z-score:</strong> ${testResult.zScore.toFixed(3)}</p>`;
    resultHTML += `<p><strong>P-value:</strong> ${testResult.pValue.toFixed(4)}</p>`;
    resultHTML += `<p><strong>Conclusion:</strong> ${testResult.interpretation}</p>`;
    
    document.getElementById('hypothesis-result').innerHTML = resultHTML;
}
