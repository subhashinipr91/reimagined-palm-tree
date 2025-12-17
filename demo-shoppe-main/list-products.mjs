import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY
);

async function listProducts() {
  try {
    // Check all products
    const { data: allData, error: allError } = await supabase
      .from('products')
      .select('id, name, category, featured')
      .order('name');

    if (allError) {
      console.error('Error fetching products:', allError);
      return;
    }

    console.log('All products:');
    allData.forEach(product => {
      console.log(`${product.id} - ${product.name} (${product.category}) - Featured: ${product.featured || false}`);
    });
    
    // Check featured products specifically
    const { data: featuredData, error: featuredError } = await supabase
      .from('products')
      .select('id, name, category, featured')
      .eq('featured', true)
      .order('name');

    if (featuredError) {
      console.error('Error fetching featured products:', featuredError);
      return;
    }

    console.log('\nFeatured products:');
    if (featuredData.length === 0) {
      console.log('No products are currently marked as featured.');
    } else {
      featuredData.forEach(product => {
        console.log(`${product.id} - ${product.name} (${product.category})`);
      });
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

listProducts();