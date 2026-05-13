import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  standalone: false  // ← AGREGAR EXPLÍCITAMENTE
})
export class AppComponent {
  title = 'TP4-Angular';
}