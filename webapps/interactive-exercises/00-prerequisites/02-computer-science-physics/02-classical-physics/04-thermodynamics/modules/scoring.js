export function evaluatePulse({ target, value1, value2 }) {
    const error1 = Math.abs(value1 - target.value1);
    const error2 = Math.abs(value2 - target.value2);
    const baseAccuracy = Math.max(0, 100 - ((error1 * 18) + (error2 * 18)));
    const accuracy = Number(baseAccuracy.toFixed(0));
    
    let points = Math.max(15, Math.round(accuracy / 4));
    let message = '⚠️ Thermodynamic parameters misaligned. Recalculate.';
    let variant = 'warning';
    let perfect = false;
    let streakBroken = accuracy < 60;

    if (error1 < 0.5 && error2 < 0.35) {
        points += 35;
        message = '✅ Perfect thermodynamic balance! System in equilibrium.';
        variant = 'success';
        perfect = true;
        streakBroken = false;
    } else if (error1 < 1 && error2 < 0.7) {
        message = '👍 Good thermodynamic approximation! Fine-tune for precision.';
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
