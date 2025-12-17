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

async function updateProductComprehensive() {
  try {
    console.log('--- Updating product comprehensively ---');
    
    // First, let's find the product by the old name
    const { data: products, error: fetchError } = await supabase
      .from('products')
      .select('*')
      .ilike('name', '%Asmanil Syrup%');

    if (fetchError) {
      console.error('Error fetching product:', fetchError);
      return;
    }

    if (!products || products.length === 0) {
      console.log('No product found with name containing "Asmanil Syrup"');
      return;
    }

    const product = products[0];
    console.log('Found product:', product.name);
    console.log('Product ID:', product.id);
    console.log('Current images:', product.images);
    
    // Update both the product name and image
    const { data, error: updateError } = await supabase
      .from('products')
      .update({ 
        name: 'Pavala Parpam Tablet',
        images: ['/pr-5.jpg']  // Set the image directly
      })
      .eq('id', product.id)
      .select();

    if (updateError) {
      console.error('Error updating product:', updateError);
      return;
    }

    console.log('Successfully updated product:');
    console.log('New name:', data[0].name);
    console.log('New images:', data[0].images);
  } catch (error) {
    console.error('Unexpected error:', error);
  }
}

updateProductComprehensive();