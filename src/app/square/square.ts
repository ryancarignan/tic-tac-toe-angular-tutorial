import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-square',
  standalone: true,
  template: `
    <button>{{value}}</button>
  `,
  styles: [``],
})
export class Square {
  @Input() value?: 'X' | 'O' | null;
}