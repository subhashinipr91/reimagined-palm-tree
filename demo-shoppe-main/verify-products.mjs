import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

// Load environment variables
dotenv.config();

const SUPABASE_URL = process.env.VITE_SUPABASE_URL;
const SUPABASE_PUBLISHABLE_KEY = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
  console.error('Missing Supabase environment variables');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

async function verifyProductImages() {
  try {
    console.log('--- Verifying current product images ---');
    
    // Get all products
    const { data: products, error: fetchError } = await supabase
      .from('products')
      .select('*');

    if (fetchError) {
      console.error('Error fetching products:', fetchError);
      return;
    }

    console.log(`Found ${products.length} products:`);
    
    products.forEach((product, index) => {
      console.log(`${index + 1}. ${product.name}`);
      console.log(`   ID: ${product.id}`);
      console.log(`   Images: ${JSON.stringify(product.images)}`);
      console.log(`   Category: ${product.category}`);
      console.log(`   Price: $${product.price}`);
      console.log('---');
    });
    
    console.log('\nIf all products show local image paths (like "/prd1.jpg" or "/prd2.png"), then the images have been successfully updated.');
    console.log('If you still see the old images in the admin panel, try refreshing the page.');
  } catch (error) {
    console.error('Unexpected error:', error);
  }
}

verifyProductImages();