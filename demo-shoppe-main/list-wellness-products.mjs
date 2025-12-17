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

async function listWellnessProducts() {
  try {
    console.log('--- Listing wellness products ---');
    
    const { data, error } = await supabase
      .from('products')
      .select('id, name, category')
      .eq('category', 'wellness')
      .order('name');

    if (error) {
      console.error('Error fetching products:', error);
      return;
    }

    console.log('Wellness products:');
    data.forEach(product => {
      console.log(`  ${product.name}`);
    });
    
    console.log(`\nTotal wellness products: ${data.length}`);
  } catch (error) {
    console.error('Unexpected error:', error);
  }
}

listWellnessProducts();