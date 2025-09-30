// MercadoPago Integration
// This module handles the MercadoPago Checkout Pro integration

interface CheckoutData {
  title: string;
  description: string;
  price: number;
  quantity: number;
}

export function openMercadoPagoCheckout(data: CheckoutData) {
  // Get the public key from environment variables
  const publicKey = import.meta.env.VITE_MERCADOPAGO_PUBLIC_KEY;
  
  if (!publicKey) {
    console.error('MercadoPago public key not found in environment variables');
    alert('Error de configuración de MercadoPago. Contacta al administrador.');
    return;
  }

  try {
    // Initialize MercadoPago SDK
    // @ts-ignore - MercadoPago SDK loaded via script tag
    const mp = new MercadoPago(publicKey, {
      locale: 'es-AR'
    });

    // Create preference data
    const preference = {
      items: [
        {
          title: data.title,
          description: data.description,
          unit_price: data.price,
          quantity: data.quantity,
          currency_id: 'ARS'
        }
      ],
      back_urls: {
        success: `${window.location.origin}/payment/success`,
        failure: `${window.location.origin}/payment/failure`,
        pending: `${window.location.origin}/payment/pending`
      },
      auto_return: 'approved',
      external_reference: `bahia-rp-${Date.now()}`,
      notification_url: `${window.location.origin}/api/mercadopago/webhook`,
      statement_descriptor: 'BAHIA ROLEPLAY'
    };

    // Create checkout button or redirect to MercadoPago
    mp.checkout({
      preference: preference,
      render: {
        container: 'mercadopago-button',
        label: 'Pagar con MercadoPago'
      },
      theme: {
        elementsColor: '#00FFFF',
        headerColor: '#0A0A0F'
      }
    });

    // Alternative: Direct redirect approach
    // You can use this if the above method doesn't work
    // window.open(`https://www.mercadopago.com.ar/checkout/v1/redirect?pref_id=${preferenceId}`, '_blank');
    
  } catch (error) {
    console.error('Error initializing MercadoPago checkout:', error);
    alert('Error al inicializar el checkout de MercadoPago. Por favor, intenta nuevamente.');
  }
}

// Initialize MercadoPago SDK when the page loads
export function initializeMercadoPago() {
  if (typeof window !== 'undefined' && !document.getElementById('mercadopago-sdk')) {
    const script = document.createElement('script');
    script.id = 'mercadopago-sdk';
    script.src = 'https://sdk.mercadopago.com/js/v2';
    script.async = true;
    script.onload = () => {
      console.log('MercadoPago SDK loaded successfully');
    };
    script.onerror = () => {
      console.error('Failed to load MercadoPago SDK');
    };
    document.head.appendChild(script);
  }
}

// Call this function when the app starts
if (typeof window !== 'undefined') {
  initializeMercadoPago();
}
