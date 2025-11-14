/**
 * Probability Controller
 * Visualization for probability distributions and quantum measurements
 */

class ProbabilityController {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.padding = { top: 40, right: 40, bottom: 60, left: 70 };
    }
    
    setCanvas(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) {
            throw new Error(`Canvas with id '${canvasId}' not found`);
        }
        this.ctx = this.canvas.getContext('2d');
        this.width = this.canvas.width;
        this.height = this.canvas.height;
        this.plotWidth = this.width - this.padding.left - this.padding.right;
        this.plotHeight = this.height - this.padding.top - this.padding.bottom;
    }
    
    clear() {
        this.ctx.clearRect(0, 0, this.width, this.height);
    }
    
    /**
     * Plot probability distribution (bar chart or line plot)
     */
    plotDistribution(values, probabilities, type = 'discrete', title = '') {
        this.clear();
        
        const xMin = Math.min(...values);
        const xMax = Math.max(...values);
        const yMax = Math.max(...probabilities) * 1.1;
        
        // Draw axes
        this.drawAxes(xMin, xMax, 0, yMax, title);
        
        if (type === 'discrete') {
            this.drawBarChart(values, probabilities, xMin, xMax, yMax);
        } else {
            this.drawLinePlot(values, probabilities, xMin, xMax, yMax);
        }
    }
    
    drawAxes(xMin, xMax, yMin, yMax, title = '') {
        const ctx = this.ctx;
        const p = this.padding;
        
        // Title
        if (title) {
            ctx.fillStyle = '#333';
            ctx.font = 'bold 16px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(title, this.width / 2, 25);
        }
        
        // Axes
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        
        // X-axis
        ctx.beginPath();
        ctx.moveTo(p.left, this.height - p.bottom);
        ctx.lineTo(this.width - p.right, this.height - p.bottom);
        ctx.stroke();
        
        // Y-axis
        ctx.beginPath();
        ctx.moveTo(p.left, p.top);
        ctx.lineTo(p.left, this.height - p.bottom);
        ctx.stroke();
        
        // X-axis labels
        ctx.fillStyle = '#666';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        
        const numXTicks = Math.min(10, Math.floor((xMax - xMin) + 1));
        for (let i = 0; i <= numXTicks; i++) {
            const x = xMin + (i / numXTicks) * (xMax - xMin);
            const screenX = p.left + (i / numXTicks) * this.plotWidth;
            
            ctx.fillText(x.toFixed(1), screenX, this.height - p.bottom + 20);
            
            // Tick marks
            ctx.beginPath();
            ctx.moveTo(screenX, this.height - p.bottom);
            ctx.lineTo(screenX, this.height - p.bottom + 5);
            ctx.stroke();
        }
        
        // Y-axis labels
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        
        const numYTicks = 5;
        for (let i = 0; i <= numYTicks; i++) {
            const y = (i / numYTicks) * yMax;
            const screenY = this.height - p.bottom - (i / numYTicks) * this.plotHeight;
            
            ctx.fillText(y.toFixed(3), p.left - 10, screenY);
            
            // Grid lines
            ctx.strokeStyle = '#e0e0e0';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.left, screenY);
            ctx.lineTo(this.width - p.right, screenY);
            ctx.stroke();
            ctx.strokeStyle = '#333';
            ctx.lineWidth = 2;
        }
        
        // Axis labels
        ctx.fillStyle = '#333';
        ctx.font = '14px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Outcome', this.width / 2, this.height - 10);
        
        ctx.save();
        ctx.translate(15, this.height / 2);
        ctx.rotate(-Math.PI / 2);
        ctx.fillText('Probability', 0, 0);
        ctx.restore();
    }
    
    drawBarChart(values, probabilities, xMin, xMax, yMax) {
        const ctx = this.ctx;
        const p = this.padding;
        const range = xMax - xMin;
        const barWidth = this.plotWidth / (values.length + 1);
        
        ctx.fillStyle = '#667eea';
        
        for (let i = 0; i < values.length; i++) {
            const x = p.left + ((values[i] - xMin) / range) * this.plotWidth;
            const barHeight = (probabilities[i] / yMax) * this.plotHeight;
            const y = this.height - p.bottom - barHeight;
            
            ctx.fillRect(x - barWidth / 2, y, barWidth * 0.8, barHeight);
        }
    }
    
    drawLinePlot(values, probabilities, xMin, xMax, yMax) {
        const ctx = this.ctx;
        const p = this.padding;
        const range = xMax - xMin;
        
        ctx.strokeStyle = '#667eea';
        ctx.lineWidth = 3;
        ctx.beginPath();
        
        for (let i = 0; i < values.length; i++) {
            const x = p.left + ((values[i] - xMin) / range) * this.plotWidth;
            const y = this.height - p.bottom - (probabilities[i] / yMax) * this.plotHeight;
            
            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        
        ctx.stroke();
        
        // Draw points
        ctx.fillStyle = '#667eea';
        for (let i = 0; i < values.length; i++) {
            const x = p.left + ((values[i] - xMin) / range) * this.plotWidth;
            const y = this.height - p.bottom - (probabilities[i] / yMax) * this.plotHeight;
            
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, 2 * Math.PI);
            ctx.fill();
        }
    }
    
    /**
     * Visualize Born rule probabilities (bar chart)
     */
    plotBornRule(prob0, prob1, alpha, beta) {
        this.clear();
        
        const p = this.padding;
        const barWidth = 100;
        const spacing = 150;
        const centerX = this.width / 2;
        
        // Draw title
        this.ctx.fillStyle = '#333';
        this.ctx.font = 'bold 16px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('Measurement Probabilities', this.width / 2, 25);
        
        // Draw axes
        this.ctx.strokeStyle = '#333';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.moveTo(p.left, this.height - p.bottom);
        this.ctx.lineTo(this.width - p.right, this.height - p.bottom);
        this.ctx.stroke();
        
        // Bar for |0⟩
        const bar0Height = prob0 * this.plotHeight;
        const bar0X = centerX - spacing;
        const bar0Y = this.height - p.bottom - bar0Height;
        
        this.ctx.fillStyle = '#667eea';
        this.ctx.fillRect(bar0X - barWidth / 2, bar0Y, barWidth, bar0Height);
        
        // Label
        this.ctx.fillStyle = '#333';
        this.ctx.font = '14px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('|0⟩', bar0X, this.height - p.bottom + 25);
        this.ctx.fillText(prob0.toFixed(4), bar0X, bar0Y - 10);
        
        // Bar for |1⟩
        const bar1Height = prob1 * this.plotHeight;
        const bar1X = centerX + spacing;
        const bar1Y = this.height - p.bottom - bar1Height;
        
        this.ctx.fillStyle = '#10b981';
        this.ctx.fillRect(bar1X - barWidth / 2, bar1Y, barWidth, bar1Height);
        
        // Label
        this.ctx.fillStyle = '#333';
        this.ctx.fillText('|1⟩', bar1X, this.height - p.bottom + 25);
        this.ctx.fillText(prob1.toFixed(4), bar1X, bar1Y - 10);
        
        // Y-axis labels
        this.ctx.textAlign = 'right';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText('0.0', p.left - 10, this.height - p.bottom);
        this.ctx.fillText('0.5', p.left - 10, this.height - p.bottom - this.plotHeight / 2);
        this.ctx.fillText('1.0', p.left - 10, this.height - p.bottom - this.plotHeight);
        
        // Axis label
        this.ctx.save();
        this.ctx.translate(15, this.height / 2);
        this.ctx.rotate(-Math.PI / 2);
        this.ctx.fillText('Probability', 0, 0);
        this.ctx.restore();
    }
    
    /**
     * Visualize Bayesian probabilities
     */
    plotBayesian(prior, posterior, sensitivity, specificity) {
        this.clear();
        
        const p = this.padding;
        const barWidth = 80;
        const spacing = 120;
        const centerX = this.width / 2;
        
        // Title
        this.ctx.fillStyle = '#333';
        this.ctx.font = 'bold 16px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('Bayesian Update: Prior → Posterior', this.width / 2, 25);
        
        // Axes
        this.ctx.strokeStyle = '#333';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.moveTo(p.left, this.height - p.bottom);
        this.ctx.lineTo(this.width - p.right, this.height - p.bottom);
        this.ctx.stroke();
        
        // Prior bar
        const priorHeight = prior * this.plotHeight;
        const priorX = centerX - spacing;
        const priorY = this.height - p.bottom - priorHeight;
        
        this.ctx.fillStyle = '#94a3b8';
        this.ctx.fillRect(priorX - barWidth / 2, priorY, barWidth, priorHeight);
        
        this.ctx.fillStyle = '#333';
        this.ctx.font = '14px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('Prior', priorX, this.height - p.bottom + 25);
        this.ctx.fillText((prior * 100).toFixed(2) + '%', priorX, priorY - 10);
        
        // Posterior bar
        const postHeight = posterior * this.plotHeight;
        const postX = centerX + spacing;
        const postY = this.height - p.bottom - postHeight;
        
        this.ctx.fillStyle = '#f59e0b';
        this.ctx.fillRect(postX - barWidth / 2, postY, barWidth, postHeight);
        
        this.ctx.fillStyle = '#333';
        this.ctx.fillText('Posterior', postX, this.height - p.bottom + 25);
        this.ctx.fillText((posterior * 100).toFixed(2) + '%', postX, postY - 10);
        
        // Arrow showing update
        this.ctx.strokeStyle = '#667eea';
        this.ctx.lineWidth = 3;
        const arrowY = this.height - p.bottom - this.plotHeight * 0.8;
        this.drawArrow(priorX + barWidth / 2 + 10, arrowY, postX - barWidth / 2 - 10, arrowY);
        
        // Y-axis
        this.ctx.fillStyle = '#666';
        this.ctx.font = '12px Arial';
        this.ctx.textAlign = 'right';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText('0%', p.left - 10, this.height - p.bottom);
        this.ctx.fillText('50%', p.left - 10, this.height - p.bottom - this.plotHeight / 2);
        this.ctx.fillText('100%', p.left - 10, this.height - p.bottom - this.plotHeight);
        
        this.ctx.save();
        this.ctx.translate(15, this.height / 2);
        this.ctx.rotate(-Math.PI / 2);
        this.ctx.fillText('P(Disease)', 0, 0);
        this.ctx.restore();
    }
    
    drawArrow(x1, y1, x2, y2) {
        const ctx = this.ctx;
        const headLength = 15;
        const angle = Math.atan2(y2 - y1, x2 - x1);
        
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        
        // Arrowhead
        ctx.beginPath();
        ctx.moveTo(x2, y2);
        ctx.lineTo(x2 - headLength * Math.cos(angle - Math.PI / 6), y2 - headLength * Math.sin(angle - Math.PI / 6));
        ctx.lineTo(x2 - headLength * Math.cos(angle + Math.PI / 6), y2 - headLength * Math.sin(angle + Math.PI / 6));
        ctx.closePath();
        ctx.fillStyle = '#667eea';
        ctx.fill();
    }
}
