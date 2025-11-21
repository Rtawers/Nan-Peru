// En: src/app/core/services/lugares.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Lugar } from '../../shared/models/lugar.model';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class LugaresService {
  constructor(private http: HttpClient) { }

  getLugares(): Observable<Lugar[]> {
    return this.http.get<Lugar[]>('/assets/data/lugares.json');
  }

  getLugar(id: string): Observable<Lugar | undefined> {
    return this.getLugares().pipe(
    map(lugares => lugares.find(lugar => lugar.id === id))
  );
  }
}