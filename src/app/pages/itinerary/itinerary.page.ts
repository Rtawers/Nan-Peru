// En: src/app/pages/itinerary/itinerary.page.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-itinerary',
  templateUrl: './itinerary.page.html',
  styleUrls: ['./itinerary.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ItineraryPage implements OnInit {
  
  public segment: string = 'proximos'; // Pestaña por defecto
  public itinerario: any = { proximos: [], realizados: [] };

  constructor(private http: HttpClient) { }

  ngOnInit() {
    // Cargamos el itinerario completo desde nuestro archivo JSON
    this.http.get<any>('assets/data/itinerario-completo.json').subscribe(data => {
      this.itinerario = data;
    });
  }
}