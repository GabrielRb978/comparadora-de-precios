import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Calculator } from 'lucide-react';
import { useState } from 'react';
import { ROUTE_PATHS } from '@/lib/index';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { path: ROUTE_PATHS.HOME, label: 'Inicio' },
    { path: ROUTE_PATHS.ABOUT, label: 'Acerca de' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-50 w-full border-b border-border bg-primary shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <Link to={ROUTE_PATHS.HOME} className="flex items-center gap-2 text-primary-foreground hover:opacity-80 transition-opacity">
              <Calculator className="h-6 w-6" />
              <span className="font-bold text-lg">Calculadora Argentina</span>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `text-sm font-medium transition-colors hover:text-primary-foreground/80 ${
                      isActive ? 'text-primary-foreground' : 'text-primary-foreground/70'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <button
              className="md:hidden text-primary-foreground p-2 hover:bg-primary-foreground/10 rounded-md transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {mobileMenuOpen && (
            <nav className="md:hidden py-4 border-t border-primary-foreground/20">
              <div className="flex flex-col gap-3">
                {navItems.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `text-sm font-medium px-3 py-2 rounded-md transition-colors ${
                        isActive
                          ? 'bg-primary-foreground/20 text-primary-foreground'
                          : 'text-primary-foreground/70 hover:bg-primary-foreground/10 hover:text-primary-foreground'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </nav>
          )}
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="w-full border-t border-border bg-card mt-auto">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Calculator className="h-5 w-5 text-primary" />
                <span className="font-semibold text-foreground">Calculadora Argentina</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Compara precios de productos y calcula préstamos con las mejores tasas de Argentina.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-3">Enlaces</h3>
              <ul className="space-y-2">
                {navItems.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-3">Información</h3>
              <p className="text-sm text-muted-foreground">
                Datos actualizados de MercadoLibre y bancos argentinos. Tipo de cambio actualizado cada 10 minutos.
              </p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-border text-center">
            <p className="text-sm text-muted-foreground">
              © 2026 Calculadora Argentina. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
