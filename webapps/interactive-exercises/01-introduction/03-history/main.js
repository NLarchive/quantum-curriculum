/**
 * History of Quantum Computing - Main Entry Point
 * Coordinates timeline interactions and quiz functionality
 */

// This file serves as the entry point for the history page
// The actual quiz functionality is in history-quiz.js

document.addEventListener('DOMContentLoaded', function() {
    console.log('History of Quantum Computing page loaded');
    
    // Add smooth scroll behavior for timeline
    enhanceTimelineInteractions();
    
    // Add hover effects to milestone cards
    enhanceMilestoneCards();
});

/**
 * Enhance timeline interactions
 */
function enhanceTimelineInteractions() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    // Add intersection observer for fade-in animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    timelineItems.forEach((item, index) => {
        // Initial state for animation
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = `all 0.6s ease ${index * 0.1}s`;
        
        observer.observe(item);
    });
}

/**
 * Enhance milestone cards
 */
function enhanceMilestoneCards() {
    const milestoneCards = document.querySelectorAll('.milestone-card');
    
    milestoneCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px)';
            this.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
            this.style.boxShadow = 'none';
        });
        
        // Add transition
        card.style.transition = 'all 0.3s ease';
    });
}
