import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/Layout';
import { ProductSearch } from '@/components/ProductSearch';
import { LoanCalculator } from '@/components/LoanCalculator';
import { ExchangeRateDisplay } from '@/components/ExchangeRateDisplay';
import { Product } from '@/lib/index';
import { IMAGES } from '@/assets/images';
import { Calculator, TrendingUp, DollarSign, ShoppingCart, CreditCard, BarChart3 } from 'lucide-react';
import { springPresets, fadeInUp, staggerContainer, staggerItem } from '@/lib/motion';

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <Layout>
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={IMAGES.CALCULATOR_HERO_1}
            alt="Calculadora financiera"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background/70" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={springPresets.gentle}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-6 py-3 rounded-full mb-8 backdrop-blur-sm">
              <Calculator className="w-5 h-5" />
              <span className="font-medium">Calculadora Financiera Argentina 2026</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Compará Precios y Préstamos
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed">
              Encontrá el mejor precio para tus productos y calculá cuánto pagarás en cada banco.
              Precios actualizados de MercadoLibre y tasas reales de bancos argentinos.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="#calculadora"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
              >
                <ShoppingCart className="w-5 h-5" />
                Buscar Productos
              </motion.a>
              <motion.a
                href="#como-funciona"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
              >
                <BarChart3 className="w-5 h-5" />
                Cómo Funciona
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-3 gap-8 mb-16"
          >
            <motion.div
              variants={staggerItem}
              className="bg-card p-8 rounded-2xl shadow-lg border border-border hover:shadow-xl transition-all"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <DollarSign className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Tipo de Cambio en Vivo</h3>
              <p className="text-muted-foreground leading-relaxed">
                Cotización USD-ARS actualizada cada 10 minutos desde DolarApi. Todos los precios se muestran en pesos y dólares.
              </p>
            </motion.div>

            <motion.div
              variants={staggerItem}
              className="bg-card p-8 rounded-2xl shadow-lg border border-border hover:shadow-xl transition-all"
            >
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Precios de MercadoLibre</h3>
              <p className="text-muted-foreground leading-relaxed">
                Comparamos precios mínimos, promedio y máximos de productos reales vinculados a MercadoLibre Argentina.
              </p>
            </motion.div>

            <motion.div
              variants={staggerItem}
              className="bg-card p-8 rounded-2xl shadow-lg border border-border hover:shadow-xl transition-all"
            >
              <div className="w-14 h-14 bg-chart-2/10 rounded-xl flex items-center justify-center mb-6">
                <CreditCard className="w-7 h-7 text-chart-2" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Tasas de Bancos Reales</h3>
              <p className="text-muted-foreground leading-relaxed">
                Calculá cuotas y totales con tasas TNA y TEA actualizadas de Banco Nación, Provincia, Galicia y más.
              </p>
            </motion.div>
          </motion.div>

          <div className="flex justify-center mb-12">
            <ExchangeRateDisplay />
          </div>
        </div>
      </section>

      <section id="calculadora" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={springPresets.gentle}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Calculadora de Productos y Préstamos</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Buscá el producto que querés comprar, elegí el plazo de financiamiento y comparamos las opciones de todos los bancos.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={springPresets.gentle}
            >
              <ProductSearch onProductSelect={setSelectedProduct} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={springPresets.gentle}
            >
              <LoanCalculator selectedProduct={selectedProduct} />
            </motion.div>
          </div>
        </div>
      </section>

      <section id="como-funciona" className="py-24 bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={springPresets.gentle}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">¿Cómo Funciona?</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Tres pasos simples para encontrar la mejor opción de financiamiento
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <motion.div
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-card p-8 rounded-2xl shadow-lg border border-border h-full">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mb-6 mx-auto">
                  1
                </div>
                <h3 className="text-2xl font-bold mb-4 text-center">Elegí tu Producto</h3>
                <p className="text-muted-foreground text-center leading-relaxed">
                  Seleccioná la categoría y buscá el producto que querés comprar. Verás precios mínimos, promedio y máximos en ARS y USD.
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="relative"
            >
              <div className="bg-card p-8 rounded-2xl shadow-lg border border-border h-full">
                <div className="w-16 h-16 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-2xl font-bold mb-6 mx-auto">
                  2
                </div>
                <h3 className="text-2xl font-bold mb-4 text-center">Definí el Plazo</h3>
                <p className="text-muted-foreground text-center leading-relaxed">
                  Ingresá en cuántos meses querés pagar. La calculadora te mostrará las opciones de todos los bancos disponibles.
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative"
            >
              <div className="bg-card p-8 rounded-2xl shadow-lg border border-border h-full">
                <div className="w-16 h-16 bg-chart-2 text-white rounded-full flex items-center justify-center text-2xl font-bold mb-6 mx-auto">
                  3
                </div>
                <h3 className="text-2xl font-bold mb-4 text-center">Compará y Elegí</h3>
                <p className="text-muted-foreground text-center leading-relaxed">
                  Comparamos cuota mensual, total a pagar e intereses de cada banco. Elegí la opción que más te convenga.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary/5 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={IMAGES.CALCULATOR_HERO_8}
            alt="Finanzas personales"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background/80" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={springPresets.gentle}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Tomá Decisiones Informadas</h2>
            <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
              Con información actualizada de precios y tasas de interés, podés planificar tus compras y elegir el financiamiento que mejor se adapte a tu presupuesto.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
              <div className="bg-card/80 backdrop-blur-sm p-6 rounded-xl border border-border">
                <div className="text-4xl font-bold text-primary mb-2">10 min</div>
                <div className="text-muted-foreground">Actualización del dólar</div>
              </div>
              <div className="bg-card/80 backdrop-blur-sm p-6 rounded-xl border border-border">
                <div className="text-4xl font-bold text-accent mb-2">10+</div>
                <div className="text-muted-foreground">Bancos comparados</div>
              </div>
              <div className="bg-card/80 backdrop-blur-sm p-6 rounded-xl border border-border">
                <div className="text-4xl font-bold text-chart-2 mb-2">100+</div>
                <div className="text-muted-foreground">Productos disponibles</div>
              </div>
              <div className="bg-card/80 backdrop-blur-sm p-6 rounded-xl border border-border">
                <div className="text-4xl font-bold text-chart-3 mb-2">Real</div>
                <div className="text-muted-foreground">Datos de MercadoLibre</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
