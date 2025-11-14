import { GameState } from './modules/state.js';
import { generateTarget } from './modules/target.js';
import { evaluatePulse } from './modules/scoring.js';
import {
    getDomRefs,
    renderTarget,
    updateSliderDisplays,
    updateStats,
    renderHistory,
    setFeedback
} from './modules/ui.js';

const dom = getDomRefs();
const gameState = new GameState();

function loadTarget() {
    const target = generateTarget();
    gameState.setTarget(target);
    renderTarget(dom, target);
    setFeedback(dom, { message: '🌌 Quantum-classical scenario loaded. Correlate the values.', variant: 'info' });
}

function handleDeploy() {
    const attempt = evaluatePulse({
        target: gameState.currentTarget,
        value1: parseFloat(dom.value1Slider.value),
        value2: parseFloat(dom.value2Slider.value)
    });

    gameState.applyAttempt(attempt);
    updateSliderDisplays(dom);
    updateStats(dom, gameState);
    renderHistory(dom, gameState.history);
    setFeedback(dom, { message: attempt.message, variant: attempt.variant });
}

function bindControls() {
    dom.value1Slider.addEventListener('input', () => updateSliderDisplays(dom));
    dom.value2Slider.addEventListener('input', () => updateSliderDisplays(dom));
    dom.deployButton.addEventListener('click', handleDeploy);
    dom.nextTarget.addEventListener('click', loadTarget);
}

function init() {
    updateSliderDisplays(dom);
    updateStats(dom, gameState);
    renderHistory(dom, gameState.history);
    bindControls();
    loadTarget();
}

init();
