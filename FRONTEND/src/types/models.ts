export interface Futbolista {
  id: number;
  nombre: string;
  posicion: string;
}

export interface Equipo {
  id: number;
  nombre: string;
  descripcion: string;
  futbolistas: Futbolista[];
}