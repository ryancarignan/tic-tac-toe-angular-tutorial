import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Square } from "./square/square";
import { Board } from './board/board';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Square, Board],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  protected readonly title = signal('tic-tac-toe');
}
