// En: src/app/pages/messaging/messaging.page.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RouterLink } from '@angular/router'; // <-- IMPORTACIÓN CLAVE

@Component({
  selector: 'app-messaging',
  templateUrl: './messaging.page.html',
  styleUrls: ['./messaging.page.scss'],
  standalone: true,
  // Le damos permiso a esta página para usar RouterLink
  imports: [IonicModule, CommonModule, FormsModule, RouterLink] 
})
export class MessagingPage implements OnInit {
  public mensajes$!: Observable<any[]>;

  constructor(private http: HttpClient) { }

  ngOnInit() {
    this.mensajes$ = this.http.get<any[]>('assets/data/mensajes.json');
  }
}