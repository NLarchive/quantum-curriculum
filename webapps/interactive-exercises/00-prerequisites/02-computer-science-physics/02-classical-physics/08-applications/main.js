import { GameState } from './modules/state.js';
import { generateTarget } from './modules/target.js';
import { evaluatePulse } from './modules/scoring.js';
import {
    getDomRefs,
    renderTarget,
    updateSliderDisplays,
    updateStats,
    renderHistory,
    setFeedback,
    setActiveShape,
    getActiveShape
} from './modules/ui.js';

const dom = getDomRefs();
const gameState = new GameState();

function loadTarget() {
    const target = generateTarget();
    gameState.setTarget(target);
    renderTarget(dom, target);
    setFeedback(dom, { message: '🎯 New resonance target prepared. Tune your controls.', variant: 'info' });
}

function handleDeploy() {
    const attempt = evaluatePulse({
        target: gameState.currentTarget,
        frequency: parseFloat(dom.frequencySlider.value),
        amplitude: parseFloat(dom.fieldSlider.value),
        shape: getActiveShape(dom)
    });

    gameState.applyAttempt(attempt);
    updateSliderDisplays(dom);
    updateStats(dom, gameState);
    renderHistory(dom, gameState.history);
    setFeedback(dom, { message: attempt.message, variant: attempt.variant });
}

function bindControls() {
    dom.frequencySlider.addEventListener('input', () => updateSliderDisplays(dom));
    dom.fieldSlider.addEventListener('input', () => updateSliderDisplays(dom));
    dom.shapeButtons.forEach(button => button.addEventListener('click', (event) => setActiveShape(dom, event.currentTarget)));
    dom.deployButton.addEventListener('click', handleDeploy);
    dom.nextTarget.addEventListener('click', () => {
        loadTarget();
    });
}

function init() {
    updateSliderDisplays(dom);
    updateStats(dom, gameState);
    renderHistory(dom, gameState.history);
    bindControls();
    loadTarget();
}

init();