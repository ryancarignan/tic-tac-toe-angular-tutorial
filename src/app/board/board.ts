import { Component } from '@angular/core';
import { Square } from '../square/square';

@Component({
  selector: 'app-board',
  imports: [],
  templateUrl: './board.html',
  styleUrl: './board.scss',
})
export class Board {
  squares!: string[]; // all squares on the baord (as 'X', 'O', or null)
  xIsNext!: boolean; // if the player 'X' is going next
  winner!: string; // the winner of the game

  constructor() {}

  // runs on component creation
  ngOnInit() {
    this.newGame();
  }

  // initializes a game
  newGame() {
    this.squares = Array(9).fill(null);
    this.xIsNext = true;
    this.winner = '';
  }

  // returns the player who's turn it is as a string
  get player() {
    return this.xIsNext ? 'X' : 'O';
  }

  // event handler for clicking a square
  makeMove(i: number) {
    if (!this.squares[i]) { // check square not already filled
      this.squares.splice(i, 1, this.player); // fill square with current player's symbol
      this.winner = this.calculateWinner(); // check if game won
      this.xIsNext = !this.xIsNext; // next player's turn
    }
  }

  // check if game won and return player or null
  calculateWinner(): string {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8], 
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6]
    ]; // win conditions

    for (const line of lines) {
      const [a, b, c] = line;
      if ( // all squares have same non-null value
        this.squares[a] &&
        this.squares[b] === this.squares[a] && 
        this.squares[c] === this.squares[a]
      ) {
        return this.squares[a];
      }
    }
    return ''; // none found
  }
}
