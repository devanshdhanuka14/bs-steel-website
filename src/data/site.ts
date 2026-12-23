// Company details used across the whole site. Change them here only.
// Anything left as an empty string shows a [placeholder] on the page.

export const site = {
  name: 'B.S. Steel Traders',
  // Change to the real domain once it is bought.
  url: 'https://www.example.com',

  // false = search engines are told not to list the site. Set to true at launch.
  live: false,

  phone: '', // e.g. '+91 98765 43210'
  whatsapp: '', // digits only, with country code, e.g. '919876543210'
  email: '',
  address: [] as string[], // one entry per line
  gstin: '',
  mapEmbedUrl: '', // Google Maps > Share > Embed a map > the src link
};

export const show = {
  phone: site.phone || '[phone number]',
  email: site.email || '[email]',
  address: site.address.length ? site.address : ['[Gala number, industrial estate]', 'Goregaon East, Mumbai [PIN]'],
  gstin: site.gstin || '[GSTIN]',
};

export const telLink = site.phone ? `tel:${site.phone.replace(/[^+\d]/g, '')}` : '/#contact';
export const mailLink = site.email ? `mailto:${site.email}` : '/#contact';

export function whatsappLink(message = 'Hello, I have an enquiry.') {
  return site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}` : '/#contact';
}
