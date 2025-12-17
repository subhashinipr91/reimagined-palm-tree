import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, ChevronDown } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { ProductGrid } from '@/components/products/ProductGrid';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { supabase } from '@/integrations/supabase/client';

interface Product {
  id: string;
  name: string;
  price: number;
  images: string[];
  category: string;
}

const categories = [
  { label: 'All Products', value: '' },
  { label: 'Syrups', value: 'syrup' },
  { label: 'Skincare', value: 'skincare' },
  { label: 'Kudineer', value: 'wellness' },
  // Removed Home category as requested
];

const sortOptions = [
  { label: 'Newest', value: 'newest' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Name: A-Z', value: 'name-asc' },
];

// Define which products should be shown as skincare products
// This is a frontend mapping to simulate having skincare products
const SKINCARE_PRODUCTS = [
  'Aadathoda Manappagu',
  'Ashwagandhi Legiyam',
  'Nilavembu Kudineer'
];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  
  const currentCategory = searchParams.get('category') || '';
  const currentSort = searchParams.get('sort') || 'newest';

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      
      let query = supabase
        .from('products')
        .select('id, name, price, images, category');

      // Handle category filtering based on what's actually in the database
      if (currentCategory && ['syrup', 'skincare', 'wellness'].includes(currentCategory)) {
        if (currentCategory === 'syrup') {
          // For syrup category, include products that should be syrups based on name, category, or specific products
          // This includes:
          // 1. Products currently in food-pantry category
          // 2. Products with "Syrup" in their name
          // 3. Specific products like "Feroneq Iron Tonic" that should be classified as syrups
          query = query.or(
            'category.eq.food-pantry,name.ilike.%Syrup%,name.eq.Feroneq Iron Tonic'
          );
        } else if (currentCategory === 'skincare') {
          // For skincare category, show specific products that we want to classify as skincare
          // This is a frontend workaround since we can't easily update the database
          query = query.in('name', SKINCARE_PRODUCTS);
        } else {
          query = query.eq('category', currentCategory as 'syrup' | 'skincare' | 'wellness' | 'home');
        }
      }

      switch (currentSort) {
        case 'price-asc':
          query = query.order('price', { ascending: true });
          break;
        case 'price-desc':
          query = query.order('price', { ascending: false });
          break;
        case 'name-asc':
          query = query.order('name', { ascending: true });
          break;
        default:
          query = query.order('created_at', { ascending: false });
      }

      const { data } = await query;
      setProducts(data || []);
      setLoading(false);
    }

    fetchProducts();
  }, [currentCategory, currentSort]);

  const handleCategoryChange = (value: string) => {
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set('category', value);
    } else {
      params.delete('category');
    }
    setSearchParams(params);
  };

  const handleSortChange = (value: string) => {
    const params = new URLSearchParams(searchParams);
    params.set('sort', value);
    setSearchParams(params);
  };

  const currentCategoryLabel = categories.find(c => c.value === currentCategory)?.label || 'All Products';
  const currentSortLabel = sortOptions.find(s => s.value === currentSort)?.label || 'Newest';

  return (
    <Layout>
      {/* Header */}
      <section className="py-16 bg-secondary/20">
        <div className="luxury-container text-center">
          <h1 className="luxury-heading mb-4">Our Collection</h1>
          <p className="text-muted-foreground max-w-md mx-auto">
            Discover our carefully curated selection of premium organic products
          </p>
        </div>
      </section>

      {/* Filters & Products */}
      <section className="py-12">
        <div className="luxury-container">
          {/* Filter Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-6 border-b border-border">
            <div className="flex items-center gap-4">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category.value}
                    onClick={() => handleCategoryChange(category.value)}
                    className={`px-4 py-2 text-sm transition-colors ${
                      currentCategory === category.value
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary/50 text-foreground hover:bg-secondary'
                    }`}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="min-w-[180px] justify-between">
                  {currentSortLabel}
                  <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-[180px]">
                {sortOptions.map((option) => (
                  <DropdownMenuItem
                    key={option.value}
                    onClick={() => handleSortChange(option.value)}
                    className={currentSort === option.value ? 'bg-secondary' : ''}
                  >
                    {option.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Results count */}
          <p className="text-sm text-muted-foreground mb-6">
            {loading ? 'Loading...' : `${products.length} products`}
          </p>

          {/* Product Grid */}
          <ProductGrid products={products} loading={loading} />
        </div>
      </section>
    </Layout>
  );
}