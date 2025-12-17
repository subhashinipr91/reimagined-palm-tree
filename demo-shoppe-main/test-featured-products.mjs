import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

console.log('Testing featured products fetch...');

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function testFeaturedProducts() {
  try {
    console.log('Fetching featured products...');
    
    const { data, error } = await supabase
      .from('products')
      .select('id, name, price, images, category')
      .eq('featured', true)
      .limit(4);

    if (error) {
      console.error('Error fetching featured products:', error);
      return;
    }

    console.log('Featured products fetched successfully!');
    console.log('Number of featured products:', data.length);
    console.log('Featured products data:');
    data.forEach((product, index) => {
      console.log(`  ${index + 1}. ${product.name} (${product.id}) - ${product.category}`);
    });
  } catch (error) {
    console.error('Failed to fetch featured products:', error);
  }
}

testFeaturedProducts();