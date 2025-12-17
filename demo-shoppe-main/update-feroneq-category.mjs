import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

// Use service role key for administrative operations
const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY
);

async function updateFeroneqCategory() {
  try {
    console.log('Attempting to update Feroneq Iron Tonic category...');
    
    // First, let's see what categories are available by trying to fetch products
    console.log('Fetching current products and categories...');
    const { data: allProducts, error: fetchError } = await supabase
      .from('products')
      .select('id, name, category')
      .order('name');

    if (fetchError) {
      console.error('Error fetching products:', fetchError);
      return;
    }

    console.log('Current products:');
    allProducts.forEach(product => {
      console.log(`- ${product.name} (${product.category}) [${product.id}]`);
    });

    // Try to update using the existing category values
    // Since we saw that 'food-pantry' was converted to 'syrup' in a previous migration,
    // let's check if 'syrup' is now a valid category
    
    // Let's try a different approach - update based on the ID we know
    const feroneqId = 'f847e37f-3b50-41df-b00e-2e8be676abcf';
    console.log(`\nTrying to update product with ID: ${feroneqId}`);
    
    // Try updating with a known valid category first
    const { data, error } = await supabase
      .from('products')
      .update({ category: 'wellness' }) // Using a known valid category
      .eq('id', feroneqId)
      .select();

    if (error) {
      console.error('Error updating product with wellness category:', error);
    } else {
      console.log('Successfully updated product to wellness category');
    }
    
    // Now let's check what categories are actually available by querying the enum
    console.log('\nChecking available categories by examining existing data...');
    const categories = [...new Set(allProducts.map(p => p.category))];
    console.log('Available categories:', categories);
    
  } catch (error) {
    console.error('Error:', error);
  }
}

updateFeroneqCategory();