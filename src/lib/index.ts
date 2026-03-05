export const ROUTE_PATHS = {
  HOME: '/',
  ABOUT: '/about',
} as const;

export interface Product {
  id: string;
  name: string;
  category: string;
  minPrice: number;
  avgPrice: number;
  maxPrice: number;
  imageUrl: string;
  mercadoLibreUrl: string;
  currency: 'ARS' | 'USD';
}

export interface Bank {
  id: string;
  name: string;
  logo?: string;
  tna: number;
  tea: number;
  maxAmount: number;
  maxMonths: number;
  minAmount?: number;
}

export interface LoanCalculation {
  bankId: string;
  bankName: string;
  monthlyPayment: number;
  totalPayment: number;
  totalInterest: number;
  effectiveRate: number;
}

export interface ExchangeRate {
  buy: number;
  sell: number;
  timestamp: Date;
}

export const PRODUCT_CATEGORIES = [
  { id: 'electronics', name: 'Electrónica', mlId: 'MLA1000' },
  { id: 'home', name: 'Hogar y Muebles', mlId: 'MLA1574' },
  { id: 'sports', name: 'Deportes y Fitness', mlId: 'MLA1276' },
  { id: 'fashion', name: 'Moda', mlId: 'MLA1430' },
  { id: 'toys', name: 'Juguetes', mlId: 'MLA1132' },
  { id: 'automotive', name: 'Vehículos', mlId: 'MLA1743' },
  { id: 'books', name: 'Libros', mlId: 'MLA3025' },
  { id: 'beauty', name: 'Belleza y Cuidado Personal', mlId: 'MLA1246' },
  { id: 'tools', name: 'Herramientas', mlId: 'MLA1144' },
  { id: 'phones', name: 'Celulares y Teléfonos', mlId: 'MLA1051' },
] as const;

export const BANKS_DATA: Bank[] = [
  {
    id: 'banco-nacion',
    name: 'Banco Nación',
    tna: 85,
    tea: 127,
    maxAmount: 10000000,
    maxMonths: 60,
    minAmount: 50000,
  },
  {
    id: 'banco-provincia',
    name: 'Banco Provincia',
    tna: 78,
    tea: 115,
    maxAmount: 50000000,
    maxMonths: 60,
    minAmount: 100000,
  },
  {
    id: 'banco-galicia',
    name: 'Banco Galicia',
    tna: 92,
    tea: 142,
    maxAmount: 8000000,
    maxMonths: 48,
    minAmount: 75000,
  },
  {
    id: 'banco-santander',
    name: 'Banco Santander',
    tna: 88,
    tea: 132,
    maxAmount: 12000000,
    maxMonths: 60,
    minAmount: 80000,
  },
  {
    id: 'banco-macro',
    name: 'Banco Macro',
    tna: 82,
    tea: 122,
    maxAmount: 7000000,
    maxMonths: 48,
    minAmount: 60000,
  },
  {
    id: 'bbva',
    name: 'BBVA Argentina',
    tna: 90,
    tea: 138,
    maxAmount: 9000000,
    maxMonths: 60,
    minAmount: 70000,
  },
  {
    id: 'hsbc',
    name: 'HSBC Argentina',
    tna: 95,
    tea: 148,
    maxAmount: 11000000,
    maxMonths: 48,
    minAmount: 85000,
  },
  {
    id: 'icbc',
    name: 'ICBC',
    tna: 86,
    tea: 128,
    maxAmount: 8500000,
    maxMonths: 60,
    minAmount: 65000,
  },
  {
    id: 'mercado-pago',
    name: 'Mercado Pago',
    tna: 168,
    tea: 425,
    maxAmount: 5000000,
    maxMonths: 24,
    minAmount: 30000,
  },
  {
    id: 'naranja-x',
    name: 'Naranja X',
    tna: 145,
    tea: 320,
    maxAmount: 4000000,
    maxMonths: 36,
    minAmount: 40000,
  },
];
