/**
 * Image fetching service and visual utilities
 */

// Curated stock images by category (using Unsplash)
export const STOCK_IMAGES = {
  // Business & Corporate
  'business': [
    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80',
    'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
  ],
  'team': [
    'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=800&q=80',
    'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=80',
    'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80',
  ],
  'success': [
    'https://images.unsplash.com/photo-1533227268428-f9ed0900fb3b?w=800&q=80',
    'https://images.unsplash.com/photo-1529543544277-815c3bfabea1?w=800&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
  ],
  // Technology
  'technology': [
    'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80',
    'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80',
  ],
  'data': [
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&q=80',
  ],
  // Creative & Ideas
  'innovation': [
    'https://images.unsplash.com/photo-1456428746267-a1756408f782?w=800&q=80',
    'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=800&q=80',
    'https://images.unsplash.com/photo-1531746790095-e650eaf8873a?w=800&q=80',
  ],
  // Nature & Inspiration
  'nature': [
    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
    'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=800&q=80',
    'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800&q=80',
  ],
  // Abstract
  'abstract': [
    'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=800&q=80',
    'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=800&q=80',
    'https://images.unsplash.com/photo-1550684376-efcbd6e3f031?w=800&q=80',
  ],
  // Default
  'default': [
    'https://images.unsplash.com/photo-1557683316-973673baf926?w=800&q=80',
    'https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=800&q=80',
    'https://images.unsplash.com/photo-1557682224-5b8590cd9ec5?w=800&q=80',
  ],
};

/**
 * Get a stock image URL based on keyword
 */
export function getStockImage(keyword, index = 0) {
  if (!keyword) {
    const defaultImages = STOCK_IMAGES['default'];
    return defaultImages[index % defaultImages.length];
  }
  
  const keywordLower = keyword.toLowerCase();
  
  // Find matching category
  for (const [category, images] of Object.entries(STOCK_IMAGES)) {
    if (keywordLower.includes(category) || category.includes(keywordLower)) {
      return images[index % images.length];
    }
  }
  
  // Search for partial matches
  const keywords = keywordLower.split(' ');
  for (const word of keywords) {
    for (const [category, images] of Object.entries(STOCK_IMAGES)) {
      if (category.includes(word) || word.includes(category)) {
        return images[index % images.length];
      }
    }
  }
  
  // Default fallback
  const defaultImages = STOCK_IMAGES['default'];
  return defaultImages[index % defaultImages.length];
}

/**
 * Generate gradient backgrounds based on colors
 */
export function generateGradients(primaryColor, secondaryColor) {
  return [
    `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
    `linear-gradient(180deg, ${primaryColor} 0%, ${adjustColor(primaryColor, -30)} 100%)`,
    `radial-gradient(ellipse at 30% 30%, ${secondaryColor} 0%, ${primaryColor} 100%)`,
    `linear-gradient(45deg, ${primaryColor} 0%, ${secondaryColor} 50%, ${adjustColor(primaryColor, 20)} 100%)`,
    `linear-gradient(160deg, ${primaryColor} 0%, ${secondaryColor} 50%, ${primaryColor} 100%)`,
    `radial-gradient(circle at 70% 70%, ${secondaryColor} 0%, ${primaryColor} 70%)`,
  ];
}

/**
 * Generate SVG patterns for visual interest
 */
export function generatePatterns(color) {
  const encodedColor = encodeURIComponent(color);
  return [
    // Subtle dots
    `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle fill='${encodedColor}' cx='10' cy='10' r='1.5' opacity='0.3'/%3E%3C/svg%3E")`,
    // Diagonal lines
    `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 40L40 0' stroke='${encodedColor}' stroke-width='0.5' opacity='0.15'/%3E%3C/svg%3E")`,
    // Waves
    `url("data:image/svg+xml,%3Csvg width='100' height='20' viewBox='0 0 100 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 10 Q25 0 50 10 T100 10' stroke='${encodedColor}' fill='none' stroke-width='1' opacity='0.15'/%3E%3C/svg%3E")`,
    // Grid
    `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='60' height='60' fill='none' stroke='${encodedColor}' stroke-width='0.5' opacity='0.1'/%3E%3C/svg%3E")`,
    // Circles
    `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='40' cy='40' r='30' fill='none' stroke='${encodedColor}' stroke-width='0.5' opacity='0.1'/%3E%3C/svg%3E")`,
    // Plus signs
    `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 10v20M10 20h20' stroke='${encodedColor}' stroke-width='0.5' opacity='0.1'/%3E%3C/svg%3E")`,
  ];
}

/**
 * Adjust color brightness
 */
function adjustColor(color, amount) {
  const hex = color.replace('#', '');
  const num = parseInt(hex, 16);
  const r = Math.min(255, Math.max(0, (num >> 16) + amount));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00FF) + amount));
  const b = Math.min(255, Math.max(0, (num & 0x0000FF) + amount));
  return `#${(1 << 24 | r << 16 | g << 8 | b).toString(16).slice(1)}`;
}

/**
 * Get contrasting text color (black or white)
 */
export function getContrastColor(hexColor) {
  if (!hexColor) return '#FFFFFF';
  const hex = hexColor.replace('#', '');
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? '#1F2937' : '#FFFFFF';
}

/**
 * Generate a color palette from a base color
 */
export function generatePalette(baseColor) {
  return {
    light: adjustColor(baseColor, 60),
    base: baseColor,
    dark: adjustColor(baseColor, -40),
    muted: adjustColor(baseColor, 30) + '80', // With alpha
  };
}

/**
 * Get complementary color
 */
export function getComplementaryColor(hexColor) {
  const hex = hexColor.replace('#', '');
  const r = 255 - parseInt(hex.substr(0, 2), 16);
  const g = 255 - parseInt(hex.substr(2, 2), 16);
  const b = 255 - parseInt(hex.substr(4, 2), 16);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}
