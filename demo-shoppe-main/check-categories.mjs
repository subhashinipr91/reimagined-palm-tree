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

async function checkCategories() {
  try {
    console.log('--- Checking current products and categories ---');
    
    // Get all products
    const { data: products, error: productsError } = await supabase
      .from('products')
      .select('id, name, category')
      .order('category');

    if (productsError) {
      console.error('Error fetching products:', productsError);
      return;
    }

    console.log('All products by category:');
    const categories = {};
    products.forEach(product => {
      if (!categories[product.category]) {
        categories[product.category] = [];
      }
      categories[product.category].push(product.name);
    });
    
    Object.keys(categories).forEach(category => {
      console.log(`\n${category}:`);
      categories[category].forEach(name => {
        console.log(`  - ${name}`);
      });
    });
    
    console.log(`\nTotal products: ${products.length}`);
    
  } catch (error) {
    console.error('Unexpected error:', error);
  }
}

checkCategories();