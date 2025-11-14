/**
 * Quantum Gates & Circuits Exercise - Main Controller
 * Orchestrates the three main exercise sections
 */

class QuantumGatesMainController {
    constructor() {
        this.singleQubitController = null;
        this.multiQubitController = null;
        this.circuitBuilderController = null;

        this.initializeControllers();
        this.setupNavigation();
        this.showWelcomeMessage();
    }

    async initializeControllers() {
        try {
            // Load shared modules first
            await this.loadSharedModules();

            // Initialize exercise controllers
            this.singleQubitController = new SingleQubitGatesController();
            this.multiQubitController = new MultiQubitGatesController();
            this.circuitBuilderController = new CircuitBuilderController();

            console.log('Quantum Gates exercise controllers initialized successfully');
        } catch (error) {
            console.error('Failed to initialize controllers:', error);
            this.showError('Failed to initialize the exercise. Please refresh the page.');
        }
    }

    async loadSharedModules() {
        // Load shared utilities - these should be available globally
        // In a real implementation, these would be loaded as modules
        if (typeof quantumState === 'undefined') {
            console.warn('Shared quantum-state module not loaded');
        }
        if (typeof visualizationUtils === 'undefined') {
            console.warn('Shared visualization-utils module not loaded');
        }
        if (typeof animationController === 'undefined') {
            console.warn('Shared animation-controller module not loaded');
        }
    }

    setupNavigation() {
        // Add smooth scrolling to exercise sections
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Add keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown' || e.key === 'PageDown') {
                e.preventDefault();
                this.scrollToNextSection();
            } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
                e.preventDefault();
                this.scrollToPreviousSection();
            }
        });
    }

    scrollToNextSection() {
        const sections = document.querySelectorAll('.card');
        const currentScroll = window.pageYOffset;
        const windowHeight = window.innerHeight;

        for (let i = 0; i < sections.length; i++) {
            const sectionTop = sections[i].offsetTop;
            if (sectionTop > currentScroll + windowHeight * 0.5) {
                sections[i].scrollIntoView({ behavior: 'smooth', block: 'start' });
                break;
            }
        }
    }

    scrollToPreviousSection() {
        const sections = document.querySelectorAll('.card');
        const currentScroll = window.pageYOffset;

        for (let i = sections.length - 1; i >= 0; i--) {
            const sectionTop = sections[i].offsetTop;
            if (sectionTop < currentScroll - 100) {
                sections[i].scrollIntoView({ behavior: 'smooth', block: 'start' });
                break;
            }
        }
    }

    showWelcomeMessage() {
        setTimeout(() => {
            this.showFeedback(
                'Welcome to Quantum Gates & Circuits! Explore single-qubit operations, multi-qubit entanglement, and circuit construction.',
                'info'
            );
        }, 1000);
    }

    showFeedback(message, type = 'info') {
        const feedbackBox = document.getElementById('feedback-box');
        if (!feedbackBox) return;

        feedbackBox.textContent = message;
        feedbackBox.className = `feedback-box ${type} show`;

        setTimeout(() => {
            feedbackBox.classList.remove('show');
        }, 5000);
    }

    showError(message) {
        this.showFeedback(message, 'error');
    }

    // Utility methods for complex number operations
    static complexAdd(a, b) {
        return [a[0] + b[0], a[1] + b[1]];
    }

    static complexMultiply(a, b) {
        const a_real = Array.isArray(a) ? a[0] : a;
        const a_imag = Array.isArray(a) ? a[1] : 0;
        const b_real = Array.isArray(b) ? b[0] : b;
        const b_imag = Array.isArray(b) ? b[1] : 0;

        return [
            a_real * b_real - a_imag * b_imag,
            a_real * b_imag + a_imag * b_real
        ];
    }

    static formatComplexNumber(real, imag, precision = 3) {
        const r = Math.abs(real) < Math.pow(10, -precision) ? 0 : real.toFixed(precision);
        const i = Math.abs(imag) < Math.pow(10, -precision) ? 0 : imag.toFixed(precision);

        if (Math.abs(r) < Math.pow(10, -precision) && Math.abs(i) < Math.pow(10, -precision)) return '0';
        if (Math.abs(r) < Math.pow(10, -precision)) return i === '1' ? 'i' : i === '-1' ? '-i' : `${i}i`;
        if (Math.abs(i) < Math.pow(10, -precision)) return r;
        if (i === '1') return `${r} + i`;
        if (i === '-1') return `${r} - i`;
        return i.startsWith('-') ? `${r} - ${i.substring(1)}i` : `${r} + ${i}i`;
    }

    // Method to get current state from any controller
    getCurrentStates() {
        return {
            singleQubit: this.singleQubitController ? this.singleQubitController.getCurrentState() : null,
            multiQubit: this.multiQubitController ? this.multiQubitController.getJointState() : null,
            circuit: this.circuitBuilderController ? this.circuitBuilderController.getCurrentState() : null
        };
    }

    // Method to reset all exercises
    resetAllExercises() {
        if (this.singleQubitController) {
            this.singleQubitController.resetState();
        }
        if (this.multiQubitController) {
            this.multiQubitController.resetStates();
        }
        if (this.circuitBuilderController) {
            this.circuitBuilderController.clearCircuit();
        }
        this.showFeedback('All exercises reset', 'success');
    }
}

// Global feedback function for use by controllers
function showGlobalFeedback(message, type = 'info') {
    const feedbackBox = document.getElementById('feedback-box');
    if (!feedbackBox) return;

    feedbackBox.textContent = message;
    feedbackBox.className = `feedback-box ${type} show`;

    setTimeout(() => {
        feedbackBox.classList.remove('show');
    }, 3000);
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Load shared modules first
    const loadSharedModules = async () => {
        const modules = [
            'shared/quantum-state.js',
            'shared/visualization-utils.js',
            'shared/animation-controller.js',
            'shared/measurement-simulator.js',
            'shared/quiz-interaction.js',
            'shared/common.css'
        ];

        for (const module of modules) {
            try {
                if (module.endsWith('.js')) {
                    const script = document.createElement('script');
                    script.src = module;
                    script.async = false; // Load synchronously to ensure dependencies
                    document.head.appendChild(script);

                    // Wait for script to load
                    await new Promise((resolve, reject) => {
                        script.onload = resolve;
                        script.onerror = reject;
                    });
                } else if (module.endsWith('.css')) {
                    const link = document.createElement('link');
                    link.rel = 'stylesheet';
                    link.href = module;
                    document.head.appendChild(link);
                }
            } catch (error) {
                console.warn(`Failed to load ${module}:`, error);
            }
        }
    };

    // Load shared modules and then initialize main controller
    loadSharedModules().then(() => {
        window.quantumGatesApp = new QuantumGatesMainController();
    }).catch(error => {
        console.error('Failed to load shared modules:', error);
        // Initialize without shared modules
        window.quantumGatesApp = new QuantumGatesMainController();
    });
});

// Handle window resize for responsive design
window.addEventListener('resize', () => {
    // Re-render circuit if controller exists
    if (window.quantumGatesApp && window.quantumGatesApp.circuitBuilderController) {
        window.quantumGatesApp.circuitBuilderController.renderCircuit();
    }
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = QuantumGatesMainController;
}
