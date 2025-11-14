/**
 * Argand Diagram Visualizer
 * Specialized visualization for complex plane
 */

class ArgandVisualizer {
    constructor(canvasId) {
        this.controller = new ComplexController();
        this.controller.setCanvas(canvasId);
    }

    visualizeComplex(z, showComponents = true) {
        this.controller.drawAxes();
        this.controller.drawComplex(z, '#667eea', 'z');
        
        if (showComponents) {
            this.controller.drawModulus(z);
            this.controller.drawAngle(z);
        }
    }

    visualizeOperation(z1, z2, result, operation) {
        this.controller.drawAxes();
        
        switch(operation) {
            case 'add':
                // Show z1, z2, and result as parallelogram
                this.controller.drawComplex(z1, '#667eea', 'z₁');
                this.controller.drawComplex(z2, '#10b981', 'z₂');
                this.controller.drawComplex(result, '#f59e0b', 'z₁+z₂');
                
                // Parallelogram completion
                const ctx = this.controller.ctx;
                const scale = this.controller.scale;
                const cx = this.controller.centerX;
                const cy = this.controller.centerY;
                
                ctx.strokeStyle = '#d0d0d0';
                ctx.lineWidth = 1;
                ctx.setLineDash([3, 3]);
                
                // From z1 to result
                ctx.beginPath();
                ctx.moveTo(cx + z1.real * scale, cy - z1.imag * scale);
                ctx.lineTo(cx + result.real * scale, cy - result.imag * scale);
                ctx.stroke();
                
                // From z2 to result
                ctx.beginPath();
                ctx.moveTo(cx + z2.real * scale, cy - z2.imag * scale);
                ctx.lineTo(cx + result.real * scale, cy - result.imag * scale);
                ctx.stroke();
                
                ctx.setLineDash([]);
                break;
                
            case 'multiply':
                // Show angle addition
                this.controller.drawComplex(z1, '#667eea', 'z₁');
                this.controller.drawComplex(z2, '#10b981', 'z₂');
                this.controller.drawComplex(result, '#f59e0b', 'z₁·z₂');
                break;
                
            default:
                this.controller.drawComplex(z1, '#667eea', 'z₁');
                if (z2 && operation !== 'conjugate') {
                    this.controller.drawComplex(z2, '#10b981', 'z₂');
                }
                this.controller.drawComplex(result, '#f59e0b', 'result');
        }
    }

    visualizeEuler(theta) {
        const z = ComplexNumber.fromPolar(1, theta);
        this.controller.drawAxes();
        this.controller.drawComplex(z, '#667eea', 'e^(iθ)');
        this.controller.drawAngle(z);
        
        // Draw cos and sin components
        const ctx = this.controller.ctx;
        const scale = this.controller.scale;
        const cx = this.controller.centerX;
        const cy = this.controller.centerY;
        
        const x = cx + z.real * scale;
        const y = cy - z.imag * scale;
        
        // cos component (horizontal)
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x, cy);
        ctx.stroke();
        
        ctx.fillStyle = '#10b981';
        ctx.font = '14px Arial';
        ctx.fillText('cos θ', cx + (x - cx) / 2, cy + 20);
        
        // sin component (vertical)
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x, cy);
        ctx.lineTo(x, y);
        ctx.stroke();
        
        ctx.fillStyle = '#f59e0b';
        ctx.fillText('sin θ', x + 10, cy - (cy - y) / 2);
    }
}
