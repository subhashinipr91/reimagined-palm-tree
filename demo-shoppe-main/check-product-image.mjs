import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY
);

// Local images that should be used instead of Unsplash URLs
const localImages = [
  '/prd1.jpg',     // Nilavembu Kudineer
  '/prd-2.jpg',    // Maha Boopathy Parpam
  '/prd-3.jpg',    // Moolanivaranam Lehyam
  '/pr-4.png',     // Myzaime Enzyme Syrup
  '/fr.jpg',       // Feroneq Iron Tonic
  '/pr-5.jpg',     // Asmanil Syrup
  '/lc.jpg',       // Linga Chenduram (formerly Cough Relief Syrup)
  '/nt.jpg',       // Narayana Thailam (formerly Herbal Digestive Syrup)
  '/am.jpg',       // Aadathoda Manappagu
  '/al.jpg'        // Ashwagandhi Legiyam
];

async function updateAllProductImages() {
  try {
    console.log('Fetching all products...');
    
    const { data: products, error } = await supabase
      .from('products')
      .select('id, name, images, category');

    if (error) {
      console.error('Error fetching products:', error);
      return;
    }

    console.log(`Found ${products.length} products`);

    // Process each product
    for (const product of products) {
      console.log(`\nProcessing: ${product.name} (${product.id})`);
      console.log(`Current category: ${product.category}`);
      console.log(`Current images: ${product.images}`);

      // Check if any image is from Unsplash
      const hasUnsplashImage = product.images.some(img => img.includes('unsplash.com'));
      
      if (hasUnsplashImage) {
        console.log('Found Unsplash image, updating to local image...');
        
        // Assign a local image based on product
        let localImage;
        switch(product.name) {
          case 'Nilavembu Kudineer':
            localImage = '/prd1.jpg';
            break;
          case 'Maha Boopathy Parpam':
            localImage = '/prd-2.jpg';
            break;
          case 'Moolanivaranam Lehyam':
            localImage = '/prd-3.jpg';
            break;
          case 'Myzaime Enzyme Syrup':
            localImage = '/pr-4.png';
            break;
          case 'Feroneq Iron Tonic':
            localImage = '/fr.jpg';
            break;
          case 'Asmanil Syrup':
            localImage = '/pr-5.jpg';
            break;
          case 'Cough Relief Syrup':
            localImage = '/lc.jpg';
            break;
          case 'Herbal Digestive Syrup':
            localImage = '/nt.jpg';
            break;
          case 'Aadathoda Manappagu':
            localImage = '/am.jpg';
            break;
          case 'Ashwagandhi Legiyam':
            localImage = '/al.jpg';
            break;
          default:
            localImage = localImages[Math.floor(Math.random() * localImages.length)];
            console.log(`Assigning random image to ${product.name}`);
        }

        // Update the product with local image
        const { error: updateError } = await supabase
          .from('products')
          .update({ 
            images: [localImage],
            // Update category for products that should be in syrup category
            category: product.name.includes('Syrup') || product.name === 'Feroneq Iron Tonic' || product.name === 'Herbal Digestive Syrup' || product.name === 'Myzaime Enzyme Syrup' ? 'syrup' : product.category
          })
          .eq('id', product.id);

        if (updateError) {
          console.error(`Error updating ${product.name}:`, updateError);
        } else {
          console.log(`Successfully updated ${product.name} with image ${localImage}`);
        }
      } else {
        console.log('Already using local images, skipping...');
        
        // Still check if category needs updating for syrup products
        const should_be_syrup = product.name.includes('Syrup') || product.name === 'Feroneq Iron Tonic' || product.name === 'Herbal Digestive Syrup' || product.name === 'Myzaime Enzyme Syrup';
        if (should_be_syrup && product.category !== 'syrup') {
          const { error: updateError } = await supabase
            .from('products')
            .update({ category: 'syrup' })
            .eq('id', product.id);
            
          if (updateError) {
            console.error(`Error updating category for ${product.name}:`, updateError);
          } else {
            console.log(`Successfully updated ${product.name} category to syrup`);
          }
        }
      }
    }

    console.log('\nFinished processing all products');
  } catch (error) {
    console.error('Error:', error);
  }
}

// Run the update function
updateAllProductImages();