// En: src/app/core/services/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap, map, of } from 'rxjs';
import { User } from '../../shared/models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient, private router: Router) { }

  // Función de Login
  login(email: string, password: string): Observable<boolean> {
    // 1. Leemos la lista de usuarios de nuestro archivo JSON local.
    return this.http.get<User[]>('/assets/data/usuarios.json').pipe(
      map(users => {
        // 2. Buscamos si existe un usuario con ese email y contraseña.
        const foundUser = users.find(u => u.email === email && u.password === password);

        if (foundUser) {
          // 3. Si lo encontramos, guardamos su estado y nombre en el almacenamiento local.
          // En una app real, aquí se guardaría un "token".
          localStorage.setItem('isLoggedIn', 'true');
          localStorage.setItem('userName', foundUser.nombreCompleto.split(' ')[0]); // Guardamos solo el primer nombre
          return true; // Devolvemos 'true' para indicar éxito.
        }

        // 4. Si no lo encontramos, devolvemos 'false'.
        return false;
      })
    );
  }

  // Función de Logout
  logout() {
    // Borramos los datos de la sesión y redirigimos al login.
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userName');
    this.router.navigate(['/login']);
  }

  // Función para comprobar si el usuario está autenticado
  isAuthenticated(): boolean {
    return localStorage.getItem('isLoggedIn') === 'true';
  }
}