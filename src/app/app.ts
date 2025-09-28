import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { First } from './first/first';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, First],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected name = 'Harmandeep Singh';
  data: string = '';
  getValue(val: string) {
    console.log('receiving data from child');
    this.data = val;
  }
}
