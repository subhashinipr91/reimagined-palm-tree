import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Initialize Supabase client
const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY
);

async function verifyProductName() {
  try {
    console.log('Checking current product name...');
    
    // Find the product by ID
    const { data: product, error } = await supabase
      .from('products')
      .select('name')
      .eq('id', '7d7ba872-6e77-4e77-a24b-b46f6ec8c6e4')
      .single();
    
    if (error) {
      console.error('Error fetching product:', error);
      return;
    }
    
    if (!product) {
      console.log('No product found with the specified ID');
      return;
    }
    
    console.log(`Current product name: ${product.name}`);
    
    // If it's still "Cough Relief Syrup", try to update it again
    if (product.name.includes('Cough Relief Syrup')) {
      console.log('Product name not updated yet. Trying again...');
      
      const { error: updateError } = await supabase
        .from('products')
        .update({ name: 'Linga Chenduram' })
        .eq('id', '7d7ba872-6e77-4e77-a24b-b46f6ec8c6e4');
      
      if (updateError) {
        console.error('Error updating product:', updateError);
        return;
      }
      
      console.log('Update request sent. Checking again...');
      
      // Check again
      const { data: updatedProduct, error: verifyError } = await supabase
        .from('products')
        .select('name')
        .eq('id', '7d7ba872-6e77-4e77-a24b-b46f6ec8c6e4')
        .single();
      
      if (verifyError) {
        console.error('Error verifying update:', verifyError);
        return;
      }
      
      console.log(`New product name: ${updatedProduct.name}`);
    } else {
      console.log('Product name has been successfully updated!');
    }
  } catch (error) {
    console.error('Unexpected error:', error);
  }
}

verifyProductName();