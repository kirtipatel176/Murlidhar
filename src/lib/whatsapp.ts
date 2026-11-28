export const BUSINESS_INFO = {
  name: "Murlidhar Ply & Hardware",
  shortName: "Murlidhar",
  location: "Kapadvanj, Gujarat, India",
  address: "23GJ+4MP, Gayatri Society, Kapadvanj, Gujarat 387620",
  phoneDisplay: "+91 94299 59415",
  phoneHref: "tel:+919429959415",
  whatsappNumber: "919429959415",
  mapsQueryUrl:
    "https://www.google.com/maps/search/?api=1&query=23GJ%2B4MP%2C+Gayatri+Society%2C+Kapadvanj%2C+Gujarat+387620",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildProductEnquiryUrl(productName: string): string {
  const message = `Hello Murlidhar Ply & Hardware, I am interested in ${productName}. Please share the price and availability.`;
  return buildWhatsAppUrl(message);
}

export function buildGeneralEnquiryUrl(topic?: string): string {
  const message = topic
    ? `Hello Murlidhar Ply & Hardware, I would like to enquire about ${topic}. Please share details.`
    : "Hello Murlidhar Ply & Hardware, I would like to enquire about your plywood, laminates, and hardware products.";
  return buildWhatsAppUrl(message);
}
