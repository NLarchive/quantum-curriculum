/**
 * Animation Controller
 * Manages complex animations and transitions for quantum state visualizations
 */

class AnimationController {
    constructor() {
        this.activeAnimations = new Map();
        this.requestId = null;
    }

    /**
     * Animate state transition between two quantum states
     * @param {string} elementId - Target element
     * @param {Object} fromState - Initial state {alpha, beta}
     * @param {Object} toState - Final state {alpha, beta}
     * @param {number} duration - Duration in ms
     * @param {Function} onUpdate - Callback during animation
     * @param {Function} onComplete - Callback when complete
     */
    animateStateTransition(elementId, fromState, toState, duration = 1000, onUpdate = null, onComplete = null) {
        const startTime = performance.now();
        const element = document.getElementById(elementId);

        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function (ease-in-out)
            const eased = progress < 0.5
                ? 2 * progress * progress
                : 1 - Math.pow(-2 * progress + 2, 2) / 2;

            // Interpolate state
            const currentAlpha = fromState.alpha + (toState.alpha - fromState.alpha) * eased;
            const currentBeta = fromState.beta + (toState.beta - fromState.beta) * eased;

            if (onUpdate) {
                onUpdate({ alpha: currentAlpha, beta: currentBeta }, progress);
            }

            if (progress < 1) {
                this.requestId = requestAnimationFrame(animate);
            } else {
                if (onComplete) {
                    onComplete();
                }
                this.activeAnimations.delete(elementId);
            }
        };

        // Cancel existing animation on this element
        if (this.activeAnimations.has(elementId)) {
            cancelAnimationFrame(this.activeAnimations.get(elementId));
        }

        this.requestId = requestAnimationFrame(animate);
        this.activeAnimations.set(elementId, this.requestId);
    }

    /**
     * Pulse animation for attention
     * @param {string} elementId 
     * @param {number} count - Number of pulses
     * @param {number} duration - Duration of one pulse
     */
    pulse(elementId, count = 3, duration = 500) {
        const element = document.getElementById(elementId);
        if (!element) return;

        let pulseCount = 0;
        const doPulse = () => {
            element.style.transform = 'scale(1.1)';
            element.style.transition = `transform ${duration/2}ms ease-in-out`;
            
            setTimeout(() => {
                element.style.transform = 'scale(1)';
                pulseCount++;
                
                if (pulseCount < count) {
                    setTimeout(doPulse, duration/2);
                }
            }, duration/2);
        };

        doPulse();
    }

    /**
     * Fade between two elements
     * @param {string} fromId 
     * @param {string} toId 
     * @param {number} duration 
     */
    crossFade(fromId, toId, duration = 500) {
        const from = document.getElementById(fromId);
        const to = document.getElementById(toId);
        
        if (!from || !to) return;

        from.style.transition = `opacity ${duration}ms ease-in-out`;
        to.style.transition = `opacity ${duration}ms ease-in-out`;
        
        from.style.opacity = '0';
        to.style.opacity = '1';
    }

    /**
     * Slide element in/out
     * @param {string} elementId 
     * @param {string} direction - 'up', 'down', 'left', 'right'
     * @param {boolean} show - true to show, false to hide
     * @param {number} duration 
     */
    slide(elementId, direction = 'up', show = true, duration = 500) {
        const element = document.getElementById(elementId);
        if (!element) return;

        const transforms = {
            up: show ? 'translateY(0)' : 'translateY(20px)',
            down: show ? 'translateY(0)' : 'translateY(-20px)',
            left: show ? 'translateX(0)' : 'translateX(20px)',
            right: show ? 'translateX(0)' : 'translateX(-20px)'
        };

        element.style.transition = `transform ${duration}ms ease-in-out, opacity ${duration}ms ease-in-out`;
        element.style.transform = transforms[direction];
        element.style.opacity = show ? '1' : '0';
    }

    /**
     * Rotate element
     * @param {string} elementId 
     * @param {number} degrees 
     * @param {number} duration 
     */
    rotate(elementId, degrees, duration = 1000) {
        const element = document.getElementById(elementId);
        if (!element) return;

        element.style.transition = `transform ${duration}ms ease-in-out`;
        element.style.transform = `rotate(${degrees}deg)`;
    }

    /**
     * Number counter animation
     * @param {string} elementId 
     * @param {number} fromValue 
     * @param {number} toValue 
     * @param {number} duration 
     * @param {number} decimals 
     */
    countUp(elementId, fromValue, toValue, duration = 1000, decimals = 0) {
        const element = document.getElementById(elementId);
        if (!element) return;

        const startTime = performance.now();
        const range = toValue - fromValue;

        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const currentValue = fromValue + (range * progress);
            element.textContent = currentValue.toFixed(decimals);

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }

    /**
     * Stagger animation for multiple elements
     * @param {Array<string>} elementIds 
     * @param {string} animationClass 
     * @param {number} staggerDelay - Delay between each element
     */
    stagger(elementIds, animationClass, staggerDelay = 100) {
        elementIds.forEach((id, index) => {
            setTimeout(() => {
                const element = document.getElementById(id);
                if (element) {
                    element.classList.add(animationClass);
                }
            }, index * staggerDelay);
        });
    }

    /**
     * Shake animation for error/attention
     * @param {string} elementId 
     */
    shake(elementId) {
        const element = document.getElementById(elementId);
        if (!element) return;

        element.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            element.style.animation = '';
        }, 500);
    }

    /**
     * Cancel all active animations
     */
    cancelAll() {
        this.activeAnimations.forEach(animId => {
            cancelAnimationFrame(animId);
        });
        this.activeAnimations.clear();
    }

    /**
     * Cancel specific animation
     * @param {string} elementId 
     */
    cancel(elementId) {
        if (this.activeAnimations.has(elementId)) {
            cancelAnimationFrame(this.activeAnimations.get(elementId));
            this.activeAnimations.delete(elementId);
        }
    }
}

// Add shake animation to CSS if not already present
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AnimationController;
}
