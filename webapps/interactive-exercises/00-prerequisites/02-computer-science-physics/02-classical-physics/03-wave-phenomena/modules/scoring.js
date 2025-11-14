export function evaluatePulse({ target, value1, value2 }) {
    const error1 = Math.abs(value1 - target.value1);
    const error2 = Math.abs(value2 - target.value2);
    const baseAccuracy = Math.max(0, 100 - ((error1 * 20) + (error2 * 20)));
    const accuracy = Number(baseAccuracy.toFixed(0));
    
    let points = Math.max(15, Math.round(accuracy / 4));
    let message = '⚠️ Wave parameters do not align. Recalculate.';
    let variant = 'warning';
    let perfect = false;
    let streakBroken = accuracy < 60;

    if (error1 < 0.4 && error2 < 0.3) {
        points += 35;
        message = '✅ Perfect wave alignment! Interference pattern locked.';
        variant = 'success';
        perfect = true;
        streakBroken = false;
    } else if (error1 < 0.8 && error2 < 0.6) {
        message = '👍 Close interference match! Refine one parameter.';
        variant = 'info';
        streakBroken = false;
    }

    return {
        value1,
        value2,
        accuracy,
        points,
        message,
        variant,
        perfect,
        streakBroken
    };
}
