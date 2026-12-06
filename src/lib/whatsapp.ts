export const BUSINESS_INFO = {
  name: "Murlidhar Ply & Hardware",
  shortName: "Murlidhar",
  location: "Kapadvanj, Gujarat, India",
  address: "23GJ+4MP, Gayatri Society, Kapadvanj, Gujarat 387620",
  phoneDisplay: "+91 6352 024 517",
  phoneHref: "tel:+916352024517",
  whatsappNumber: "916352024517",
  mapsQueryUrl: "https://maps.app.goo.gl/NNe1rh1PtV9L8SKC9",
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s23.0253414,73.0816991!6i17",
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
