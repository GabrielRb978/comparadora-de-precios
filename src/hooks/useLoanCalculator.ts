import { useState, useCallback, useMemo } from 'react';
import { Bank, LoanCalculation } from '@/lib/index';
import { BANKS_INTEREST_RATES } from '@/data/index';

interface UseLoanCalculatorReturn {
  calculations: LoanCalculation[];
  calculateLoan: (amount: number, months: number) => void;
  getBestOption: () => LoanCalculation | null;
  getWorstOption: () => LoanCalculation | null;
  isCalculating: boolean;
}

export const useLoanCalculator = (): UseLoanCalculatorReturn => {
  const [calculations, setCalculations] = useState<LoanCalculation[]>([]);
  const [isCalculating, setIsCalculating] = useState(false);

  const calculateMonthlyPayment = useCallback(
    (principal: number, monthlyRate: number, months: number): number => {
      if (monthlyRate === 0) return principal / months;
      
      const numerator = principal * monthlyRate * Math.pow(1 + monthlyRate, months);
      const denominator = Math.pow(1 + monthlyRate, months) - 1;
      
      return numerator / denominator;
    },
    []
  );

  const calculateLoan = useCallback(
    (amount: number, months: number) => {
      setIsCalculating(true);

      const results: LoanCalculation[] = [];

      BANKS_INTEREST_RATES.forEach((bank: Bank) => {
        if (
          amount >= (bank.minAmount || 0) &&
          amount <= bank.maxAmount &&
          months <= bank.maxMonths
        ) {
          const monthlyRate = bank.tna / 100 / 12;
          const monthlyPayment = calculateMonthlyPayment(amount, monthlyRate, months);
          const totalPayment = monthlyPayment * months;
          const totalInterest = totalPayment - amount;
          const effectiveRate = ((totalPayment / amount - 1) * 100);

          results.push({
            bankId: bank.id,
            bankName: bank.name,
            monthlyPayment: Math.round(monthlyPayment),
            totalPayment: Math.round(totalPayment),
            totalInterest: Math.round(totalInterest),
            effectiveRate: Math.round(effectiveRate * 100) / 100,
          });
        }
      });

      results.sort((a, b) => a.totalPayment - b.totalPayment);

      setCalculations(results);
      setIsCalculating(false);
    },
    [calculateMonthlyPayment]
  );

  const getBestOption = useCallback((): LoanCalculation | null => {
    if (calculations.length === 0) return null;
    return calculations[0];
  }, [calculations]);

  const getWorstOption = useCallback((): LoanCalculation | null => {
    if (calculations.length === 0) return null;
    return calculations[calculations.length - 1];
  }, [calculations]);

  const memoizedReturn = useMemo(
    () => ({
      calculations,
      calculateLoan,
      getBestOption,
      getWorstOption,
      isCalculating,
    }),
    [calculations, calculateLoan, getBestOption, getWorstOption, isCalculating]
  );

  return memoizedReturn;
};
