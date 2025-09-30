import { useEffect } from "react";
import Header from "@/components/header";
import RainAnimation from "@/components/rain-animation";
import FloatingSocial from "@/components/floating-social";
import Typewriter from "@/components/typewriter";
import ProductCard from "@/components/product-card";
import DeveloperCard from "@/components/developer-card";
import { ChevronDown, Crown, Coins, Car, Home, Plane, KeyRound, Shield, Star, Code, Trophy } from "lucide-react";

export default function HomePage() {
  useEffect(() => {
    // Add intersection observer for scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-12');
        }
      });
    }, observerOptions);

    // Observe all product cards for scroll animations
    const cards = document.querySelectorAll('.animate-on-scroll');
    cards.forEach(card => {
      card.classList.add('opacity-0', 'translate-y-12', 'transition-all', 'duration-700');
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  // Product data
  const vipPackages = [
    {
      id: 'vip-bronze',
      name: 'VIP Bronze',
      description: 'Acceso básico a ventajas exclusivas del servidor',
      price: { ars: 2500, usd: 15 },
      image: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250',
      textColor: 'text-yellow-400'
    },
    {
      id: 'vip-silver',
      name: 'VIP Silver',
      description: 'Ventajas premium y acceso a contenido exclusivo',
      price: { ars: 5000, usd: 30 },
      image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250',
      textColor: 'text-gray-300'
    },
    {
      id: 'vip-gold',
      name: 'VIP Gold',
      description: 'Experiencia completa con todos los privilegios',
      price: { ars: 10000, usd: 60 },
      image: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250',
      textColor: 'text-yellow-500'
    }
  ];

  const carOfTheMonth = {
    id: 'auto-del-mes',
    name: 'Lamborghini Aventador SVJ',
    description: 'El vehículo más exclusivo del mes. Edición limitada con rendimiento extremo y diseño incomparable.',
    price: { ars: 35000, usd: 210 },
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500',
    textColor: 'text-yellow-400'
  };

  const coinPackages = [
    {
      id: 'coins-1000',
      name: '1,000 Coins',
      description: 'Monedas del servidor',
      price: { ars: 500, usd: 3 },
      image: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
    },
    {
      id: 'coins-5000',
      name: '5,000 Coins',
      description: 'Paquete popular',
      price: { ars: 2000, usd: 12 },
      image: 'https://images.unsplash.com/photo-1640340434855-6084b1f4901c?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
    },
    {
      id: 'coins-10000',
      name: '10,000 Coins',
      description: 'Mejor valor',
      price: { ars: 3500, usd: 21 },
      image: 'https://pixabay.com/get/g124259e48a67abbf0e7244cb47da6a89d5b09137b6b33d1b7175eb329a07d980f11c0e7f7de3f3ed34141548a499f55c0560e1490c0f6b7a7891ae2e6bcb662e_1280.jpg'
    },
    {
      id: 'coins-25000',
      name: '25,000 Coins',
      description: 'Mega pack',
      price: { ars: 8000, usd: 48 },
      image: 'https://pixabay.com/get/g5bbbe5843806ef3c40af3edd277decbfa138a705822025c41bb41223ab018021c2db52c88ab17efef6cb18a4b6a5bd4a4a2f75083cafd25ec5734c79917f41ee_1280.jpg'
    }
  ];

  const vehicles = [
    {
      id: 'deportivo-rapido',
      name: 'Deportivo Rápido',
      description: 'Velocidad máxima y estilo único',
      price: { ars: 15000, usd: 90 },
      image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250'
    },
    {
      id: 'suv-lujo',
      name: 'SUV de Lujo',
      description: 'Elegancia y potencia combinadas',
      price: { ars: 12000, usd: 72 },
      image: 'https://pixabay.com/get/gd5b82286b2e3f38b310ca455460e957e7d55707ac27778668fe26f93efca8d91954ff91dabde4e4546da59eae07c98f73b3ba76b216be325ac9265f88258fe0d_1280.jpg'
    },
    {
      id: 'clasico-vintage',
      name: 'Clásico Vintage',
      description: 'Estilo retro para coleccionistas',
      price: { ars: 8000, usd: 48 },
      image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250'
    }
  ];

  const mansions = [
    {
      id: 'villa-moderna',
      name: 'Villa Moderna',
      description: 'Diseño contemporáneo con todas las comodidades',
      price: { ars: 50000, usd: 300 },
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250'
    },
    {
      id: 'mansion-elegante',
      name: 'Mansión Elegante',
      description: 'Arquitectura clásica con jardines amplios',
      price: { ars: 75000, usd: 450 },
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250'
    },
    {
      id: 'mega-mansion',
      name: 'Mega Mansión',
      description: 'El máximo lujo y exclusividad',
      price: { ars: 100000, usd: 600 },
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250'
    }
  ];

  const aereos = [
    {
      id: 'helicoptero-vip',
      name: 'Helicóptero VIP',
      description: 'Transporte rápido y exclusivo',
      price: { ars: 80000, usd: 480 },
      image: 'https://pixabay.com/get/g9fa048eb35cbce3c1b40a58bd41d99072c6bcec57d941bbcce085369c0e44a0fe0a8b38e723955df0f13b217824ebd903512c9dfe1a2aadd1a0b2ed6e70b3022_1280.jpg'
    },
    {
      id: 'jet-privado',
      name: 'Jet Privado',
      description: 'Viajes de lujo a cualquier destino',
      price: { ars: 150000, usd: 900 },
      image: 'https://images.unsplash.com/photo-1583425423320-2386622cd2e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250'
    },
    {
      id: 'avion-combate',
      name: 'Avión de Combate',
      description: 'Supremacía aérea absoluta',
      price: { ars: 200000, usd: 1200 },
      image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250'
    }
  ];

  const mafias = [
    {
      id: 'organizacion-menor',
      name: 'Organización Menor',
      description: 'Inicia tu imperio criminal',
      price: { ars: 25000, usd: 150 },
      image: 'https://images.unsplash.com/photo-1516541196182-6bdb0516ed27?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250'
    },
    {
      id: 'familia-establecida',
      name: 'Familia Establecida',
      description: 'Poder e influencia expandidos',
      price: { ars: 60000, usd: 360 },
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250'
    },
    {
      id: 'imperio-criminal',
      name: 'Imperio Criminal',
      description: 'Dominio total del submundo',
      price: { ars: 120000, usd: 720 },
      image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250'
    }
  ];

  const blindados = [
    {
      id: 'suv-blindado',
      name: 'SUV Blindado',
      description: 'Protección y elegancia en uno',
      price: { ars: 45000, usd: 270 },
      image: 'https://images.unsplash.com/photo-1520031441872-265e4ff70366?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250'
    },
    {
      id: 'vehiculo-tactico',
      name: 'Vehículo Táctico',
      description: 'Resistencia militar extrema',
      price: { ars: 70000, usd: 420 },
      image: 'https://images.unsplash.com/photo-1544376664-80b17f09d399?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250'
    },
    {
      id: 'tanque-guerra',
      name: 'Tanque de Guerra',
      description: 'Potencia de fuego devastadora',
      price: { ars: 180000, usd: 1080 },
      image: 'https://images.unsplash.com/photo-1569982175971-d92b01cf8694?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250'
    }
  ];

  const extras = [
    {
      id: 'skin-exclusiva',
      name: 'Skin Exclusiva',
      description: 'Personalización única',
      price: { ars: 3000, usd: 18 },
      image: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
    },
    {
      id: 'boost-xp',
      name: 'Boost XP',
      description: 'Duplica tu experiencia',
      price: { ars: 1500, usd: 9 },
      image: 'https://images.unsplash.com/photo-1587831990711-23ca6441447b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
    },
    {
      id: 'kit-herramientas',
      name: 'Kit Herramientas',
      description: 'Equipamiento esencial',
      price: { ars: 5000, usd: 30 },
      image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
    },
    {
      id: 'pase-premium',
      name: 'Pase Premium',
      description: 'Acceso a todo el contenido',
      price: { ars: 10000, usd: 60 },
      image: 'https://pixabay.com/get/g01b68d19a2601f2ea96f7868e06466614fcaf084099664c92e645a47dc22fc6ac7ff8d17e8089c6e8f3604b51762cb6fc0961026a0fa636d4a55123ce92ab6fd_1280.jpg'
    }
  ];

  const developers = [
    {
      id: 'alejandro-martinez',
      name: 'Alejandro Martínez',
      role: 'Fundador & Lead Developer',
      description: 'Creador de Bahía Roleplay, especialista en desarrollo de servidores y experiencias inmersivas.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200'
    },
    {
      id: 'sofia-rodriguez',
      name: 'Sofía Rodríguez',
      role: 'UI/UX Designer',
      description: 'Responsable del diseño visual y experiencia de usuario, creando interfaces intuitivas y atractivas.',
      image: 'https://pixabay.com/get/gd3d85c4d7f5dd9cec9c453762576e4f304789f072dba7dd93c4579ae04816836f0773658957317363746a44d8d23b7fc7797db465b18e2402d52bd0e7945bb96_1280.jpg'
    },
    {
      id: 'carlos-mendez',
      name: 'Carlos Méndez',
      role: 'Backend Developer',
      description: 'Encargado de la arquitectura del servidor, base de datos y sistemas de pagos integrados.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200'
    }
  ];

  return (
    <div className="min-h-screen text-foreground font-rajdhani">
      {/* Rain Animation Background */}
      <RainAnimation />

      {/* Header */}
      <Header onScrollToSection={scrollToSection} />

      {/* Floating Social Media */}
      <FloatingSocial />

      {/* Hero Section */}
      <section id="inicio" className="relative min-h-screen flex items-center justify-center pt-20">
        <div className="container mx-auto px-6 text-center z-10">
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-orbitron font-black mb-8 neon-text animate-neon-pulse" data-testid="title-main">
            BIENVENID@<br />A BAHÍA ROLEPLAY
          </h1>
          
          <div className="text-2xl md:text-3xl lg:text-5xl font-orbitron font-bold mb-12 h-16 flex items-center justify-center">
            <Typewriter text="EL QUE DOMINA GANA" className="text-accent" />
          </div>

          {/* Social Media Buttons (Mobile) */}
          <div className="flex justify-center space-x-6 md:hidden mb-12">
            <a 
              href="#" 
              className="w-16 h-16 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center neon-glow"
              data-testid="button-instagram-mobile"
            >
              <i className="fab fa-instagram text-white text-2xl"></i>
            </a>
            <a 
              href="#" 
              className="w-16 h-16 rounded-full bg-gradient-to-r from-gray-900 to-gray-700 flex items-center justify-center neon-glow"
              data-testid="button-tiktok-mobile"
            >
              <i className="fab fa-tiktok text-white text-2xl"></i>
            </a>
          </div>

          <button 
            onClick={() => scrollToSection('auto-del-mes')}
            className="animate-bounce cursor-pointer"
            data-testid="button-scroll-down"
          >
            <ChevronDown className="text-4xl text-primary animate-neon-pulse" />
          </button>
        </div>
      </section>

      {/* VIPs Section */}
      <section id="vips" className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-orbitron font-bold text-center mb-16 neon-text" data-testid="title-vips">
            <Crown className="inline mr-4" />
            PAQUETES VIP
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {vipPackages.map((pkg, index) => (
              <div key={pkg.id} className="animate-on-scroll" style={{ animationDelay: `${index * 200}ms` }}>
                <ProductCard {...pkg} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AUTO DEL MES Section */}
      <section id="auto-del-mes" className="py-20 bg-gradient-to-b from-transparent via-primary/5 to-transparent">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-orbitron font-bold text-center mb-16 neon-text" data-testid="title-auto-del-mes">
            <Trophy className="inline mr-4" />
            AUTO DEL MES
          </h2>
          
          <div className="max-w-4xl mx-auto animate-on-scroll">
            <div className="product-card rounded-lg p-8 md:p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-accent text-black px-6 py-2 text-sm font-orbitron font-bold transform rotate-12 translate-x-8 -translate-y-2">
                EDICIÓN LIMITADA
              </div>
              
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <img 
                    src={carOfTheMonth.image} 
                    alt={carOfTheMonth.name} 
                    className="w-full h-64 md:h-80 object-cover rounded-lg"
                    data-testid={`img-product-${carOfTheMonth.id}`}
                  />
                </div>
                
                <div>
                  <h3 className="text-3xl md:text-4xl font-orbitron font-bold mb-4 text-yellow-400" data-testid={`text-name-${carOfTheMonth.id}`}>
                    {carOfTheMonth.name}
                  </h3>
                  <p className="text-lg text-muted-foreground mb-6" data-testid={`text-description-${carOfTheMonth.id}`}>
                    {carOfTheMonth.description}
                  </p>
                  
                  <div className="mb-8">
                    <span className="text-4xl font-bold text-primary" data-testid={`text-price-ars-${carOfTheMonth.id}`}>
                      ${carOfTheMonth.price.ars.toLocaleString()} ARS
                    </span>
                    <span className="text-xl text-muted-foreground ml-3" data-testid={`text-price-usd-${carOfTheMonth.id}`}>
                      / ${carOfTheMonth.price.usd} USD
                    </span>
                  </div>
                  
                  <div className="space-y-4">
                    <button 
                      onClick={() => {
                        const { openMercadoPagoCheckout } = require('@/lib/mercadopago');
                        openMercadoPagoCheckout({
                          title: carOfTheMonth.name,
                          description: carOfTheMonth.description,
                          price: carOfTheMonth.price.ars,
                          quantity: 1
                        });
                      }}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg neon-glow transition-all font-semibold"
                      data-testid={`button-mercadopago-${carOfTheMonth.id}`}
                    >
                      <i className="fas fa-credit-card mr-2"></i>
                      Comprar con MercadoPago
                    </button>
                    <button 
                      onClick={() => window.open('https://discord.gg/bahiaroleplay', '_blank')}
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-lg neon-glow transition-all font-semibold"
                      data-testid={`button-discord-${carOfTheMonth.id}`}
                    >
                      <i className="fab fa-discord mr-2"></i>
                      Comprar en Discord
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COINS Section */}
      <section id="coins" className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-orbitron font-bold text-center mb-16 neon-text" data-testid="title-coins">
            <Coins className="inline mr-4" />
            COINS
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coinPackages.map((pkg, index) => (
              <div key={pkg.id} className="animate-on-scroll" style={{ animationDelay: `${index * 150}ms` }}>
                <ProductCard {...pkg} compact />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vehículos Section */}
      <section id="vehiculos" className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-orbitron font-bold text-center mb-16 neon-text" data-testid="title-vehiculos">
            <Car className="inline mr-4" />
            VEHÍCULOS
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {vehicles.map((vehicle, index) => (
              <div key={vehicle.id} className="animate-on-scroll" style={{ animationDelay: `${index * 200}ms` }}>
                <ProductCard {...vehicle} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mansiones Section */}
      <section id="mansiones" className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-orbitron font-bold text-center mb-16 neon-text" data-testid="title-mansiones">
            <Home className="inline mr-4" />
            MANSIONES
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mansions.map((mansion, index) => (
              <div key={mansion.id} className="animate-on-scroll" style={{ animationDelay: `${index * 200}ms` }}>
                <ProductCard {...mansion} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Aéreos Section */}
      <section id="aereos" className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-orbitron font-bold text-center mb-16 neon-text" data-testid="title-aereos">
            <Plane className="inline mr-4" />
            AÉREOS
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {aereos.map((aereo, index) => (
              <div key={aereo.id} className="animate-on-scroll" style={{ animationDelay: `${index * 200}ms` }}>
                <ProductCard {...aereo} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mafias Section */}
      <section id="mafias" className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-orbitron font-bold text-center mb-16 neon-text" data-testid="title-mafias">
            <KeyRound className="inline mr-4" />
            MAFIAS
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mafias.map((mafia, index) => (
              <div key={mafia.id} className="animate-on-scroll" style={{ animationDelay: `${index * 200}ms` }}>
                <ProductCard {...mafia} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blindados Section */}
      <section id="blindados" className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-orbitron font-bold text-center mb-16 neon-text" data-testid="title-blindados">
            <Shield className="inline mr-4" />
            BLINDADOS
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blindados.map((blindado, index) => (
              <div key={blindado.id} className="animate-on-scroll" style={{ animationDelay: `${index * 200}ms` }}>
                <ProductCard {...blindado} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Extras Section */}
      <section id="extras" className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-orbitron font-bold text-center mb-16 neon-text" data-testid="title-extras">
            <Star className="inline mr-4" />
            EXTRAS
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {extras.map((extra, index) => (
              <div key={extra.id} className="animate-on-scroll" style={{ animationDelay: `${index * 150}ms` }}>
                <ProductCard {...extra} compact />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Desarrolladores Section */}
      <section id="desarrolladores" className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-orbitron font-bold text-center mb-16 neon-text" data-testid="title-desarrolladores">
            <Code className="inline mr-4" />
            DESARROLLADORES
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {developers.map((dev, index) => (
              <div key={dev.id} className="animate-on-scroll" style={{ animationDelay: `${index * 200}ms` }}>
                <DeveloperCard {...dev} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black bg-opacity-50 py-12 border-t border-primary">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center neon-glow">
              <span className="text-2xl font-orbitron font-bold text-black">BR</span>
            </div>
            <span className="text-2xl font-orbitron font-bold neon-text">Bahía Roleplay</span>
          </div>
          
          <p className="text-muted-foreground mb-6">
            El servidor de roleplay más inmersivo de Argentina. Únete a nuestra comunidad y vive una experiencia única.
          </p>
          
          <div className="flex justify-center space-x-8 mb-8">
            <a href="#" className="text-primary hover:text-accent transition-colors" data-testid="link-discord-footer">
              <i className="fab fa-discord text-2xl"></i>
            </a>
            <a href="#" className="text-primary hover:text-accent transition-colors" data-testid="link-instagram-footer">
              <i className="fab fa-instagram text-2xl"></i>
            </a>
            <a href="#" className="text-primary hover:text-accent transition-colors" data-testid="link-tiktok-footer">
              <i className="fab fa-tiktok text-2xl"></i>
            </a>
            <a href="#" className="text-primary hover:text-accent transition-colors" data-testid="link-youtube-footer">
              <i className="fab fa-youtube text-2xl"></i>
            </a>
          </div>
          
          <div className="text-sm text-muted-foreground">
            <p>&copy; 2024 Bahía Roleplay. Todos los derechos reservados.</p>
            <p className="mt-2">Desarrollado con ❤️ para la comunidad de roleplay</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
