import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY
);

async function testCategoryFilter() {
  try {
    console.log('Testing category filter for syrup products...');
    
    // Test 1: Get all products
    console.log('\n--- All Products ---');
    const { data: allProducts, error: allError } = await supabase
      .from('products')
      .select('id, name, category')
      .order('name');

    if (allError) {
      console.error('Error fetching all products:', allError);
      return;
    }

    allProducts.forEach(product => {
      console.log(`${product.name} - ${product.category} (${product.id})`);
    });

    // Test 2: Test the specific query we're using for syrup category
    console.log('\n--- Testing syrup category query ---');
    let query = supabase
      .from('products')
      .select('id, name, category');
      
    // This is the same logic we use in the Shop component
    query = query.or('category.eq.syrup,category.eq.food-pantry');
    
    const { data: syrupProducts, error: syrupError } = await query;

    if (syrupError) {
      console.error('Error fetching syrup products:', syrupError);
      return;
    }

    console.log(`Found ${syrupProducts.length} syrup/food-pantry products:`);
    syrupProducts.forEach(product => {
      console.log(`- ${product.name} (${product.category})`);
    });

    // Test 3: Try a simpler query for just food-pantry
    console.log('\n--- Testing food-pantry only ---');
    const { data: pantryProducts, error: pantryError } = await supabase
      .from('products')
      .select('id, name, category')
      .eq('category', 'food-pantry');

    if (pantryError) {
      console.error('Error fetching food-pantry products:', pantryError);
      return;
    }

    console.log(`Found ${pantryProducts.length} food-pantry products:`);
    pantryProducts.forEach(product => {
      console.log(`- ${product.name} (${product.category})`);
    });

  } catch (error) {
    console.error('Error:', error);
  }
}

testCategoryFilter();