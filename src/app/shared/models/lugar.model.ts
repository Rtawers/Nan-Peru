export interface Lugar {
  id: string;
  nombre: string;
  descripcion: string;
  imagen: string;
  categoria: string;
  rating: number;
  presupuesto: 'economico' | 'medio' | 'premium';
  coordenadas?: { // <-- AÑADIDA Y MARCADA COMO OPCIONAL (?)
    lat: number;
    lon: number;
  };
}