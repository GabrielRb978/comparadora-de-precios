import { useState, useEffect } from 'react';
import { Product } from '@/lib/index';
import { useLoanCalculator } from '@/hooks/useLoanCalculator';
import { useExchangeRate } from '@/hooks/useExchangeRate';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Calculator, TrendingDown, TrendingUp, AlertCircle, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoanCalculatorProps {
  selectedProduct?: Product | null;
}

export function LoanCalculator({ selectedProduct }: LoanCalculatorProps) {
  const [amount, setAmount] = useState<number>(0);
  const [months, setMonths] = useState<number>(12);
  const { calculations, calculateLoan, getBestOption, getWorstOption, isCalculating } = useLoanCalculator();
  const { exchangeRate } = useExchangeRate();

  useEffect(() => {
    if (selectedProduct) {
      const productPrice = selectedProduct.currency === 'USD' && exchangeRate
        ? selectedProduct.avgPrice * exchangeRate.sell
        : selectedProduct.avgPrice;
      setAmount(Math.round(productPrice));
    }
  }, [selectedProduct, exchangeRate]);

  const handleCalculate = () => {
    if (amount > 0 && months > 0) {
      calculateLoan(amount, months);
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const bestOption = getBestOption();
  const worstOption = getWorstOption();

  return (
    <div className="w-full space-y-6">
      <Card className="shadow-lg border-primary/10">
        <CardHeader className="bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Calculator className="h-6 w-6 text-primary" />
            </div>
            <div>
              <CardTitle className="text-2xl">Calculadora de Préstamos</CardTitle>
              <CardDescription className="text-base mt-1">
                Compara tasas de interés entre bancos argentinos
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-6 space-y-6">
          {selectedProduct && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-accent/10 rounded-lg border border-accent/20"
            >
              <p className="text-sm font-medium text-muted-foreground mb-1">Producto seleccionado:</p>
              <p className="text-lg font-semibold">{selectedProduct.name}</p>
              <p className="text-sm text-muted-foreground mt-1">
                Precio promedio: {formatCurrency(selectedProduct.currency === 'USD' && exchangeRate ? selectedProduct.avgPrice * exchangeRate.sell : selectedProduct.avgPrice)}
              </p>
            </motion.div>
          )}

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="amount" className="text-base font-semibold">
                Monto del préstamo (ARS)
              </Label>
              <Input
                id="amount"
                type="number"
                value={amount || ''}
                onChange={(e) => setAmount(Number(e.target.value))}
                placeholder="Ingrese el monto"
                className="text-lg h-12 font-mono"
                min="0"
                step="10000"
              />
              <p className="text-sm text-muted-foreground">
                Mínimo: {formatCurrency(30000)} - Máximo: {formatCurrency(50000000)}
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="months" className="text-base font-semibold">
                Plazo: {months} meses
              </Label>
              <Slider
                id="months"
                value={[months]}
                onValueChange={(value) => setMonths(value[0])}
                min={3}
                max={60}
                step={3}
                className="mt-4"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>3 meses</span>
                <span>60 meses</span>
              </div>
            </div>
          </div>

          <Button
            onClick={handleCalculate}
            disabled={amount <= 0 || months <= 0 || isCalculating}
            className="w-full h-12 text-lg font-semibold"
            size="lg"
          >
            {isCalculating ? 'Calculando...' : 'Calcular Préstamo'}
          </Button>
        </CardContent>
      </Card>

      <AnimatePresence mode="wait">
        {calculations.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
          >
            {bestOption && worstOption && (
              <div className="grid gap-4 md:grid-cols-2">
                <Card className="border-2 border-green-500/30 bg-green-50/50 dark:bg-green-950/20">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-green-600" />
                      <CardTitle className="text-lg text-green-700 dark:text-green-400">
                        Mejor Opción
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <p className="text-2xl font-bold">{bestOption.bankName}</p>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Cuota mensual:</p>
                      <p className="text-xl font-mono font-semibold text-green-700 dark:text-green-400">
                        {formatCurrency(bestOption.monthlyPayment)}
                      </p>
                    </div>
                    <div className="pt-2 border-t">
                      <p className="text-xs text-muted-foreground">Total a pagar:</p>
                      <p className="text-lg font-mono font-semibold">
                        {formatCurrency(bestOption.totalPayment)}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-red-500/30 bg-red-50/50 dark:bg-red-950/20">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="h-5 w-5 text-red-600" />
                      <CardTitle className="text-lg text-red-700 dark:text-red-400">
                        Opción Más Costosa
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <p className="text-2xl font-bold">{worstOption.bankName}</p>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Cuota mensual:</p>
                      <p className="text-xl font-mono font-semibold text-red-700 dark:text-red-400">
                        {formatCurrency(worstOption.monthlyPayment)}
                      </p>
                    </div>
                    <div className="pt-2 border-t">
                      <p className="text-xs text-muted-foreground">Total a pagar:</p>
                      <p className="text-lg font-mono font-semibold">
                        {formatCurrency(worstOption.totalPayment)}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Comparación Detallada</CardTitle>
                <CardDescription>
                  Todas las opciones disponibles ordenadas por conveniencia
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {calculations.map((calc, index) => {
                    const isBest = index === 0;
                    const isWorst = index === calculations.length - 1;
                    
                    return (
                      <motion.div
                        key={calc.bankId}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className={`p-4 rounded-lg border-2 transition-all hover:shadow-md ${
                          isBest
                            ? 'border-green-500/40 bg-green-50/30 dark:bg-green-950/10'
                            : isWorst
                            ? 'border-red-500/40 bg-red-50/30 dark:bg-red-950/10'
                            : 'border-border bg-card'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 space-y-2">
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold text-lg">{calc.bankName}</h3>
                              {isBest && (
                                <Badge variant="default" className="bg-green-600">
                                  <TrendingDown className="h-3 w-3 mr-1" />
                                  Recomendado
                                </Badge>
                              )}
                              {isWorst && (
                                <Badge variant="destructive">
                                  <TrendingUp className="h-3 w-3 mr-1" />
                                  Más caro
                                </Badge>
                              )}
                            </div>
                            
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                              <div>
                                <p className="text-muted-foreground text-xs">Cuota mensual</p>
                                <p className="font-mono font-semibold text-base">
                                  {formatCurrency(calc.monthlyPayment)}
                                </p>
                              </div>
                              <div>
                                <p className="text-muted-foreground text-xs">Total a pagar</p>
                                <p className="font-mono font-semibold text-base">
                                  {formatCurrency(calc.totalPayment)}
                                </p>
                              </div>
                              <div>
                                <p className="text-muted-foreground text-xs">Interés total</p>
                                <p className="font-mono font-semibold text-base">
                                  {formatCurrency(calc.totalInterest)}
                                </p>
                              </div>
                              <div>
                                <p className="text-muted-foreground text-xs">Tasa efectiva</p>
                                <p className="font-mono font-semibold text-base">
                                  {calc.effectiveRate}%
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {bestOption && worstOption && (
              <Card className="bg-accent/5 border-accent/20">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-accent mt-0.5" />
                    <div className="space-y-2">
                      <p className="font-semibold text-accent">Análisis de Ahorro</p>
                      <p className="text-sm text-muted-foreground">
                        Eligiendo <span className="font-semibold text-foreground">{bestOption.bankName}</span> en lugar de{' '}
                        <span className="font-semibold text-foreground">{worstOption.bankName}</span>, ahorrarías{' '}
                        <span className="font-mono font-bold text-green-600 dark:text-green-400">
                          {formatCurrency(worstOption.totalPayment - bestOption.totalPayment)}
                        </span>{' '}
                        en total ({formatCurrency((worstOption.monthlyPayment - bestOption.monthlyPayment))} por mes).
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {calculations.length === 0 && amount > 0 && months > 0 && !isCalculating && (
        <Card className="border-dashed">
          <CardContent className="pt-6 text-center text-muted-foreground">
            <Calculator className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>Haz clic en "Calcular Préstamo" para ver las opciones disponibles</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
