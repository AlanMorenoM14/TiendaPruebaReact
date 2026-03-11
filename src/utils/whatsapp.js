const WHATSAPP_NUMBER = "573001234567"; // Número de ejemplo colombiano

export function buildWhatsAppLink(product, size) {
  const priceFormatted = new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
  }).format(product.price);

  const message = `🔥 ¡Hola! Quiero comprar:\n\n` +
    `📦 Producto: ${product.name}\n` +
    `📏 Talla: ${size}\n` +
    `💰 Precio: ${priceFormatted}\n\n` +
    `¿Está disponible?`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function formatCOP(price) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
  }).format(price);
}

