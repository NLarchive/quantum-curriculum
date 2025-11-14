export function evaluatePulse({ target, value1, value2 }) {
    const error1 = Math.abs(value1 - target.value1);
    const error2 = Math.abs(value2 - target.value2);
    const baseAccuracy = Math.max(0, 100 - ((error1 * 20) + (error2 * 20)));
    const accuracy = Number(baseAccuracy.toFixed(0));
    
    let points = Math.max(15, Math.round(accuracy / 4));
    let message = '⚠️ Try to match the target values more precisely.';
    let variant = 'warning';
    let perfect = false;
    let streakBroken = accuracy < 60;

    if (error1 < 0.3 && error2 < 0.3) {
        points += 35;
        message = '✅ Perfect balance! You've matched the classical system exactly.';
        variant = 'success';
        perfect = true;
        streakBroken = false;
    } else if (error1 < 0.7 && error2 < 0.7) {
        message = '👍 Good approximation! Fine-tune one of the values for mastery.';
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
