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

async function convertToSkincare() {
  try {
    console.log('--- Converting wellness products to skincare ---');
    
    // Get all wellness products first
    const { data: wellnessProducts, error: wellnessError } = await supabase
      .from('products')
      .select('id, name, category')
      .eq('category', 'wellness');

    if (wellnessError) {
      console.error('Error fetching wellness products:', wellnessError);
      return;
    }

    console.log(`Found ${wellnessProducts.length} wellness products:`);
    wellnessProducts.forEach(p => console.log(`  - ${p.name}`));
    
    // Convert two wellness products to skincare
    if (wellnessProducts.length >= 2) {
      const product1 = wellnessProducts[0];
      const product2 = wellnessProducts[1];
      
      console.log(`\nConverting "${product1.name}" to skincare...`);
      const { error: updateError1 } = await supabase
        .from('products')
        .update({ 
          category: 'skincare'
        })
        .eq('id', product1.id);

      if (updateError1) {
        console.error('Error updating first product:', updateError1);
        return;
      }
      
      console.log(`Converting "${product2.name}" to skincare...`);
      const { error: updateError2 } = await supabase
        .from('products')
        .update({ 
          category: 'skincare'
        })
        .eq('id', product2.id);

      if (updateError2) {
        console.error('Error updating second product:', updateError2);
        return;
      }
      
      console.log('Successfully converted 2 products to skincare category');
    } else {
      console.log('Not enough wellness products to convert');
      return;
    }
    
    // Verify by listing all products by category
    console.log('\n--- Final product count by category ---');
    const categories = ['skincare', 'wellness', 'food-pantry'];
    
    for (const category of categories) {
      const { data: categoryProducts, error: categoryError } = await supabase
        .from('products')
        .select('id, name, category')
        .eq('category', category);

      if (categoryError) {
        console.error(`Error fetching ${category} products:`, categoryError);
      } else {
        console.log(`${category}: ${categoryProducts.length} products`);
        categoryProducts.forEach(p => console.log(`  - ${p.name}`));
      }
    }
    
  } catch (error) {
    console.error('Unexpected error:', error);
  }
}

convertToSkincare();