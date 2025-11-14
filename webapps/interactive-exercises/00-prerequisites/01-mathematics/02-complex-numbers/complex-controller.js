/**
 * Complex Number Controller
 * Handles complex arithmetic and conversions
 */

class ComplexNumber {
    constructor(real, imag) {
        this.real = real || 0;
        this.imag = imag || 0;
    }

    // Modulus (magnitude)
    get modulus() {
        return Math.sqrt(this.real * this.real + this.imag * this.imag);
    }

    // Argument (phase angle in radians)
    get argument() {
        return Math.atan2(this.imag, this.real);
    }

    // Convert to polar form
    toPolar() {
        return {
            r: this.modulus,
            theta: this.argument
        };
    }

    // Create from polar coordinates
    static fromPolar(r, theta) {
        return new ComplexNumber(
            r * Math.cos(theta),
            r * Math.sin(theta)
        );
    }

    // Complex conjugate
    conjugate() {
        return new ComplexNumber(this.real, -this.imag);
    }

    // Addition
    add(other) {
        return new ComplexNumber(
            this.real + other.real,
            this.imag + other.imag
        );
    }

    // Subtraction
    subtract(other) {
        return new ComplexNumber(
            this.real - other.real,
            this.imag - other.imag
        );
    }

    // Multiplication
    multiply(other) {
        return new ComplexNumber(
            this.real * other.real - this.imag * other.imag,
            this.real * other.imag + this.imag * other.real
        );
    }

    // Division
    divide(other) {
        const denominator = other.real * other.real + other.imag * other.imag;
        if (denominator === 0) throw new Error("Division by zero");
        
        return new ComplexNumber(
            (this.real * other.real + this.imag * other.imag) / denominator,
            (this.imag * other.real - this.real * other.imag) / denominator
        );
    }

    // Power (using De Moivre's theorem)
    power(n) {
        const polar = this.toPolar();
        const newR = Math.pow(polar.r, n);
        const newTheta = polar.theta * n;
        return ComplexNumber.fromPolar(newR, newTheta);
    }

    // nth root (principal root)
    root(n) {
        const polar = this.toPolar();
        const newR = Math.pow(polar.r, 1/n);
        const newTheta = polar.theta / n;
        return ComplexNumber.fromPolar(newR, newTheta);
    }

    // All nth roots
    roots(n) {
        const polar = this.toPolar();
        const r = Math.pow(polar.r, 1/n);
        const results = [];
        
        for (let k = 0; k < n; k++) {
            const theta = (polar.theta + 2 * Math.PI * k) / n;
            results.push(ComplexNumber.fromPolar(r, theta));
        }
        
        return results;
    }

    // String representation
    toString(precision = 3) {
        const re = this.real.toFixed(precision);
        const im = Math.abs(this.imag).toFixed(precision);
        const sign = this.imag >= 0 ? '+' : '-';
        
        if (this.imag === 0) return re;
        if (this.real === 0) return `${this.imag.toFixed(precision)}i`;
        
        return `${re} ${sign} ${im}i`;
    }

    // Parse from string (e.g., "3+4i", "3-4i", "5i", "3")
    static fromString(str) {
        str = str.replace(/\s/g, ''); // Remove spaces
        
        // Pure real
        if (!str.includes('i')) {
            return new ComplexNumber(parseFloat(str), 0);
        }
        
        // Pure imaginary
        if (str === 'i') return new ComplexNumber(0, 1);
        if (str === '-i') return new ComplexNumber(0, -1);
        if (!str.includes('+') && !str.includes('-', 1)) {
            return new ComplexNumber(0, parseFloat(str.replace('i', '')));
        }
        
        // Complex (a+bi or a-bi)
        const match = str.match(/([-+]?[\d.]+)([-+])([\d.]+)i/);
        if (match) {
            const real = parseFloat(match[1]);
            const imag = parseFloat(match[2] + match[3]);
            return new ComplexNumber(real, imag);
        }
        
        throw new Error("Invalid complex number format");
    }
}

class ComplexController {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.scale = 80; // pixels per unit
        this.centerX = 0;
        this.centerY = 0;
    }

    setCanvas(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return false;
        
        this.ctx = this.canvas.getContext('2d');
        this.centerX = this.canvas.width / 2;
        this.centerY = this.canvas.height / 2;
        return true;
    }

    // Draw Argand diagram axes
    drawAxes() {
        const ctx = this.ctx;
        const width = this.canvas.width;
        const height = this.canvas.height;

        // Clear canvas
        ctx.clearRect(0, 0, width, height);

        // Background
        ctx.fillStyle = '#f8f9fa';
        ctx.fillRect(0, 0, width, height);

        // Grid lines
        ctx.strokeStyle = '#e0e0e0';
        ctx.lineWidth = 0.5;
        
        for (let x = 0; x < width; x += this.scale) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, height);
            ctx.stroke();
        }
        
        for (let y = 0; y < height; y += this.scale) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();
        }

        // Axes
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        
        // Real axis (horizontal)
        ctx.beginPath();
        ctx.moveTo(0, this.centerY);
        ctx.lineTo(width, this.centerY);
        ctx.stroke();
        
        // Imaginary axis (vertical)
        ctx.beginPath();
        ctx.moveTo(this.centerX, 0);
        ctx.lineTo(this.centerX, height);
        ctx.stroke();

        // Labels
        ctx.fillStyle = '#333';
        ctx.font = '14px Arial';
        ctx.fillText('Re', width - 30, this.centerY - 10);
        ctx.fillText('Im', this.centerX + 10, 20);

        // Unit circle
        ctx.strokeStyle = '#d0d0d0';
        ctx.lineWidth = 1;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.arc(this.centerX, this.centerY, this.scale, 0, 2 * Math.PI);
        ctx.stroke();
        ctx.setLineDash([]);
    }

    // Draw complex number as vector
    drawComplex(z, color = '#667eea', label = '') {
        const ctx = this.ctx;
        const x = this.centerX + z.real * this.scale;
        const y = this.centerY - z.imag * this.scale;

        // Vector arrow
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.lineWidth = 2;
        
        // Line from origin
        ctx.beginPath();
        ctx.moveTo(this.centerX, this.centerY);
        ctx.lineTo(x, y);
        ctx.stroke();

        // Arrowhead
        const angle = Math.atan2(-(y - this.centerY), x - this.centerX);
        const arrowLength = 12;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(
            x - arrowLength * Math.cos(angle - Math.PI / 6),
            y - arrowLength * Math.sin(angle - Math.PI / 6)
        );
        ctx.lineTo(
            x - arrowLength * Math.cos(angle + Math.PI / 6),
            y - arrowLength * Math.sin(angle + Math.PI / 6)
        );
        ctx.closePath();
        ctx.fill();

        // Point at tip
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, 2 * Math.PI);
        ctx.fill();

        // Label
        if (label) {
            ctx.fillStyle = color;
            ctx.font = '16px Arial';
            ctx.fillText(label, x + 10, y - 10);
        }
    }

    // Draw angle arc
    drawAngle(z, color = '#f59e0b') {
        const ctx = this.ctx;
        const angle = z.argument;
        const radius = 40;

        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(this.centerX, this.centerY, radius, 0, -angle, angle < 0);
        ctx.stroke();

        // Angle label
        ctx.fillStyle = color;
        ctx.font = '14px Arial';
        const labelAngle = -angle / 2;
        const labelX = this.centerX + (radius + 15) * Math.cos(labelAngle);
        const labelY = this.centerY - (radius + 15) * Math.sin(labelAngle);
        ctx.fillText('θ', labelX, labelY);
    }

    // Draw modulus line
    drawModulus(z, color = '#10b981') {
        const ctx = this.ctx;
        const x = this.centerX + z.real * this.scale;
        const y = this.centerY - z.imag * this.scale;

        // Dashed line showing modulus
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        
        // From point to real axis (showing imaginary component)
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, this.centerY);
        ctx.stroke();
        
        // From origin to real axis projection (showing real component)
        ctx.beginPath();
        ctx.moveTo(this.centerX, this.centerY);
        ctx.lineTo(x, this.centerY);
        ctx.stroke();
        
        ctx.setLineDash([]);

        // Labels
        ctx.fillStyle = color;
        ctx.font = '12px Arial';
        ctx.fillText('a', this.centerX + (x - this.centerX) / 2, this.centerY + 15);
        ctx.fillText('bi', x + 5, this.centerY - (this.centerY - y) / 2);
    }

    // Compute and display roots of unity
    drawRootsOfUnity(n, color = '#8b5cf6') {
        this.drawAxes();
        
        for (let k = 0; k < n; k++) {
            const angle = 2 * Math.PI * k / n;
            const z = ComplexNumber.fromPolar(1, angle);
            this.drawComplex(z, color, `ω${k}`);
        }

        // Draw connecting polygon
        const ctx = this.ctx;
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.globalAlpha = 0.3;
        ctx.beginPath();
        
        for (let k = 0; k <= n; k++) {
            const angle = 2 * Math.PI * k / n;
            const x = this.centerX + this.scale * Math.cos(angle);
            const y = this.centerY - this.scale * Math.sin(angle);
            if (k === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.globalAlpha = 1.0;
    }
}
