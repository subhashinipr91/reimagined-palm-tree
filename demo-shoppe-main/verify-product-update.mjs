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

async function verifyProductUpdate() {
  try {
    console.log('--- Verifying product update ---');
    
    // Let's find the product by the new name
    const { data: products, error: fetchError } = await supabase
      .from('products')
      .select('*')
      .ilike('name', '%Pavala Parpam Tablet%');

    if (fetchError) {
      console.error('Error fetching product:', fetchError);
      return;
    }

    if (!products || products.length === 0) {
      console.log('No product found with name "Pavala Parpam Tablet"');
      // Let's check all products to see what's in the database
      const { data: allProducts, error: allFetchError } = await supabase
        .from('products')
        .select('*');
      
      if (allFetchError) {
        console.error('Error fetching all products:', allFetchError);
        return;
      }
      
      console.log('All products in database:');
      allProducts.forEach((product, index) => {
        console.log(`${index + 1}. ${product.name} - ${product.images[0] || 'No image'}`);
      });
      return;
    }

    const product = products[0];
    console.log('Found product with new name:');
    console.log('Name:', product.name);
    console.log('ID:', product.id);
    console.log('Images:', product.images);
    
  } catch (error) {
    console.error('Unexpected error:', error);
  }
}

verifyProductUpdate();