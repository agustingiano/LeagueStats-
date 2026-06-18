import { Component, OnInit } from '@angular/core'; 
import { CommonModule } from '@angular/common';
import { InvocadorService } from '../invocador.service'; 
import { Observable } from 'rxjs';
import { invocador } from './invocador';


@Component({
  selector: 'app-stats-invocador',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stats-invocador.html',
  styleUrl: './stats-invocador.scss'
})
export class StatsInvocadorComponent implements OnInit { 
  estadisticas$!: Observable<invocador[]>;
  honorTotal$: Observable<number>;

  constructor(private invocadorService: InvocadorService) {
    this.honorTotal$ = this.invocadorService.honorTotal;
  }

  ngOnInit() {
    this.estadisticas$ = this.invocadorService.getEstadisticas();
  }
}