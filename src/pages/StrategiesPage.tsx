// src/pages/StrategiesPage.tsx
import React, { useState, useEffect } from 'react';
import { Box, Typography, CircularProgress, Alert } from '@mui/material';
import { DataGrid, type GridColDef } from '@mui/x-data-grid'; // DataGrid es excelente para tablas

// Importar el servicio API y los tipos
import { fetchStrategies } from '../services/api';
import type { StrategyConfig } from '../types/strategy';

// Definición de columnas para la tabla DataGrid
const columns: GridColDef[] = [
  { field: 'id', headerName: 'ID', width: 200 },
  { field: 'name', headerName: 'Nombre', width: 250 },
  { field: 'pair', headerName: 'Par', width: 130 },
  { field: 'timeframe', headerName: 'Timeframe', width: 100 },
  {
    field: 'is_active',
    headerName: 'Activa',
    width: 90,
    type: 'boolean',
  },
  {
    field: 'strategy_type',
    headerName: 'Tipo',
    width: 150,
  },
  {
    field: 'parameters',
    headerName: 'Parámetros',
    width: 300,
    // Renderizar el objeto JSON como string para visualización simple
    valueGetter: (value: any) => JSON.stringify(value),
    sortable: false, // No tiene sentido ordenar por JSON string
  },
  // Podríamos añadir columna de 'Acciones' con botones (Editar, Borrar, Activar/Desactivar)
];

const StrategiesPage: React.FC = () => {
  const [strategies, setStrategies] = useState<StrategyConfig[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadStrategies = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchStrategies();
        // Asegurarnos que lo que llega es un array antes de ponerlo en el estado
        if (Array.isArray(data)) {
          setStrategies(data);
        } else {
           console.error("Respuesta inesperada de fetchStrategies:", data);
           setError("Formato de respuesta inesperado del API.");
           setStrategies([]); // Resetear a vacío
        }
      } catch (err) {
        setError("Error al cargar las estrategias desde el API.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadStrategies();
  }, []); // El array vacío asegura que se ejecute solo al montar el componente

  return (
    <Box sx={{ height: 'calc(100vh - 64px - 48px)', width: '100%' }}> {/* Ajustar altura */}
      <Typography variant="h4" gutterBottom>
        Estrategias Configurada
      </Typography>
      {loading && <CircularProgress />}
      {error && <Alert severity="error">{error}</Alert>}
      {!loading && !error && (
        <DataGrid
          rows={strategies} // DataGrid necesita un array de objetos
          columns={columns}
          // pageSizeOptions={[10, 25, 50]} // Opciones de tamaño de página
          initialState={{
            pagination: {
              paginationModel: { pageSize: 10 }, // Paginar por defecto
            },
          }}
          // checkboxSelection // Descomentar si quieres selección
          disableRowSelectionOnClick
          autoHeight // Ajustar altura al contenido o usar altura fija como en Box
        />
      )}
    </Box>
  );
};

export default StrategiesPage;