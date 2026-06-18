import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  titulo: string = 'LolStats';
  descripcion: string = 'Desarrollado para el TP de la universidad.';
  contacto: string = 'agustingiano@gmail.com';
}