import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY
);

async function testNewFilter() {
  try {
    console.log('Testing new category filter approach...');
    
    // Test the new query approach that matches products that should be syrups
    console.log('\n--- Testing new syrup filter (food-pantry OR name contains "Syrup") ---');
    const { data: syrupProducts, error: syrupError } = await supabase
      .from('products')
      .select('id, name, category')
      .or('category.eq.food-pantry,name.ilike.%Syrup%')
      .order('name');

    if (syrupError) {
      console.error('Error fetching syrup products:', syrupError);
      return;
    }

    console.log(`Found ${syrupProducts.length} products that should be syrups:`);
    syrupProducts.forEach(product => {
      console.log(`- ${product.name} (${product.category})`);
    });

    // Let's also test each condition separately to make sure they work
    console.log('\n--- Testing food-pantry only ---');
    const { data: pantryProducts, error: pantryError } = await supabase
      .from('products')
      .select('id, name, category')
      .eq('category', 'food-pantry')
      .order('name');

    if (pantryError) {
      console.error('Error fetching food-pantry products:', pantryError);
      return;
    }

    console.log(`Found ${pantryProducts.length} food-pantry products:`);
    pantryProducts.forEach(product => {
      console.log(`- ${product.name} (${product.category})`);
    });

    console.log('\n--- Testing name contains "Syrup" ---');
    const { data: syrupNameProducts, error: syrupNameError } = await supabase
      .from('products')
      .select('id, name, category')
      .ilike('name', '%Syrup%')
      .order('name');

    if (syrupNameError) {
      console.error('Error fetching products with "Syrup" in name:', syrupNameError);
      return;
    }

    console.log(`Found ${syrupNameProducts.length} products with "Syrup" in name:`);
    syrupNameProducts.forEach(product => {
      console.log(`- ${product.name} (${product.category})`);
    });

  } catch (error) {
    console.error('Error:', error);
  }
}

testNewFilter();