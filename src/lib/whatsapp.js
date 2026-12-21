const WHATSAPP_ORDER_NUMBER = '8801838120302';

export const createWhatsAppOrderUrl = (message) =>
  `https://wa.me/${WHATSAPP_ORDER_NUMBER}?text=${encodeURIComponent(message)}`;
