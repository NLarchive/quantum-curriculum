function $(selector) {
    return document.querySelector(selector);
}

export function getDomRefs() {
    return {
        value1Slider: $('#value1-slider'),
        value2Slider: $('#value2-slider'),
        value1Display: $('#value1-display'),
        value2Display: $('#value2-display'),
        targetValue1: $('#target-value1'),
        targetValue2: $('#target-value2'),
        scenarioLabel: $('#scenario-label'),
        property1Label: $('#property1-label'),
        property2Label: $('#property2-label'),
        insightText: $('#insight-text'),
        feedback: $('#feedback'),
        points: $('#points'),
        streak: $('#streak'),
        level: $('#level'),
        accuracy: $('#accuracy'),
        history: $('#pulse-history'),
        deployButton: $('#deploy-btn'),
        nextTarget: $('#next-target')
    };
}

export function renderTarget(dom, target) {
    dom.scenarioLabel.textContent = target.scenario;
    dom.property1Label.textContent = target.property1;
    dom.property2Label.textContent = target.property2;
    dom.targetValue1.textContent = target.value1.toFixed(2);
    dom.targetValue2.textContent = target.value2.toFixed(2);
    dom.insightText.textContent = target.insight;
}

export function updateSliderDisplays(dom) {
    dom.value1Display.textContent = parseFloat(dom.value1Slider.value).toFixed(2);
    dom.value2Display.textContent = parseFloat(dom.value2Slider.value).toFixed(2);
}

export function updateStats(dom, state) {
    dom.points.textContent = state.points;
    dom.streak.textContent = state.streak;
    dom.level.textContent = state.level;
    dom.accuracy.textContent = `${state.averageAccuracy.toFixed(0)}%`;
}

export function renderHistory(dom, history) {
    dom.history.innerHTML = history
        .map(item => `<li>Round ${item.round}: ${item.value1.toFixed(2)} • ${item.value2.toFixed(2)} • ${item.accuracy}%</li>`)
        .join('');
}

export function setFeedback(dom, { message, variant }) {
    dom.feedback.textContent = message;
    dom.feedback.className = `feedback ${variant}`;
}
