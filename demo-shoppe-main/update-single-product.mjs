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

async function updateSingleProduct() {
  try {
    console.log('--- Updating a single product for testing ---');
    
    // First, let's find a specific product by name
    const { data: product, error: fetchError } = await supabase
      .from('products')
      .select('*')
      .ilike('name', '%Nilavembu Kudineer%')
      .single();

    if (fetchError) {
      console.error('Error fetching product:', fetchError);
      return;
    }

    console.log('Found product:', product.name);
    console.log('Current images:', product.images);
    
    // Update this specific product
    console.log('Updating with local image...');
    const { error: updateError } = await supabase
      .from('products')
      .update({ 
        images: ['/prd1.jpg']
      })
      .eq('id', product.id);

    if (updateError) {
      console.error('Error updating product:', updateError);
      return;
    }

    console.log('✓ Update command sent successfully');
    
    // Now let's verify by fetching the product again
    console.log('Verifying update...');
    const { data: updatedProduct, error: verifyError } = await supabase
      .from('products')
      .select('*')
      .ilike('name', '%Nilavembu Kudineer%')
      .single();

    if (verifyError) {
      console.error('Error verifying update:', verifyError);
      return;
    }

    console.log('Updated product images:', updatedProduct.images);
    
    if (updatedProduct.images[0] === '/prd1.jpg') {
      console.log('✓ Verification successful - image updated correctly!');
    } else {
      console.log('✗ Verification failed - image not updated');
    }
  } catch (error) {
    console.error('Unexpected error:', error);
  }
}

updateSingleProduct();