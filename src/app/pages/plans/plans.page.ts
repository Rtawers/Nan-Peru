// En: src/app/pages/plans/plans.page.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular'; // <-- RUTA CORREGIDA (@ionic/angular)
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { DataPassingService } from '../../core/services/data-passing.service';

// La interfaz debe coincidir con tu JSON
export interface Plan {
  nombre: string;
  precio: string;
  descripcion: string;
  incluye: { texto: string; activo: boolean }[];
}

@Component({
  selector: 'app-plans',
  templateUrl: './plans.page.html',
  styleUrls: ['./plans.page.scss'],
  standalone: true,
  // ===== CORRECCIÓN AQUÍ =====
  imports: [IonicModule, CommonModule, FormsModule]
})
export class PlansPage implements OnInit {
  public planes$!: Observable<Plan[]>;

  constructor(
    private http: HttpClient,
    private router: Router,
    private dataPassingService: DataPassingService
  ) { }

  ngOnInit() {
    this.planes$ = this.http.get<Plan[]>('/assets/data/planes.json');
  }

  // --- El método debe recibir el 'plan' del HTML ---
  seleccionarPlan(plan: Plan) {
    console.log('ENVIANDO DATOS:', plan);

    this.dataPassingService.setData({
      titulo: plan.nombre,
      precio: plan.precio,
      tipo: 'Suscripción'
    });

    this.router.navigate(['/payment']);
  }
}