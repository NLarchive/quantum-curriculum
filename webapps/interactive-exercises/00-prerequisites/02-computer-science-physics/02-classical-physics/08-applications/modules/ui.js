function $(selector) {
    return document.querySelector(selector);
}

export function getDomRefs() {
    return {
        frequencySlider: $('#frequency-slider'),
        fieldSlider: $('#field-slider'),
        frequencyValue: $('#frequency-value'),
        fieldValue: $('#field-value'),
        targetFreq: $('#target-frequency'),
        targetAmp: $('#target-amplitude'),
        insightText: $('#insight-text'),
        feedback: $('#feedback'),
        points: $('#points'),
        streak: $('#streak'),
        level: $('#level'),
        accuracy: $('#accuracy'),
        history: $('#pulse-history'),
        shapeButtons: document.querySelectorAll('.shape-btn'),
        deployButton: $('#deploy-btn'),
        nextTarget: $('#next-target')
    };
}

export function renderTarget(dom, target) {
    dom.targetFreq.textContent = target.frequency.toFixed(2);
    dom.targetAmp.textContent = target.amplitude.toFixed(2);
    dom.insightText.textContent = target.insight;
}

export function updateSliderDisplays(dom) {
    dom.frequencyValue.textContent = parseFloat(dom.frequencySlider.value).toFixed(2);
    dom.fieldValue.textContent = parseFloat(dom.fieldSlider.value).toFixed(2);
}

export function updateStats(dom, state) {
    dom.points.textContent = state.points;
    dom.streak.textContent = state.streak;
    dom.level.textContent = state.level;
    dom.accuracy.textContent = `${state.averageAccuracy.toFixed(0)}%`;
}

export function renderHistory(dom, history) {
    dom.history.innerHTML = history
        .map(item => `<li>Round ${item.round}: ${item.frequency.toFixed(2)}GHz • ${item.amplitude.toFixed(2)}mT • ${item.accuracy}%</li>`)
        .join('');
}

export function setFeedback(dom, { message, variant }) {
    dom.feedback.textContent = message;
    dom.feedback.className = `feedback ${variant}`;
}

export function setActiveShape(dom, button) {
    dom.shapeButtons.forEach(btn => btn.classList.toggle('active', btn === button));
}

export function getActiveShape(dom) {
    const active = document.querySelector('.shape-btn.active');
    return active ? active.dataset.shape : 'gaussian';
}
