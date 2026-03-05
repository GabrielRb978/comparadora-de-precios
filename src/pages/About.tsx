import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Calculator, TrendingUp, Shield, Clock, DollarSign, BarChart3 } from "lucide-react";
import { ROUTE_PATHS } from "@/lib/index";
import { IMAGES } from "@/assets/images";
import { springPresets, fadeInUp, staggerContainer, staggerItem } from "@/lib/motion";

export default function About() {
  const features = [
    {
      icon: Calculator,
      title: "Calculadora Inteligente",
      description: "Compara precios mínimos, promedio y máximos de productos en tiempo real vinculados a MercadoLibre."
    },
    {
      icon: TrendingUp,
      title: "Tasas de Interés Actualizadas",
      description: "Información actualizada de tasas de interés de bancos argentinos para préstamos personales."
    },
    {
      icon: DollarSign,
      title: "Conversión USD-ARS",
      description: "Tipo de cambio actualizado cada 10 minutos desde fuentes confiables para cálculos precisos."
    },
    {
      icon: BarChart3,
      title: "Comparación de Préstamos",
      description: "Visualiza cuotas mensuales, totales a pagar y encuentra el banco con la mejor tasa para tu financiamiento."
    },
    {
      icon: Shield,
      title: "Datos Confiables",
      description: "Información verificada de MercadoLibre, DolarApi y bancos oficiales argentinos."
    },
    {
      icon: Clock,
      title: "Ahorra Tiempo",
      description: "Toma decisiones financieras informadas en minutos, no en horas de investigación."
    }
  ];

  const dataSources = [
    {
      name: "MercadoLibre API",
      description: "Precios de productos, categorías y búsqueda en tiempo real",
      url: "https://api.mercadolibre.com/sites/MLA/search?q=r"
    },
    {
      name: "DolarApi",
      description: "Cotización del dólar oficial y blue actualizada cada 10 minutos",
      url: "https://dolarapi.com/v1/dolares/oficial"
    },
    {
      name: "Bancos Argentinos",
      description: "Tasas de interés oficiales de Banco Nación, Provincia, Galicia, Santander y más",
      url: "#"
    }
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-b from-background via-background to-primary/5">
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src={IMAGES.PESO_ARGENTINO_3} 
              alt="Pesos argentinos" 
              className="w-full h-full object-cover opacity-10"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background/90" />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={springPresets.gentle}
              className="max-w-4xl mx-auto text-center"
            >
              <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Sobre Nuestra Calculadora
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Una herramienta diseñada para ayudar a los argentinos a tomar decisiones financieras inteligentes al comparar precios de productos y opciones de financiamiento.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="max-w-6xl mx-auto"
            >
              <motion.h2 
                variants={staggerItem}
                className="text-4xl font-bold text-center mb-12"
              >
                ¿Cómo Funciona?
              </motion.h2>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <motion.div
                      key={index}
                      variants={staggerItem}
                      className="bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]"
                    >
                      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                        <Icon className="w-7 h-7 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold mb-3">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-b from-transparent to-primary/5">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={springPresets.gentle}
              className="max-w-5xl mx-auto"
            >
              <h2 className="text-4xl font-bold text-center mb-12">
                Fuentes de Datos Confiables
              </h2>

              <div className="grid md:grid-cols-3 gap-6">
                {dataSources.map((source, index) => (
                  <motion.div
                    key={index}
                    variants={fadeInUp}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                    transition={{ ...springPresets.gentle, delay: index * 0.1 }}
                    className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors"
                  >
                    <h3 className="text-lg font-semibold mb-3 text-primary">
                      {source.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {source.description}
                    </p>
                    {source.url !== "#" && (
                      <a 
                        href={source.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-sm text-accent hover:underline inline-flex items-center gap-1"
                      >
                        Visitar sitio
                      </a>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-16 relative overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src={IMAGES.PRODUCTOS_SHOPPING_6} 
              alt="Productos de compras" 
              className="w-full h-full object-cover opacity-10"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background" />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={springPresets.gentle}
              className="max-w-4xl mx-auto"
            >
              <h2 className="text-4xl font-bold text-center mb-8">
                Beneficios para Usuarios Argentinos
              </h2>

              <div className="bg-card/80 backdrop-blur-sm border border-border rounded-2xl p-8 md:p-12 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-primary font-bold">1</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Decisiones Informadas</h3>
                    <p className="text-muted-foreground">
                      Compara precios de productos en diferentes rangos y encuentra la mejor opción según tu presupuesto.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-primary font-bold">2</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Planificación Financiera</h3>
                    <p className="text-muted-foreground">
                      Calcula cuotas mensuales y totales a pagar antes de solicitar un préstamo, evitando sorpresas.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-primary font-bold">3</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Ahorro de Dinero</h3>
                    <p className="text-muted-foreground">
                      Identifica el banco con la tasa de interés más baja y ahorra miles de pesos en intereses.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-primary font-bold">4</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Actualización Constante</h3>
                    <p className="text-muted-foreground">
                      Tipo de cambio actualizado cada 10 minutos para cálculos precisos en pesos y dólares.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={springPresets.gentle}
              className="max-w-3xl mx-auto text-center"
            >
              <h2 className="text-3xl font-bold mb-6">
                Comienza a Ahorrar Hoy
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Usa nuestra calculadora para comparar precios y opciones de financiamiento. Toma decisiones financieras inteligentes con información actualizada y confiable.
              </p>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to={ROUTE_PATHS.HOME}
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-semibold hover:bg-primary/90 transition-colors shadow-lg"
                >
                  <Calculator className="w-5 h-5" />
                  Ir a la Calculadora
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </div>
    </Layout>
  );
}