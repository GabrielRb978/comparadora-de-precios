import { useState, useMemo } from 'react';
import { Search, Filter, DollarSign, TrendingUp, TrendingDown, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Product, PRODUCT_CATEGORIES } from '@/lib/index';
import { MOCK_PRODUCTS } from '@/data/index';
import { useExchangeRate } from '@/hooks/useExchangeRate';
import { IMAGES } from '@/assets/images';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

interface ProductSearchProps {
  onProductSelect: (product: Product) => void;
}

export function ProductSearch({ onProductSelect }: ProductSearchProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { exchangeRate, loading: exchangeLoading } = useExchangeRate();

  const filteredProducts = useMemo(() => {
    let products = MOCK_PRODUCTS;

    if (selectedCategory !== 'all') {
      products = products.filter(p => p.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      products = products.filter(p => 
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
      );
    }

    return products;
  }, [searchQuery, selectedCategory]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const convertToUSD = (arsPrice: number) => {
    if (!exchangeRate) return 0;
    return arsPrice / exchangeRate.sell;
  };

  const formatUSD = (usdPrice: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(usdPrice);
  };

  const getCategoryName = (categoryId: string) => {
    const category = PRODUCT_CATEGORIES.find(c => c.id === categoryId);
    return category?.name || categoryId;
  };

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Buscar productos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="w-full md:w-64">
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger>
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Todas las categorías" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas las categorías</SelectItem>
              {PRODUCT_CATEGORIES.map((category) => (
                <SelectItem key={category.id} value={category.id}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="text-sm text-muted-foreground">
        {filteredProducts.length} {filteredProducts.length === 1 ? 'producto encontrado' : 'productos encontrados'}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
        id="productos"
          key={`${selectedCategory}-${searchQuery}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Card className="h-full flex flex-col overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative aspect-square overflow-hidden bg-muted">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-2 right-2">
                    {getCategoryName(product.category)}
                  </Badge>
                </div>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg line-clamp-2">{product.name}</CardTitle>
                  <CardDescription className="flex items-center gap-1 text-xs">
                    <ExternalLink className="h-3 w-3" />
                    MercadoLibre
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Mínimo:</span>
                      <div className="text-right">
                        <div className="font-semibold text-green-600">{formatPrice(product.minPrice)}</div>
                        {exchangeRate && (
                          <div className="text-xs text-muted-foreground">
                            {formatUSD(convertToUSD(product.minPrice))}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Promedio:</span>
                      <div className="text-right">
                        <div className="font-semibold">{formatPrice(product.avgPrice)}</div>
                        {exchangeRate && (
                          <div className="text-xs text-muted-foreground">
                            {formatUSD(convertToUSD(product.avgPrice))}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Máximo:</span>
                      <div className="text-right">
                        <div className="font-semibold text-red-600">{formatPrice(product.maxPrice)}</div>
                        {exchangeRate && (
                          <div className="text-xs text-muted-foreground">
                            {formatUSD(convertToUSD(product.maxPrice))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Diferencia:</span>
                      <span className="font-medium">
                        {formatPrice(product.maxPrice - product.minPrice)}
                      </span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex gap-2">
                  <Button
                    variant="default"
                    className="flex-1"
                    onClick={() => onProductSelect(product)}
                  >
                    Calcular Préstamo
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    asChild
                  >
                    <a
                      href={product.mercadoLibreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {filteredProducts.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <div className="text-muted-foreground">
            No se encontraron productos que coincidan con tu búsqueda.
          </div>
        </motion.div>
      )}
    </div>
  );
}
