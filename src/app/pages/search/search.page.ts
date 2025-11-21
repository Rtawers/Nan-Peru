// En: src/app/pages/search/search.page.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router, RouterLink } from '@angular/router'; // <-- Importamos Router
import { LugaresService } from '../../core/services/lugares.service';
import { Lugar } from '../../shared/models/lugar.model';
import { DataPassingService } from '../../core/services/data-passing.service'; // <-- IMPORTAMOS EL SERVICIO CLAVE

@Component({
  selector: 'app-search',
  templateUrl: './search.page.html',
  styleUrls: ['./search.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterLink]
})
export class SearchPage implements OnInit {

  public presupuestoSeleccionado: 'economico' | 'medio' | 'premium' = 'economico';
  private todosLosLugares: Lugar[] = [];
  public lugaresRecomendados: Lugar[] = [];

  public duracion: string = 'medio_dia';
  public intereses: string = 'ruinas_incas';

  constructor(
    private lugaresService: LugaresService,
    private router: Router,
    private dataPassingService: DataPassingService // <-- INYECTAMOS
  ) { }

  ngOnInit() {
    this.lugaresService.getLugares().subscribe(data => {
      this.todosLosLugares = data;
      this.filtrarLugares();
    });
  }

  segmentChanged(event: any) {
    this.presupuestoSeleccionado = event.detail.value;
    this.filtrarLugares();
  }

  filtrarLugares() {
    // La lógica de filtro es correcta. Aquí solo nos aseguramos de que los lugares
    // con el presupuesto seleccionado estén en 'lugaresRecomendados'.
    this.lugaresRecomendados = this.todosLosLugares.filter(
      lugar => lugar.presupuesto === this.presupuestoSeleccionado
    );
  }

  // --- FUNCIÓN 'generarRuta' COMPLETAMENTE NUEVA ---
  generarRuta() {
    // Simulación de "inteligencia": simplemente pasaremos la lista de
    // recomendaciones actual a la nueva página.
    console.log('Generando ruta con:', this.lugaresRecomendados);

    // 1. "Dejamos" el paquete (la lista de lugares y el presupuesto) en el buzón.
    this.dataPassingService.setData({
      presupuesto: this.presupuestoSeleccionado,
      ruta: this.lugaresRecomendados
    });
    
    // 2. Navegamos a la nueva página.
    this.router.navigate(['/generated-route']);
  }
}