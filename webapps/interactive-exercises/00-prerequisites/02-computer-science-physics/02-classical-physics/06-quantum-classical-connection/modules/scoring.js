export function evaluatePulse({ target, value1, value2 }) {
    const error1 = Math.abs(value1 - target.value1);
    const error2 = Math.abs(value2 - target.value2);
    const baseAccuracy = Math.max(0, 100 - ((error1 * 22) + (error2 * 22)));
    const accuracy = Number(baseAccuracy.toFixed(0));
    
    let points = Math.max(15, Math.round(accuracy / 4));
    let message = '⚠️ Quantum-classical parameters misaligned. Recalculate.';
    let variant = 'warning';
    let perfect = false;
    let streakBroken = accuracy < 60;

    if (error1 < 0.35 && error2 < 0.25) {
        points += 35;
        message = '✅ Perfect quantum-classical bridge! Both pictures aligned.';
        variant = 'success';
        perfect = true;
        streakBroken = false;
    } else if (error1 < 0.8 && error2 < 0.6) {
        message = '👍 Good bridge correlation! Refine for exact match.';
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
