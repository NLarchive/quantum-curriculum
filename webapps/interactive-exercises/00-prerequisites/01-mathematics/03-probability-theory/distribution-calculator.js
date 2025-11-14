/**
 * Distribution Calculator
 * Calculate probability distributions and statistics
 */

class DistributionCalculator {
    /**
     * Binomial distribution: P(X=k) = C(n,k) * p^k * (1-p)^(n-k)
     */
    static binomial(n, p) {
        const values = [];
        const probabilities = [];
        
        for (let k = 0; k <= n; k++) {
            values.push(k);
            probabilities.push(this.binomialPMF(n, p, k));
        }
        
        return { values, probabilities, type: 'discrete' };
    }
    
    static binomialPMF(n, p, k) {
        return this.binomialCoefficient(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k);
    }
    
    static binomialCoefficient(n, k) {
        if (k < 0 || k > n) return 0;
        if (k === 0 || k === n) return 1;
        
        let result = 1;
        for (let i = 1; i <= k; i++) {
            result *= (n - i + 1) / i;
        }
        return result;
    }
    
    /**
     * Uniform discrete distribution
     */
    static uniform(n) {
        const values = [];
        const probabilities = [];
        const p = 1 / n;
        
        for (let i = 0; i < n; i++) {
            values.push(i);
            probabilities.push(p);
        }
        
        return { values, probabilities, type: 'discrete' };
    }
    
    /**
     * Normal (Gaussian) distribution
     */
    static normal(mu, sigma, numPoints = 100) {
        const values = [];
        const probabilities = [];
        
        // Range: μ - 4σ to μ + 4σ
        const xMin = mu - 4 * sigma;
        const xMax = mu + 4 * sigma;
        const dx = (xMax - xMin) / numPoints;
        
        for (let i = 0; i <= numPoints; i++) {
            const x = xMin + i * dx;
            values.push(x);
            probabilities.push(this.normalPDF(mu, sigma, x) * dx); // Approximate probability
        }
        
        // Normalize
        const sum = probabilities.reduce((a, b) => a + b, 0);
        probabilities.forEach((p, i) => probabilities[i] = p / sum);
        
        return { values, probabilities, type: 'continuous' };
    }
    
    static normalPDF(mu, sigma, x) {
        const coefficient = 1 / (sigma * Math.sqrt(2 * Math.PI));
        const exponent = -Math.pow(x - mu, 2) / (2 * sigma * sigma);
        return coefficient * Math.exp(exponent);
    }
    
    /**
     * Poisson distribution: P(X=k) = (λ^k * e^(-λ)) / k!
     */
    static poisson(lambda, maxK = null) {
        if (!maxK) {
            maxK = Math.max(20, Math.ceil(lambda + 5 * Math.sqrt(lambda)));
        }
        
        const values = [];
        const probabilities = [];
        
        for (let k = 0; k <= maxK; k++) {
            values.push(k);
            probabilities.push(this.poissonPMF(lambda, k));
        }
        
        return { values, probabilities, type: 'discrete' };
    }
    
    static poissonPMF(lambda, k) {
        return (Math.pow(lambda, k) * Math.exp(-lambda)) / this.factorial(k);
    }
    
    static factorial(n) {
        if (n <= 1) return 1;
        let result = 1;
        for (let i = 2; i <= n; i++) {
            result *= i;
        }
        return result;
    }
    
    /**
     * Calculate distribution statistics
     */
    static calculateStats(values, probabilities) {
        // Mean (expectation value)
        let mean = 0;
        for (let i = 0; i < values.length; i++) {
            mean += values[i] * probabilities[i];
        }
        
        // Variance
        let variance = 0;
        for (let i = 0; i < values.length; i++) {
            variance += Math.pow(values[i] - mean, 2) * probabilities[i];
        }
        
        const stdDev = Math.sqrt(variance);
        
        return { mean, variance, stdDev };
    }
    
    /**
     * Theoretical statistics for known distributions
     */
    static theoreticalStats(type, params) {
        switch(type) {
            case 'binomial':
                const { n, p } = params;
                return {
                    mean: n * p,
                    variance: n * p * (1 - p),
                    stdDev: Math.sqrt(n * p * (1 - p))
                };
                
            case 'uniform':
                const { numValues } = params;
                return {
                    mean: (numValues - 1) / 2,
                    variance: (numValues * numValues - 1) / 12,
                    stdDev: Math.sqrt((numValues * numValues - 1) / 12)
                };
                
            case 'normal':
                const { mu, sigma } = params;
                return {
                    mean: mu,
                    variance: sigma * sigma,
                    stdDev: sigma
                };
                
            case 'poisson':
                const { lambda } = params;
                return {
                    mean: lambda,
                    variance: lambda,
                    stdDev: Math.sqrt(lambda)
                };
                
            default:
                return null;
        }
    }
}

/**
 * Measurement Statistics Calculator
 */
class MeasurementStatistics {
    constructor(data) {
        this.data = data; // Array of {value, frequency}
        this.totalCount = data.reduce((sum, d) => sum + d.frequency, 0);
        this.probabilities = data.map(d => d.frequency / this.totalCount);
    }
    
    mean() {
        let sum = 0;
        for (let i = 0; i < this.data.length; i++) {
            sum += this.data[i].value * this.probabilities[i];
        }
        return sum;
    }
    
    variance() {
        const m = this.mean();
        let sum = 0;
        for (let i = 0; i < this.data.length; i++) {
            sum += Math.pow(this.data[i].value - m, 2) * this.probabilities[i];
        }
        return sum;
    }
    
    stdDev() {
        return Math.sqrt(this.variance());
    }
    
    standardError() {
        return this.stdDev() / Math.sqrt(this.totalCount);
    }
    
    /**
     * Z-test for comparing observed mean to expected value
     */
    zTest(expectedMean) {
        const observedMean = this.mean();
        const se = this.standardError();
        const zScore = (observedMean - expectedMean) / se;
        
        // Two-tailed p-value
        const pValue = 2 * (1 - this.normalCDF(Math.abs(zScore)));
        
        return {
            zScore,
            pValue,
            significant: pValue < 0.05,
            interpretation: pValue < 0.05 
                ? `Significant difference (p = ${pValue.toFixed(4)} < 0.05)`
                : `No significant difference (p = ${pValue.toFixed(4)} ≥ 0.05)`
        };
    }
    
    /**
     * Cumulative distribution function for standard normal
     */
    normalCDF(z) {
        const t = 1 / (1 + 0.2316419 * Math.abs(z));
        const d = 0.3989423 * Math.exp(-z * z / 2);
        const probability = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
        
        return z > 0 ? 1 - probability : probability;
    }
}
