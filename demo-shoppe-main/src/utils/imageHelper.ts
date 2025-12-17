// Utility functions for handling product images correctly in different environments

/**
 * Get the correct image URL for a product
 * Handles both local development and production environments
 */
export const getProductImageUrl = (imageUrl: string | undefined, productId: string): string => {
  // If no image or using placeholder, use a default local image
  if (!imageUrl) {
    return '/placeholder.svg';
  }
  
  // If the image is from Unsplash (not updated), use local images
  if (imageUrl.includes('unsplash.com')) {
    // Map product IDs to local images (more reliable than names)
    const productIdMap: Record<string, string> = {
      '61b15f88-a48b-4be5-a0c1-7e1b520fe117': '/prd1.jpg',           // Nilavembu Kudineer
      'c8e441ba-9459-40c2-8782-fb95b4dee58c': '/prd-2.jpg',          // Maha Boopathy Parpam
      '7c60bda3-9461-45d8-af14-062f695182ee': '/prd-3.jpg',          // Moolanivaranam Lehyam
      'f3507db6-7dec-4d20-b884-f2c2cb2a06e5': '/pr-4.png',           // Myzaime Enzyme Syrup
      'f847e37f-3b50-41df-b00e-2e8be676abcf': '/fr.jpg',             // Feroneq Iron Tonic
      'a9e1bfc3-cab9-4182-ac76-e6baec9b2d0c': '/pr-5.jpg',           // Asmanil Syrup (will show as Pavala Parpam Tablet)
      '7d7ba872-6e77-4e77-a24b-b46f6ec8c6e4': '/lc.jpg',             // Linga Chenduram (formerly Cough Relief Syrup)
      'e46b4b73-e09d-4278-9f5d-581ff5166140': '/nt.jpg',             // Narayana Thailam (formerly Herbal Digestive Syrup)
      '8438bb50-dfff-4636-9d5f-332f1dcc40ad': '/am.jpg',             // Aadathoda Manappagu
      '8c682c78-f746-49a4-93da-9fbe93e8806e': '/al.jpg'              // Ashwagandhi Legiyam
    };
    
    return productIdMap[productId] || '/placeholder.svg';
  }
  
  // For absolute URLs (including those from our own domain), use as-is
  if (imageUrl.startsWith('http')) {
    return imageUrl;
  }
  
  // For relative paths, ensure they start with /
  if (imageUrl.startsWith('/')) {
    return imageUrl;
  }
  
  // Otherwise use the provided image URL
  return imageUrl;
};

/**
 * Get the display name for a product with special case handling
 */
export const getProductDisplayName = (productId: string, productName: string): string => {
  // Special cases for product names
  if (productId === 'a9e1bfc3-cab9-4182-ac76-e6baec9b2d0c') {
    return 'Pavala Parpam Tablet';
  }
  if (productId === '7d7ba872-6e77-4e77-a24b-b46f6ec8c6e4') {
    return 'Linga Chenduram';
  }
  if (productId === 'e46b4b73-e09d-4278-9f5d-581ff5166140') {
    return 'Narayana Thailam';
  }
  return productName;
};