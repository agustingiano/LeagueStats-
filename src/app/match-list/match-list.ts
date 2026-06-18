import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { HonorInput } from '../honor-input/honor-input'; 
import { Matchs } from './match';
import { InvocadorService } from '../invocador.service'; 
import { Observable } from 'rxjs'; 

@Component({
  selector: 'app-match-list',
  standalone: true,
  imports: [CommonModule, FormsModule, HonorInput], 
  
  templateUrl: './match-list.html',
  styleUrl: './match-list.scss',
})
export class MatchList implements OnInit {


  mensajeNotificacion: string = '';
  matchs$: Observable<Matchs[]> | undefined;

  constructor(private invocadorService: InvocadorService) {}

  ngOnInit() {

    this.matchs$ = this.invocadorService.getMatchs();
  }

  showAlert(campeon: string) {
    this.mensajeNotificacion = `¡Ya le diste el honor máximo a ${campeon}!`;
    setTimeout(() => {
      this.mensajeNotificacion = '';
    }, 3000);
  }

  darHonor(match: Matchs) {
    let cantidadParaEnviar = Number(match.honor);
    
    if (cantidadParaEnviar > 0 && !match.recibioHonor) {
      
      this.invocadorService.sumarHonor(cantidadParaEnviar);
      match.recibioHonor = true; 
      match.honor = 0; 
      this.invocadorService.actualizarPartido(match).subscribe();
    }
  }
}