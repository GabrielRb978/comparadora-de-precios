import { useState, useEffect } from 'react';
import type { ExchangeRate } from '@/lib/index';

export const useExchangeRate = () => {
  const [exchangeRate, setExchangeRate] = useState<ExchangeRate | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchExchangeRate = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch('https://dolarapi.com/v1/dolares/oficial');
      
      if (!response.ok) {
        throw new Error('Error al obtener el tipo de cambio');
      }

      const data = await response.json();

      const rate: ExchangeRate = {
        buy: data.compra || 0,
        sell: data.venta || 0,
        timestamp: new Date(data.fechaActualizacion || Date.now()),
      };

      setExchangeRate(rate);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
      
      setExchangeRate({
        buy: 1450,
        sell: 1500,
        timestamp: new Date(),
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExchangeRate();

    const intervalId = setInterval(() => {
      fetchExchangeRate();
    }, 10 * 60 * 1000);

    return () => clearInterval(intervalId);
  }, []);

  return {
    exchangeRate,
    loading,
    error,
    refetch: fetchExchangeRate,
  };
};
