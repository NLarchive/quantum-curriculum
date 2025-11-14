export function evaluatePulse({ target, value1, value2 }) {
    const error1 = Math.abs(value1 - target.value1);
    const error2 = Math.abs(value2 - target.value2);
    const baseAccuracy = Math.max(0, 100 - ((error1 * 20) + (error2 * 20)));
    const accuracy = Number(baseAccuracy.toFixed(0));
    
    let points = Math.max(15, Math.round(accuracy / 4));
    let message = '⚠️ Field parameters do not match the target. Recalibrate.';
    let variant = 'warning';
    let perfect = false;
    let streakBroken = accuracy < 60;

    if (error1 < 0.25 && error2 < 0.25) {
        points += 35;
        message = '✅ Perfect electromagnetic alignment! Fields synchronized.';
        variant = 'success';
        perfect = true;
        streakBroken = false;
    } else if (error1 < 0.6 && error2 < 0.6) {
        message = '👍 Good field approximation! Adjust one parameter for precision.';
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
