import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Header({ onScrollToSection }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'vips', label: 'VIPs' },
    { id: 'coins', label: 'Coins' },
    { id: 'vehiculos', label: 'Vehículos' },
    { id: 'mansiones', label: 'Mansiones' },
    { id: 'aereos', label: 'Aéreos' },
    { id: 'mafias', label: 'Mafias' },
    { id: 'blindados', label: 'Blindados' },
    { id: 'extras', label: 'Extras' },
    { id: 'desarrolladores', label: 'Desarrolladores' }
  ];

  const handleNavClick = (sectionId: string) => {
    onScrollToSection(sectionId);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 w-full z-50 glass-effect">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button 
            onClick={() => handleNavClick('inicio')}
            className="flex items-center space-x-3"
            data-testid="button-logo"
          >
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center neon-glow">
              <span className="text-xl font-orbitron font-bold text-black">BR</span>
            </div>
            <span className="text-xl font-orbitron font-bold neon-text">Bahía Roleplay</span>
          </button>

          {/* Desktop Navigation Menu */}
          <div className="hidden lg:flex space-x-8">
            {navigationItems.slice(0, 4).map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="hover:text-primary transition-colors"
                data-testid={`nav-${item.id}`}
              >
                {item.label}
              </button>
            ))}
            <div className="relative group">
              <button className="hover:text-primary transition-colors" data-testid="nav-productos">
                Productos
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-card border border-border rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                {navigationItems.slice(4, -1).map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className="block w-full text-left px-4 py-2 hover:bg-muted rounded"
                    data-testid={`nav-${item.id}`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
            <button
              onClick={() => handleNavClick('desarrolladores')}
              className="hover:text-primary transition-colors"
              data-testid="nav-desarrolladores"
            >
              Desarrolladores
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden text-2xl"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 space-y-4 bg-card border border-border rounded-lg p-4">
            {navigationItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="block w-full text-left hover:text-primary transition-colors"
                data-testid={`nav-mobile-${item.id}`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
