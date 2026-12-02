
import { Game } from "../model/game.js";

export class GameController {

    constructor(playerName, view) {
        this.game = new Game(playerName);
        this.view = view;
    }

    startGame() {
        this.game.startGame();
        this.updateView();
    }

    selectCard(card) {
        this.game.player.hand.toggleCard(card);
        this.updateView();
    }

    playHand() {
        const points = this.game.playHand();

        this.updateView();

        return points;
    }

    discardCards() {
        const result = this.game.discardCards();

        this.updateView();

        return result;
    }

    advanceRound() {
        const result = this.game.advanceRound();

        this.updateView();

        return result;
    }

    updateView() {
        if (this.view) {
            this.view.render(this.game);
        }
    }
}
