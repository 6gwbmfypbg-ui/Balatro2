
export class Round {

    constructor(ante = 1, targetScore = 300) {
        this.ante = ante;
        this.targetScore = targetScore;
        this.currentScore = 0;
        this.handsRemaining = 4;
        this.discardsRemaining = 3;
    }

    registerScore(points) {
        this.currentScore += points;
    }

    useHand() {
        if (this.handsRemaining > 0) {
            this.handsRemaining--;
            return true;
        }

        return false;
    }

    useDiscard() {
        if (this.discardsRemaining > 0) {
            this.discardsRemaining--;
            return true;
        }

        return false;
    }

    isBlindDefeated() {
        return this.currentScore >= this.targetScore;
    }

    isRoundFinished() {
        return this.handsRemaining === 0 ||
               this.isBlindDefeated();
    }
}
