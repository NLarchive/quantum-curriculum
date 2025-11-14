export const LEVEL_THRESHOLDS = [0, 100, 220, 360, 520];

export class GameState {
    constructor() {
        this.reset();
    }

    reset() {
        this.points = 0;
        this.streak = 0;
        this.level = 1;
        this.roundsPlayed = 0;
        this.averageAccuracy = 0;
        this.history = [];
        this.currentTarget = null;
    }

    setTarget(target) {
        this.currentTarget = target;
    }

    applyAttempt(attempt) {
        this.points += attempt.points;
        this.roundsPlayed += 1;
        this.averageAccuracy = ((this.averageAccuracy * (this.roundsPlayed - 1)) + attempt.accuracy) / this.roundsPlayed;
        if (attempt.streakBroken) {
            this.streak = 0;
        } else {
            this.streak += 1;
        }
        if (attempt.perfect) {
            this.streak += 1;
        }
        this.level = LEVEL_THRESHOLDS.filter(threshold => this.points >= threshold).length;
        this.history.unshift({
            round: this.roundsPlayed,
            frequency: attempt.frequency,
            amplitude: attempt.amplitude,
            accuracy: attempt.accuracy
        });
        if (this.history.length > 8) {
            this.history.pop();
        }
    }
}
