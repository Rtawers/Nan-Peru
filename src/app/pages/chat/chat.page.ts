// En: src/app/pages/chat/chat.page.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular'; // Usamos IonicModule completo para todos los componentes
import { ActivatedRoute } from '@angular/router'; // <-- IMPORTACIÓN AÑADIDA
import { HttpClient } from '@angular/common/http'; // <-- IMPORTACIÓN AÑADIDA

@Component({
  selector: 'app-chat',
  templateUrl: './chat.page.html',
  styleUrls: ['./chat.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule] // Reemplazamos las importaciones individuales por IonicModule
})
export class ChatPage implements OnInit {
  public chatData: any = { mensajes: [] };
  public nuevoMensaje: string = '';

  constructor(
    private route: ActivatedRoute, // Ahora sí lo conoce
    private http: HttpClient       // Ahora sí lo conoce
  ) { }

  ngOnInit() {
    const chatId = this.route.snapshot.paramMap.get('id');
    if (chatId) {
      // Cargamos el JSON de chat correspondiente
      this.http.get<any>(`/assets/data/chat_${chatId}.json`).subscribe(data => {
        this.chatData = data;
      });
    }
  }

  enviarMensaje() {
    if (this.nuevoMensaje.trim() === '') return;
    // Simulación: añadimos el mensaje a la lista y limpiamos el input
    this.chatData.mensajes.push({ autor: 'user', texto: this.nuevoMensaje });
    this.nuevoMensaje = '';
  }
}
// La llave '}' extra al final ha sido eliminada.