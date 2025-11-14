/**
 * Vector Controller
 * Manages vector operations and visualizations
 */

class VectorController {
    constructor() {
        this.vector = { x: 3, y: 4 };
        this.canvas = null;
        this.ctx = null;
    }

    /**
     * Set canvas for drawing
     */
    setCanvas(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.drawGrid();
    }

    /**
     * Draw grid background
     */
    drawGrid() {
        const width = this.canvas.width;
        const height = this.canvas.height;
        const centerX = width / 2;
        const centerY = height / 2;
        const gridSize = 20;

        this.ctx.strokeStyle = '#e0e0e0';
        this.ctx.lineWidth = 1;

        // Vertical grid lines
        for (let x = 0; x < width; x += gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, height);
            this.ctx.stroke();
        }

        // Horizontal grid lines
        for (let y = 0; y < height; y += gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(width, y);
            this.ctx.stroke();
        }

        // Axes
        this.ctx.strokeStyle = '#333';
        this.ctx.lineWidth = 2;

        // X-axis
        this.ctx.beginPath();
        this.ctx.moveTo(0, centerY);
        this.ctx.lineTo(width, centerY);
        this.ctx.stroke();

        // Y-axis
        this.ctx.beginPath();
        this.ctx.moveTo(centerX, 0);
        this.ctx.lineTo(centerX, height);
        this.ctx.stroke();

        // Axis labels
        this.ctx.fillStyle = '#333';
        this.ctx.font = '12px Arial';
        this.ctx.fillText('X', width - 20, centerY - 10);
        this.ctx.fillText('Y', centerX + 10, 20);
    }

    /**
     * Draw vector on canvas
     */
    drawVector(x, y, color = '#667eea', label = 'v') {
        const width = this.canvas.width;
        const height = this.canvas.height;
        const centerX = width / 2;
        const centerY = height / 2;
        const scale = 30; // pixels per unit

        const endX = centerX + x * scale;
        const endY = centerY - y * scale; // Flip Y for standard math coordinates

        // Draw vector line
        this.ctx.strokeStyle = color;
        this.ctx.lineWidth = 3;
        this.ctx.beginPath();
        this.ctx.moveTo(centerX, centerY);
        this.ctx.lineTo(endX, endY);
        this.ctx.stroke();

        // Draw arrowhead
        this.drawArrow(centerX, centerY, endX, endY, color);

        // Draw vector label
        this.ctx.fillStyle = color;
        this.ctx.font = 'bold 14px Arial';
        this.ctx.fillText(label, endX + 10, endY - 10);

        // Draw components (dotted lines)
        this.ctx.strokeStyle = 'rgba(102, 126, 234, 0.3)';
        this.ctx.setLineDash([5, 5]);
        this.ctx.beginPath();
        this.ctx.moveTo(centerX, centerY);
        this.ctx.lineTo(endX, centerY);
        this.ctx.stroke();
        this.ctx.beginPath();
        this.ctx.moveTo(endX, centerY);
        this.ctx.lineTo(endX, endY);
        this.ctx.stroke();
        this.ctx.setLineDash([]);
    }

    /**
     * Draw arrow head
     */
    drawArrow(fromX, fromY, toX, toY, color) {
        const headlen = 15;
        const angle = Math.atan2(toY - fromY, toX - fromX);

        // Draw arrow head
        this.ctx.fillStyle = color;
        this.ctx.beginPath();
        this.ctx.moveTo(toX, toY);
        this.ctx.lineTo(toX - headlen * Math.cos(angle - Math.PI / 6), toY - headlen * Math.sin(angle - Math.PI / 6));
        this.ctx.lineTo(toX - headlen * Math.cos(angle + Math.PI / 6), toY - headlen * Math.sin(angle + Math.PI / 6));
        this.ctx.closePath();
        this.ctx.fill();
    }

    /**
     * Calculate magnitude
     */
    getMagnitude(x, y) {
        return Math.sqrt(x * x + y * y);
    }

    /**
     * Calculate angle in degrees
     */
    getAngle(x, y) {
        return Math.atan2(y, x) * (180 / Math.PI);
    }

    /**
     * Get unit vector
     */
    getUnitVector(x, y) {
        const mag = this.getMagnitude(x, y);
        return {
            x: mag === 0 ? 0 : x / mag,
            y: mag === 0 ? 0 : y / mag
        };
    }

    /**
     * Add two vectors
     */
    addVectors(v1, v2) {
        return {
            x: v1.x + v2.x,
            y: v1.y + v2.y
        };
    }

    /**
     * Subtract two vectors
     */
    subtractVectors(v1, v2) {
        return {
            x: v1.x - v2.x,
            y: v1.y - v2.y
        };
    }

    /**
     * Compute dot product
     */
    dotProduct(v1, v2) {
        return v1.x * v2.x + v1.y * v2.y;
    }

    /**
     * Compute cross product (returns scalar in 2D)
     */
    crossProduct(v1, v2) {
        return v1.x * v2.y - v1.y * v2.x;
    }

    /**
     * Check if vectors are orthogonal
     */
    areOrthogonal(v1, v2) {
        return Math.abs(this.dotProduct(v1, v2)) < 0.0001;
    }

    /**
     * Check if vectors are parallel
     */
    areParallel(v1, v2) {
        return Math.abs(this.crossProduct(v1, v2)) < 0.0001;
    }
}
