// src/types/strategy.ts

// Basado en schemas/strategy.py -> StrategyConfig
export interface StrategyConfig {
    id: string;
    name: string;
    strategy_type: string;
    exchange: string;
    pair: string;
    timeframe: string;
    parameters: Record<string, any>; // O definir tipos más específicos si es necesario
    is_active: boolean;
  }
  
  // Si necesitas el tipo para la respuesta de la lista
  export interface StrategyListResponse {
      strategies: StrategyConfig[];
  }
  
  // Podrías añadir aquí los tipos para Create y Update si haces formularios