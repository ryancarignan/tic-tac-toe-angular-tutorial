import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-square',
  imports: [],
  template: `
    <button>{{value}}</button>
  `,
  styles: ``,
})
export class Square {
  @Input() value?: 'X' | 'O';
}