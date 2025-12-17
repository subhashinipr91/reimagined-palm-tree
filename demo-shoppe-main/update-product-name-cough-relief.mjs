import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Initialize Supabase client
const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY
);

async function updateProductName() {
  try {
    console.log('Updating product name from "Cough Relief Syrup" to "Linga Chenduram"...');
    
    // Find the product by name
    const { data: products, error: fetchError } = await supabase
      .from('products')
      .select('*')
      .ilike('name', '%Cough Relief Syrup%');
    
    if (fetchError) {
      console.error('Error fetching product:', fetchError);
      return;
    }
    
    if (!products || products.length === 0) {
      console.log('No product found with name containing "Cough Relief Syrup"');
      return;
    }
    
    const product = products[0];
    console.log(`Found product: ${product.name} (ID: ${product.id})`);
    
    // Update the product name
    const { data, error: updateError } = await supabase
      .from('products')
      .update({ name: 'Linga Chenduram' })
      .eq('id', product.id);
    
    if (updateError) {
      console.error('Error updating product:', updateError);
      return;
    }
    
    console.log('Successfully updated product name to "Linga Chenduram"');
    
    // Verify the update
    const { data: updatedProduct, error: verifyError } = await supabase
      .from('products')
      .select('name')
      .eq('id', product.id)
      .single();
    
    if (verifyError) {
      console.error('Error verifying update:', verifyError);
      return;
    }
    
    console.log(`Verification - New product name: ${updatedProduct.name}`);
  } catch (error) {
    console.error('Unexpected error:', error);
  }
}

updateProductName();