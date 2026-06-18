import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-honor-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './honor-input.html',
  styleUrl: './honor-input.scss'
})
export class HonorInput {
  @Input() cantidad: number = 0;
  @Input() maximo: number = 10;
  @Output() cantidadChange: EventEmitter<number> = new EventEmitter<number>();
  @Output() limiteAlcanzado: EventEmitter<string> = new EventEmitter<string>();

  up() {
    if (this.cantidad < this.maximo) {
      this.cantidad++;
      this.cantidadChange.emit(this.cantidad); 
    } else {
      this.limiteAlcanzado.emit("Limite maximo alcanzado"); 
    }
  }

  down() {
    if (this.cantidad > 0) {
      this.cantidad--;
      this.cantidadChange.emit(this.cantidad);
    }
  }

  verify() {
    if (this.cantidad > this.maximo) {
      this.cantidad = this.maximo;
      this.limiteAlcanzado.emit("Limite maximo alcanzado");
    } else if (this.cantidad == null || this.cantidad < 0) {
      this.cantidad = 0;
    }
    this.cantidadChange.emit(this.cantidad);
  }

  preventKeys(event: KeyboardEvent) {
    if (event.key === 'e' || event.key === 'E' || event.key === '-' || event.key === '+') {
      event.preventDefault();
    }
    if (this.cantidad >= this.maximo && event.key >= '0' && event.key <= '9') {
      event.preventDefault();
    }
  }
}