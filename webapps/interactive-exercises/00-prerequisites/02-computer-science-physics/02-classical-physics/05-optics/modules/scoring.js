export function evaluatePulse({ target, value1, value2 }) {
    const error1 = Math.abs(value1 - target.value1);
    const error2 = Math.abs(value2 - target.value2);
    const baseAccuracy = Math.max(0, 100 - ((error1 * 18) + (error2 * 22)));
    const accuracy = Number(baseAccuracy.toFixed(0));
    
    let points = Math.max(15, Math.round(accuracy / 4));
    let message = '⚠️ Optical parameters off target. Realign.';
    let variant = 'warning';
    let perfect = false;
    let streakBroken = accuracy < 60;

    if (error1 < 0.4 && error2 < 0.3) {
        points += 35;
        message = '✅ Perfect optical alignment! Light path optimized.';
        variant = 'success';
        perfect = true;
        streakBroken = false;
    } else if (error1 < 0.9 && error2 < 0.7) {
        message = '👍 Good optical match! Tweak one parameter for mastery.';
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
