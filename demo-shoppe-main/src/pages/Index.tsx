import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Shield, Leaf, Award, Heart } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { ProductCard } from '@/components/products/ProductCard';
import { supabase } from '@/integrations/supabase/client';

interface Product {
  id: string;
  name: string;
  price: number;
  images: string[] | null;
  category: string;
}

const values = [
  {
    icon: Shield,
    title: "Authentic Formulations",
    description: "Traditional Siddha recipes passed down through generations with proven efficacy."
  },
  {
    icon: Leaf,
    title: "Natural Ingredients",
    description: "Pure herbs and minerals sourced ethically for maximum therapeutic benefits."
  },
  {
    icon: Award,
    title: "Quality Assured",
    description: "Stringent quality control and modern testing for safety and potency."
  },
  {
    icon: Heart,
    title: "Wellness Focused",
    description: "Holistic approaches to health that nurture body, mind, and spirit."
  }
];

export default function Index() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchFeaturedProducts = async (retryCount = 0) => {
    try {
      console.log('Attempting to fetch featured products...');
      
      // Log environment variables for debugging
      console.log('Supabase URL:', import.meta.env.VITE_SUPABASE_URL);
      console.log('Supabase Key exists:', !!import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY);
      
      const { data, error } = await supabase
        .from('products')
        .select('id, name, price, images, category')
        .eq('featured', true)
        .limit(4);

      console.log('Supabase response:', { data, error });

      if (error) {
        console.error('Error fetching featured products:', error);
        
        // Retry logic for network errors
        if (retryCount < 2 && (error.message.includes('fetch') || error.message.includes('network'))) {
          console.log(`Retrying... (${retryCount + 1}/2)`);
          setTimeout(() => fetchFeaturedProducts(retryCount + 1), 1000 * (retryCount + 1));
          return;
        }
        
        setError(`Failed to load featured products: ${error.message || error.toString()}`);
        setLoading(false);
        return;
      }

      if (data) {
        console.log('Successfully fetched featured products:', data);
        setFeaturedProducts(data);
      } else {
        console.log('No data returned from Supabase');
      }
      setLoading(false);
    } catch (err) {
      console.error('Unexpected error fetching featured products:', err);
      
      // Retry logic for network errors
      if (retryCount < 2 && err instanceof TypeError && err.message.includes('fetch')) {
        console.log(`Retrying... (${retryCount + 1}/2)`);
        setTimeout(() => fetchFeaturedProducts(retryCount + 1), 1000 * (retryCount + 1));
        return;
      }
      
      setError(`Failed to load featured products: ${err instanceof Error ? err.message : 'Unknown error'}`);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(/Gemini_Generated_Image_8yr1hv8yr1hv8yr1.png)',
          }}
        >
          <div className="absolute inset-0 bg-foreground/50" />
        </div>
        
        <div className="relative luxury-container">
          <div className="max-w-2xl space-y-6 animate-fade-in">
            <span className="inline-block text-xs uppercase tracking-[0.3em] text-primary-foreground/80">
              Siddha • Herbal • Natural
            </span>
            <h1 className="luxury-heading text-primary-foreground">
              Ancient Wisdom,
              <br />
              Modern Wellness
            </h1>
            <p className="text-lg text-primary-foreground/90 max-w-md">
              Crescenta Siddha Life Sciences is a trusted name in the field of traditional Siddha and herbal healthcare, dedicated to delivering natural, effective, and quality-driven wellness solutions.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link to="/shop">
                <Button className="luxury-button">
                  Explore Products
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="outline" className="px-8 py-3 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  About Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-secondary/20">
        <div className="luxury-container">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
            <div>
              <h2 className="luxury-subheading mb-2">Featured Products</h2>
              <p className="text-muted-foreground">Our most trusted herbal formulations</p>
            </div>
            <Link to="/shop" className="mt-4 md:mt-0">
              <Button variant="link" className="text-primary p-0">
                View All Products <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="luxury-card overflow-hidden animate-pulse">
                  <div className="aspect-square bg-secondary/50" />
                  <div className="p-4 space-y-3">
                    <div className="h-3 bg-secondary/50 rounded w-1/3" />
                    <div className="h-5 bg-secondary/50 rounded w-2/3" />
                    <div className="h-4 bg-secondary/50 rounded w-1/4" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-2xl mx-auto">
                <h3 className="text-lg font-medium text-red-800 mb-2">Error Loading Products</h3>
                <p className="text-red-700 mb-4">{error}</p>
                <div className="text-sm text-red-600 bg-red-50 p-3 rounded mb-4">
                  <p className="font-medium mb-1">Troubleshooting steps:</p>
                  <ul className="list-disc list-inside text-left space-y-1">
                    <li>Check your internet connection</li>
                    <li>Verify that the Supabase service is accessible</li>
                    <li>Try refreshing the page</li>
                    <li>If the issue persists, contact support</li>
                  </ul>
                </div>
                <div className="flex gap-3 justify-center">
                  <button 
                    onClick={() => window.location.reload()} 
                    className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                  >
                    Reload Page
                  </button>
                  <button 
                    onClick={() => {
                      setError(null);
                      setLoading(true);
                      fetchFeaturedProducts();
                    }}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                  >
                    Retry Fetch
                  </button>
                </div>
              </div>
            </div>
          ) : featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  images={product.images}
                  category={product.category}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <p>No featured products available at the moment.</p>
              <Link to="/shop" className="inline-block mt-4">
                <Button>Browse All Products</Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="luxury-container">
          <div className="text-center mb-16">
            <h2 className="luxury-subheading mb-4">Our Commitment</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We are dedicated to preserving traditional Siddha wisdom while embracing modern 
              scientific standards to deliver authentic, effective, and safe herbal formulations.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
                  <value.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-serif text-lg">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}