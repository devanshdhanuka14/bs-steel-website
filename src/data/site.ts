// Company details used across the whole site. Change them here only.
// Anything left as an empty string shows a [placeholder] on the page.

export const site = {
  name: 'BS STEEL TRADERS LLP',
  // Change to the real domain once it is bought.
  url: 'https://www.example.com',

  // false = search engines are told not to list the site. Set to true at launch.
  live: false,

  phone: '+91 93222 44704', // e.g. '+91 98765 43210'
  landline: '022-49244477', // office number, with the 0 and city code
  whatsapp: '919322244704', // digits only, with country code, e.g. '919876543210'
  email: 'djsteelindia@gmail.com',
  address: ['No. 4, Kamaldeep Industrial Estate', 'Sonawala X Road No. 2, Goregaon (E)', 'Mumbai 400063, India'] as string[], // one entry per line
  gstin: '', // hidden on the site while empty
  mapEmbedUrl:
    'https://www.google.com/maps?q=Kamaldeep+Industrial+Estate,+Sonawala+Cross+Road+No.+2,+Goregaon+East,+Mumbai+400063&output=embed',
};

export const show = {
  phone: site.phone || '[phone number]',
  email: site.email || '[email]',
  address: site.address.length ? site.address : ['[Gala number, industrial estate]', 'Goregaon East, Mumbai [PIN]'],
};

export const telLink = site.phone ? `tel:${site.phone.replace(/[^+\d]/g, '')}` : '/contact/';
export const landlineLink = `tel:+91${site.landline.replace(/\D/g, '').replace(/^0/, '')}`;
export const mailLink = site.email ? `mailto:${site.email}` : '/contact/';

export function whatsappLink(message = 'Hello, I have an enquiry.') {
  return site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}` : '/contact/';
}
