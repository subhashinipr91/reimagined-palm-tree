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

async function addSkincareProducts() {
  try {
    console.log('--- Adding skincare products ---');
    
    // Define skincare products to add
    const skincareProducts = [
      {
        name: 'Neem Face Wash',
        description: 'Natural neem-based face wash for clear, healthy skin. Helps reduce acne and blemishes while maintaining skin\'s natural moisture balance.',
        price: 149.00,
        stock: 50,
        category: 'skincare',
        images: ['/prd-2.jpg'],
        featured: false
      },
      {
        name: 'Turmeric Skin Cream',
        description: 'Rich turmeric-infused cream for radiant skin. Reduces dark spots, evens skin tone, and provides deep nourishment.',
        price: 199.00,
        stock: 30,
        category: 'skincare',
        images: ['/prd-3.jpg'],
        featured: true
      },
      {
        name: 'Aloe Vera Gel',
        description: 'Pure aloe vera gel for soothing and hydrating skin. Perfect for sunburn relief and daily moisturization.',
        price: 129.00,
        stock: 40,
        category: 'skincare',
        images: ['/pr-5.jpg'],
        featured: false
      }
    ];

    // Insert products
    console.log('Adding skincare products...');
    const { data, error } = await supabase
      .from('products')
      .insert(skincareProducts)
      .select();

    if (error) {
      console.error('Error adding products:', error);
      return;
    }

    console.log('✓ Successfully added skincare products:');
    data.forEach(product => {
      console.log(`  - ${product.name} (${product.category})`);
    });
    
    // Verify by listing all products
    console.log('\n--- Verifying all products ---');
    const { data: allProducts, error: listError } = await supabase
      .from('products')
      .select('id, name, category')
      .order('name');

    if (listError) {
      console.error('Error listing products:', listError);
      return;
    }

    console.log('All products:');
    allProducts.forEach(product => {
      console.log(`${product.id} - ${product.name} (${product.category})`);
    });
    
  } catch (error) {
    console.error('Unexpected error:', error);
  }
}

addSkincareProducts();