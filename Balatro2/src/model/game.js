
import { Player } from "./player.js";
import { Deck } from "./deck.js";
import { Round } from "./round.js";
import { Shop } from "./shop.js";

export class Game {

    constructor(playerName) {
        this.state = "menu";
        this.currentAnte = 1;
        this.currentRound = 1;

        this.player = new Player(playerName);
        this.deck = new Deck();
        this.round = new Round(1, 100);
        this.shop = new Shop();

        this.lastScore = 0;
    }

    // Iniciar partida
    startGame() {

        this.deck.resetDeck();

        this.player.hand.cards = [];
        this.player.score = 0;
        this.player.money = 10;
        this.player.jokers = [];

        this.currentAnte = 1;
        this.currentRound = 1;

        this.round = new Round(1, 100);

        const initialCards = this.deck.drawCards(8);

        for (let card of initialCards) {
            this.player.hand.addCard(card);
        }

        this.lastScore = 0;
        this.state = "playing";
    }

    // Calcular puntuación de la mano
    calculateHandScore() {

        const hand = this.player.hand;

        const combination = hand.evaluateCombination();

        const baseChips = hand.calculateBaseScore();

        const bonuses = {
            "Carta alta": { chips: 5, multiplier: 1 },
            "Pareja": { chips: 10, multiplier: 2 },
            "Doble pareja": { chips: 20, multiplier: 2 },
            "Trío": { chips: 30, multiplier: 3 },
            "Escalera": { chips: 30, multiplier: 3 },
            "Color": { chips: 35, multiplier: 3 },
            "Full house": { chips: 40, multiplier: 4 },
            "Póker": { chips: 50, multiplier: 5 },
            "Escalera de color": { chips: 60, multiplier: 6 }
        };

        const bonus = bonuses[combination] || bonuses["Carta alta"];

        let totalChips = baseChips + bonus.chips;
        let multiplier = bonus.multiplier;

        // Aplicar efectos de los comodines
        for (let joker of this.player.jokers) {
            totalChips += joker.bonusChips;
            multiplier += joker.multiplier - 1;
        }

        const finalScore = Math.floor(totalChips * multiplier);

        return {
            combination: combination,
            baseChips: baseChips,
            bonusChips: bonus.chips,
            totalChips: totalChips,
            multiplier: multiplier,
            finalScore: finalScore
        };
    }

    // Jugar cartas seleccionadas
    playHand() {

        if (this.state !== "playing") return 0;

        const selectedCards = this.player.hand.getSelectedCards();

        if (selectedCards.length === 0) return 0;

        if (!this.round.useHand()) return 0;

        const result = this.calculateHandScore();

        const points = result.finalScore;

        this.round.registerScore(points);
        this.player.score += points;

        this.lastScore = points;

        // Retirar cartas jugadas
        for (let card of selectedCards) {
            this.player.hand.removeCard(card);
        }

        // Robar cartas nuevas
        const newCards = this.deck.drawCards(selectedCards.length);

        for (let card of newCards) {
            this.player.hand.addCard(card);
        }

        // Comprobar victoria
        if (this.round.isBlindDefeated()) {
            this.advanceRound();
        }

        // Comprobar derrota
        if (this.isGameOver()) {
            this.state = "gameover";
        }

        return points;
    }

    // Descartar cartas seleccionadas
    discardCards() {

        if (this.state !== "playing") return false;

        const selectedCards = this.player.hand.getSelectedCards();

        if (selectedCards.length === 0) return false;

        if (!this.round.useDiscard()) return false;

        for (let card of selectedCards) {
            this.player.hand.removeCard(card);
        }

        const newCards = this.deck.drawCards(selectedCards.length);

        for (let card of newCards) {
            this.player.hand.addCard(card);
        }

        return true;
    }

    // Avanzar de ronda
    advanceRound() {

        if (this.round.isBlindDefeated()) {

            this.currentRound++;

            if (this.currentRound > 3) {
                this.currentAnte++;
                this.currentRound = 1;
            }

            // Objetivos progresivos
            const targets = [100, 180, 280];

            const target = targets[this.currentRound - 1] * this.currentAnte;

            this.round = new Round(this.currentAnte, target);

            // Recompensa por superar la ronda
            this.player.addMoney(5);

            return true;
        }

        return false;
    }

    // Comprobar derrota
    isGameOver() {

        return (
            this.round.handsRemaining === 0 &&
            !this.round.isBlindDefeated()
        );
    }

}
