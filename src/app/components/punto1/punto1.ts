import { Component } from '@angular/core';
import { Evento } from '../../models/evento.model';

@Component({
  selector: 'app-punto1',
  templateUrl: './punto1.html',
  styleUrls: ['./punto1.css'],
  standalone: false  // ← AGREGAR EXPLÍCITAMENTE
})
export class Punto1Component {
  eventos: Evento[] = [
    { nombre: 'Taller de Yoga', descripcion: 'Aprende técnicas de relajación y meditación', img: 'https://picsum.photos/400/300?random=1' },
    { nombre: 'Workshop Angular', descripcion: 'Desarrollo de aplicaciones modernas', img: 'https://picsum.photos/400/300?random=2' },
    { nombre: 'Curso de Cocina', descripcion: 'Recetas saludables y gourmet', img: 'https://picsum.photos/400/300?random=3' },
    { nombre: 'Conferencia Tech', descripcion: 'Innovación y tecnología 2026', img: 'https://picsum.photos/400/300?random=4' },
    { nombre: 'Taller de Pintura', descripcion: 'Explora tu creatividad', img: 'https://picsum.photos/400/300?random=5' }
  ];

  currentIndex: number = 0;

  siguiente(): void {
    if (this.currentIndex < this.eventos.length - 1) {
      this.currentIndex++;
    } else {
      this.currentIndex = 0;
    }
  }

  anterior(): void {
    if (this.currentIndex > 0) {
      this.currentIndex--;
    } else {
      this.currentIndex = this.eventos.length - 1;
    }
  }
}