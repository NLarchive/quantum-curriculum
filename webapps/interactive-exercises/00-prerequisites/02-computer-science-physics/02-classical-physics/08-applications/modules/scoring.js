const SHAPE_BONUS = {
    gaussian: 1.15,
    square: 1,
    sinc: 1.25
};

function getShapeBonus(shape) {
    return SHAPE_BONUS[shape] || 1;
}

export function evaluatePulse({ target, frequency, amplitude, shape }) {
    const freqError = Math.abs(frequency - target.frequency);
    const ampError = Math.abs(amplitude - target.amplitude);
    const baseAccuracy = Math.max(0, 100 - ((freqError * 30) + (ampError * 25)));
    const accuracy = Number(baseAccuracy.toFixed(0));
    const shapeBonus = getShapeBonus(shape);
    let points = Math.max(15, Math.round((accuracy / 4) * shapeBonus));
    let message = '⚠️ Off target. Reflect on resonance conditions and retry.';
    let variant = 'warning';
    let perfect = false;
    let streakBroken = accuracy < 60;

    if (freqError < 0.25 && ampError < 0.2) {
        points += 35;
        message = '✅ Resonance locked! Maximum energy transfer.';
        variant = 'success';
        perfect = true;
        streakBroken = false;
    } else if (freqError < 0.6 && ampError < 0.4) {
        message = '👍 Close match! Nudge the amplitude for optimal coupling.';
        variant = 'info';
        streakBroken = false;
    }

    return {
        frequency,
        amplitude,
        accuracy,
        points,
        message,
        variant,
        perfect,
        streakBroken
    };
}
