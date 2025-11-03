import axios from 'axios';
import type { Equipo, Futbolista } from "../types/models";

const API_URL = 'http://localhost:8080/api';

const apiClient = axios.create({
  baseURL: API_URL,
});


export const apiService = {
  
  // --- ENDPOINTS DE EQUIPO ---

  // Obtener TODOS los equipos
  getEquipos: async (): Promise<Equipo[]> => {
    const response = await apiClient.get('/equipos');
    return response.data;
  },

  // Obtener UN equipo por ID (incluirá sus futbolistas)
  getEquipoById: async (id: number): Promise<Equipo> => {
    const response = await apiClient.get(`/equipos/${id}`);
    return response.data;
  },

  // Crear un nuevo equipo
  // 'Partial<Equipo>' significa que es un objeto que puede tener *algunas*
  // propiedades de Equipo (ej. solo nombre y descripcion, sin id ni futbolistas)
  createEquipo: async (equipoData: Partial<Equipo>): Promise<Equipo> => {
    const response = await apiClient.post('/equipos', equipoData);
    return response.data;
  },
  
  // Borrar un equipo
  deleteEquipo: async (id: number): Promise<void> => {
    await apiClient.delete(`/equipos/${id}`);
  },

  // --- ENDPOINTS DE FUTBOLISTA ---

  // Crear un futbolista PARA UN EQUIPO
  createFutbolista: async (equipoId: number, futbolistaData: Partial<Futbolista>): Promise<Futbolista> => {
    const response = await apiClient.post(`/futbolistas/equipo/${equipoId}`, futbolistaData);
    return response.data;
  },

  // Borrar un futbolista
  deleteFutbolista: async (id: number): Promise<void> => {
    await apiClient.delete(`/futbolistas/${id}`);
  },
};