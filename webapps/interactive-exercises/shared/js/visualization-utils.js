/**
 * Visualization Utilities
 * Reusable functions for creating quantum visualizations
 */

const VisualizationUtils = {
    /**
     * Create a probability bar chart
     * @param {string} containerId - ID of container element
     * @param {number} prob0 - Probability of |0⟩
     * @param {number} prob1 - Probability of |1⟩
     */
    createProbabilityBars(containerId, prob0, prob1) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const percent0 = (prob0 * 100).toFixed(1);
        const percent1 = (prob1 * 100).toFixed(1);

        container.innerHTML = `
            <div class="probability-bars">
                <div class="prob-bar-wrapper">
                    <div class="prob-bar prob-bar-0" style="width: ${percent0}%">
                        <span class="prob-label">|0⟩: ${percent0}%</span>
                    </div>
                </div>
                <div class="prob-bar-wrapper">
                    <div class="prob-bar prob-bar-1" style="width: ${percent1}%">
                        <span class="prob-label">|1⟩: ${percent1}%</span>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Update a progress bar
     * @param {string} elementId - ID of progress bar fill element
     * @param {number} percentage - Percentage (0-100)
     */
    updateProgressBar(elementId, percentage) {
        const element = document.getElementById(elementId);
        if (element) {
            element.style.width = `${Math.min(100, Math.max(0, percentage))}%`;
        }
    },

    /**
     * Show feedback message
     * @param {string} containerId - ID of feedback container
     * @param {string} message - Message to display
     * @param {string} type - Type: 'success', 'error', 'info', 'warning'
     */
    showFeedback(containerId, message, type = 'info') {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.className = `feedback-box ${type} show`;
        container.innerHTML = message;
        container.style.display = 'block';
    },

    /**
     * Hide feedback message
     * @param {string} containerId - ID of feedback container
     */
    hideFeedback(containerId) {
        const container = document.getElementById(containerId);
        if (container) {
            container.classList.remove('show');
            setTimeout(() => {
                container.style.display = 'none';
            }, 300);
        }
    },

    /**
     * Create a state visualizer box
     * @param {string} state - State label (e.g., '0', '1', '+')
     * @param {string} cssClass - Additional CSS class
     * @returns {HTMLElement}
     */
    createStateBox(state, cssClass = '') {
        const box = document.createElement('div');
        box.className = `state-box ${cssClass}`;
        box.textContent = `|${state}⟩`;
        return box;
    },

    /**
     * Animate element with CSS class
     * @param {string} elementId - ID of element to animate
     * @param {string} animationClass - Animation class name
     * @param {number} duration - Duration in ms
     */
    animateElement(elementId, animationClass, duration = 300) {
        const element = document.getElementById(elementId);
        if (!element) return;

        element.classList.add(animationClass);
        setTimeout(() => {
            element.classList.remove(animationClass);
        }, duration);
    },

    /**
     * Format number for display
     * @param {number} value - Number to format
     * @param {number} decimals - Number of decimal places
     * @returns {string}
     */
    formatNumber(value, decimals = 2) {
        return value.toFixed(decimals);
    },

    /**
     * Create a statistical chart
     * @param {string} containerId - Container ID
     * @param {Object} data - Data object with counts
     */
    createStatChart(containerId, data) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const total = Object.values(data).reduce((sum, val) => sum + val, 0);
        
        let html = '<div class="stat-chart">';
        for (const [key, value] of Object.entries(data)) {
            const percentage = total > 0 ? (value / total * 100).toFixed(1) : 0;
            html += `
                <div class="stat-row">
                    <span class="stat-key">|${key}⟩</span>
                    <div class="stat-bar-container">
                        <div class="stat-bar" style="width: ${percentage}%"></div>
                    </div>
                    <span class="stat-value">${value} (${percentage}%)</span>
                </div>
            `;
        }
        html += '</div>';
        
        container.innerHTML = html;
    },

    /**
     * Add loading spinner to element
     * @param {string} elementId - Element ID
     */
    showLoading(elementId) {
        const element = document.getElementById(elementId);
        if (element) {
            element.innerHTML = '<div class="loading-spinner"><i class="fas fa-spinner fa-spin"></i> Loading...</div>';
        }
    },

    /**
     * Remove loading spinner
     * @param {string} elementId - Element ID
     */
    hideLoading(elementId) {
        const element = document.getElementById(elementId);
        if (element) {
            const spinner = element.querySelector('.loading-spinner');
            if (spinner) spinner.remove();
        }
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = VisualizationUtils;
}
