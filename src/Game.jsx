import React, { Component } from 'react';

export default class Game extends Component {
    constructor() {
        super();

        this.state = {
            square: new Array(9).fill(null),
            count: 0,
            scoreX: 0,
            scoreO: 0
        };
    }

    winnerList = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    clickBlocks = (event) => {
        const data = Number(event.currentTarget.dataset.index);

        if (this.state.square[data] !== null) return;

        const currentSquare = [...this.state.square];
        currentSquare[data] = this.state.count % 2 === 0 ? "X" : "O";

        this.setState(
            prevState => ({
                square: currentSquare,
                count: prevState.count + 1
            }),
            this.winnerLogic
        );
    };

    winnerLogic = () => {
        const { square, count } = this.state;

        const lastPlayer = count % 2 === 0 ? "O" : "X";

        for (let line of this.winnerList) {
            const [a, b, c] = line;

            if (
                square[a] === lastPlayer &&
                square[b] === lastPlayer &&
                square[c] === lastPlayer
            ) {
                this.setState(prevState => ({
                    scoreX:
                        lastPlayer === "X"
                            ? prevState.scoreX + 1
                            : prevState.scoreX,
                    scoreO:
                        lastPlayer === "O"
                            ? prevState.scoreO + 1
                            : prevState.scoreO
                }));

                setTimeout(() => {
                    this.setState({
                        square: new Array(9).fill(null),
                        count: 0
                    });
                }, 500);

                return;
            }
        }

        // Draw
        if (count === 9) {
            setTimeout(() => {
                alert("Draw!");

                this.setState({
                    square: new Array(9).fill(null),
                    count: 0
                });
            }, 300);
        }
    };

    render() {
        return (
            <div className="game">
                <h3 className="left">X / {this.state.scoreX}</h3>

                <div className="box">
                    {this.state.square.map((elem, index) => (
                        <div
                            key={index}
                            data-index={index}
                            onClick={this.clickBlocks}
                            className={`detal ${
                                elem === "X"
                                    ? "x"
                                    : elem === "O"
                                    ? "o"
                                    : ""
                            }`}
                        >
                            <p>{elem}</p>
                        </div>
                    ))}
                </div>

                <h3 className="right">O / {this.state.scoreO}</h3>
            </div>
        );
    }
}