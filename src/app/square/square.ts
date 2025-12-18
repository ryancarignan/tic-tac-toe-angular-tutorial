import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-square',
  standalone: true,
  template: `
    <button>{{value}}</button>
  `,
  styleUrls: ['./square.scss']
})
export class Square {
  @Input() value?: 'x' | 'o' | null;
}