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

async function updateProductName() {
  try {
    console.log('--- Updating product name from "Asmanil Syrup" to "Pavala Parpam Tablet" ---');
    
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
    
    // Update the product name
    const { error: updateError } = await supabase
      .from('products')
      .update({ 
        name: 'Pavala Parpam Tablet'
      })
      .eq('id', product.id);

    if (updateError) {
      console.error('Error updating product name:', updateError);
      return;
    }

    console.log('Successfully updated product name to: Pavala Parpam Tablet');
  } catch (error) {
    console.error('Unexpected error:', error);
  }
}

updateProductName();