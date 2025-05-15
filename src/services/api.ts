// src/services/api.ts
import axios from 'axios';

// Leer la URL base del backend desde variables de entorno de Vite
// Crea un archivo '.env' en la raíz de 'frontend/' y añade: VITE_API_BASE_URL=http://localhost:8000/api/v1
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    // Aquí añadiríamos tokens de autenticación en el futuro
  },
});

// Interceptor de errores (opcional pero útil)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Loguear o manejar errores globalmente si se desea
    console.error("API call error:", error.response || error.message || error);
    return Promise.reject(error);
  }
);

// Ejemplo de función para obtener estrategias
export const fetchStrategies = async () => {
  try {
    const response = await apiClient.get('/strategies');
    // Asumimos que la respuesta tiene la forma { strategies: [...] }
    // Es buena idea validar la respuesta aquí o usar un tipo más específico
    return response.data.strategies || [];
  } catch (error) {
    // Devolver array vacío o lanzar error para que el componente lo maneje
    return [];
  }
};

// Aquí añadirás más funciones para llamar a otros endpoints del backend
// ej. fetchHistoricalData, triggerOptimization, getTaskStatus, etc.

export default apiClient; // Exportar instancia por si se necesita directamente