import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY
);

async function checkProductCategories() {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('id, name, category')
      .order('name');

    if (error) {
      console.error('Error fetching products:', error);
      return;
    }

    console.log('Current product categories:');
    data.forEach(product => {
      console.log(`- ${product.name}: ${product.category} (${product.id})`);
    });

    // Specifically check Feroneq Iron Tonic
    const feroneqProduct = data.find(p => p.name.includes('Feroneq') || p.name.includes('Iron'));
    if (feroneqProduct) {
      console.log('\nFeroneq Iron Tonic details:');
      console.log(`Name: ${feroneqProduct.name}`);
      console.log(`Category: ${feroneqProduct.category}`);
      console.log(`ID: ${feroneqProduct.id}`);
    } else {
      console.log('\nFeroneq Iron Tonic not found in database');
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

checkProductCategories();