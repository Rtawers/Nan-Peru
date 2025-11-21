// En: src/app/pages/home/home.page.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { LugaresService } from '../../core/services/lugares.service';
import { Lugar } from '../../shared/models/lugar.model';
import { ItinerarioItem } from '../../shared/models/itinerario.model';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterLink]
})
export class HomePage implements OnInit {

  public isLoading: boolean = true;   // <-- ACTIVADO PARA EL ESQUELETO
  public userName: string = '';
  public lugares: Lugar[] = [];
  public itinerario: ItinerarioItem[] = [];

  constructor(
    private lugaresService: LugaresService,
    private http: HttpClient
  ) {}

  ngOnInit() {
    this.userName = localStorage.getItem('userName') || 'Usuario';

    
    setTimeout(() => {

      // Cargar Lugares
      this.lugaresService.getLugares().subscribe(data => {
        this.lugares = data;
      });

      // Cargar Itinerario
      this.http.get<ItinerarioItem[]>('/assets/data/itinerario.json')
        .subscribe(data => {
          this.itinerario = data;
        });

      // Finaliza carga → ocultar esqueleto
      this.isLoading = false;

    }, 1500);
  }
}
