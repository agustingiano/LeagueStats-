import { NgIf, JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router'; 
import { InvocadorService } from '../invocador.service'; 

@Component({
  selector: 'app-agregar-partida',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf, JsonPipe],
  templateUrl: './agregar-partida.html',
  styleUrl: './agregar-partida.scss'
})
export class AgregarPartidaComponent {
  formPartida: FormGroup;

  constructor(
    private fb: FormBuilder,
    private invocadorService: InvocadorService,
    private router: Router
  ) {
    this.formPartida = this.fb.group({
      campeon: ['', Validators.required],
      kda: ['', Validators.required],
      cs: [0, [Validators.required, Validators.min(0)]],
      resultado: ['Victoria', Validators.required],
      linea: ['Mid', Validators.required]
    });
  }

  onSubmit() {
    if (this.formPartida.valid) {
      const nuevaPartida = {
        ...this.formPartida.value,
        mvp: false, 
        honor: 0,
        recibioHonor: false
      };
      
      this.invocadorService.agregarPartido(nuevaPartida).subscribe(() => {
        this.router.navigate(['/historial']);
      });
    }
  }
}