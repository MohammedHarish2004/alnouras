import siteConfig from '../data/siteConfig.json';

/**
 * Derive display phone number and wa.me chat URL from siteConfig.contactPlaceholders.whatsapp.
 */
export function getWhatsAppDetails(rawValue = siteConfig.contactPlaceholders.whatsapp) {
  const cleaned = String(rawValue || '').replace(/^tel:/i, '').trim();
  const digits = cleaned.replace(/\D/g, '');
  const display = cleaned.startsWith('+') ? cleaned : `+${digits}`;
  const href = `https://wa.me/${digits}?text=${encodeURIComponent(
    'Hello Al Nouras, I would like to enquire about waste collection and transportation services.'
  )}`;
  return { display, href };
}

/**
 * Split slash-separated phone numbers (e.g. "+9714 333171/3338339/3336622/3331606")
 * into individual formatted phone numbers with tel: hrefs.
 */
export function getPhoneNumbers(rawPhone = siteConfig.contactPlaceholders.phone) {
  const parts = String(rawPhone || '')
    .split('/')
    .map((p) => p.trim())
    .filter(Boolean);

  if (parts.length === 0) return [];

  // Extract area prefix (e.g. "+9714 ") from the first item if present
  const firstMatch = parts[0].match(/^(\+?\d+\s+)/);
  const prefix = firstMatch ? firstMatch[1] : '';

  return parts.map((part, idx) => {
    const label = idx > 0 && prefix && !part.startsWith('+') && !part.includes(' ')
      ? `${prefix}${part}`
      : part;
    const digits = label.replace(/[^\d+]/g, '');
    return {
      label,
      href: `tel:${digits}`,
    };
  });
}

/**
 * Group phone numbers into pairs of 2 for two-row icon display.
 */
export function getPhonePairs(rawPhone = siteConfig.contactPlaceholders.phone) {
  const all = getPhoneNumbers(rawPhone);
  const pairs = [];
  for (let i = 0; i < all.length; i += 2) {
    pairs.push(all.slice(i, i + 2));
  }
  return pairs;
}
