
export class GameView {

    constructor(onCardSelect) {
        this.gameInfo = document.getElementById("game-info");
        this.handContainer = document.getElementById("hand");
        this.onCardSelect = onCardSelect;
    }

    render(game) {

        if (!this.gameInfo || !this.handContainer) {
            return;
        }

        this.gameInfo.innerHTML = `
            <h2>${game.player.name}</h2>
            <p>Dinero: $${game.player.money}</p>
            <p>Puntuación: ${game.player.score}</p>
            <p>Ronda: ${game.currentRound}</p>
            <p>Objetivo: ${game.round.targetScore}</p>
            <p>Manos restantes: ${game.round.handsRemaining}</p>
            <p>Descartes restantes: ${game.round.discardsRemaining}</p>
            <p>Combinación: ${game.player.hand.evaluateCombination()}</p>
            <p>Cartas seleccionadas: ${game.player.hand.getSelectedCards().length}/5</p>
        `;

        this.handContainer.innerHTML = "";

        game.player.hand.cards.forEach((card, index) => {

            const cardElement = document.createElement("div");

            cardElement.className = "playing-card";

            if (card.selected) {
                cardElement.classList.add("selected");
            }

            cardElement.innerHTML = `
                <span class="card-rank">${card.rank}</span>
                <span class="card-suit">${this.getSuitSymbol(card.suit)}</span>
            `;

            cardElement.addEventListener("click", () => {

                if (this.onCardSelect) {
                    this.onCardSelect(card);
                }

            });

            this.handContainer.appendChild(cardElement);

        });
    }

    getSuitSymbol(suit) {

        const symbols = {
            Hearts: "♥",
            Diamonds: "♦",
            Clubs: "♣",
            Spades: "♠"
        };

        return symbols[suit] || suit;
    }
}
