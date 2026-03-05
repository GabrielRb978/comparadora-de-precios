import { useExchangeRate } from '@/hooks/useExchangeRate';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { RefreshCw, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { IMAGES } from '@/assets/images';
import { motion } from 'framer-motion';

export function ExchangeRateDisplay() {
  const { exchangeRate, loading, error, refetch } = useExchangeRate();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 2,
    }).format(value);
  };

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('es-AR', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: '2-digit',
    }).format(date);
  };

  if (loading && !exchangeRate) {
    return (
      <Card className="p-6 bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5">
        <div className="flex items-center gap-4">
          <Skeleton className="h-16 w-16 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-6 w-48" />
          </div>
        </div>
      </Card>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      <Card className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-accent/5 to-primary/10 border-primary/20">
        <div className="absolute inset-0 opacity-5">
          <img
            src={IMAGES.PESO_ARGENTINO_1}
            alt=""
            className="h-full w-full object-cover"
          />
        </div>

        <div className="relative p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">Tipo de Cambio USD-ARS</h3>
                <p className="text-sm text-muted-foreground">Dólar Oficial</p>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.1, rotate: 180 }}
              whileTap={{ scale: 0.9 }}
              onClick={refetch}
              className="h-8 w-8 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors"
              aria-label="Actualizar tipo de cambio"
            >
              <RefreshCw className="h-4 w-4 text-primary" />
            </motion.button>
          </div>

          {error && (
            <Badge variant="destructive" className="mb-4">
              {error} - Mostrando valores de respaldo
            </Badge>
          )}

          {exchangeRate && (
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-background/50 backdrop-blur-sm rounded-lg p-4 border border-border/50"
              >
                <div className="flex items-center gap-2 mb-2">
                  <TrendingDown className="h-4 w-4 text-accent" />
                  <span className="text-sm font-medium text-muted-foreground">Compra</span>
                </div>
                <p className="text-2xl font-bold font-mono text-foreground">
                  {formatCurrency(exchangeRate.buy)}
                </p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-background/50 backdrop-blur-sm rounded-lg p-4 border border-border/50"
              >
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium text-muted-foreground">Venta</span>
                </div>
                <p className="text-2xl font-bold font-mono text-foreground">
                  {formatCurrency(exchangeRate.sell)}
                </p>
              </motion.div>
            </div>
          )}

          {exchangeRate && (
            <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
              <span>Última actualización: {formatTime(exchangeRate.timestamp)}</span>
              <Badge variant="secondary" className="text-xs">
                Actualización automática cada 10 min
              </Badge>
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
}