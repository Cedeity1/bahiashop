import { CreditCard } from 'lucide-react';
import { openMercadoPagoCheckout } from '@/lib/mercadopago';

interface ProductCardProps {
  id: string;
  name: string;
  description: string;
  price: {
    ars: number;
    usd: number;
  };
  image: string;
  textColor?: string;
  compact?: boolean;
}

export default function ProductCard({ 
  id, 
  name, 
  description, 
  price, 
  image, 
  textColor = 'text-white',
  compact = false 
}: ProductCardProps) {
  const handleMercadoPagoPayment = () => {
    openMercadoPagoCheckout({
      title: name,
      description,
      price: price.ars,
      quantity: 1
    });
  };

  const handleDiscordPurchase = () => {
    // Open Discord purchase flow
    window.open('https://discord.gg/bahiaroleplay', '_blank');
  };

  return (
    <div className={`product-card rounded-lg ${compact ? 'p-6' : 'p-8'}`} data-testid={`card-product-${id}`}>
      <img 
        src={image} 
        alt={name} 
        className={`w-full ${compact ? 'h-32' : 'h-48'} object-cover rounded mb-${compact ? '4' : '6'}`}
        data-testid={`img-product-${id}`}
      />
      
      <h3 className={`${compact ? 'text-xl' : 'text-2xl'} font-orbitron font-bold mb-${compact ? '2' : '4'} ${textColor}`} data-testid={`text-name-${id}`}>
        {name}
      </h3>
      <p className={`${compact ? 'text-sm' : 'text-base'} text-muted-foreground mb-${compact ? '4' : '6'}`} data-testid={`text-description-${id}`}>
        {description}
      </p>
      
      <div className={`mb-${compact ? '4' : '6'}`}>
        <span className={`${compact ? 'text-xl' : 'text-3xl'} font-bold text-primary`} data-testid={`text-price-ars-${id}`}>
          ${price.ars.toLocaleString()} ARS
        </span>
        <span className={`${compact ? 'text-sm' : 'text-lg'} text-muted-foreground ml-2`} data-testid={`text-price-usd-${id}`}>
          / ${price.usd} USD
        </span>
      </div>
      
      <div className="space-y-4">
        <button 
          onClick={handleMercadoPagoPayment}
          className={`w-full bg-blue-600 hover:bg-blue-700 text-white ${compact ? 'py-2 text-sm' : 'py-3'} rounded-lg neon-glow transition-all`}
          data-testid={`button-mercadopago-${id}`}
        >
          <CreditCard className="inline mr-2 w-4 h-4" />
          {compact ? 'MercadoPago' : 'Comprar con MercadoPago'}
        </button>
        <button 
          onClick={handleDiscordPurchase}
          className={`w-full bg-indigo-600 hover:bg-indigo-700 text-white ${compact ? 'py-2 text-sm' : 'py-3'} rounded-lg neon-glow transition-all`}
          data-testid={`button-discord-${id}`}
        >
          <i className="fab fa-discord mr-2"></i>
          {compact ? 'Discord' : 'Comprar en Discord'}
        </button>
      </div>
    </div>
  );
}
