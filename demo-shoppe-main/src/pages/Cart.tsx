import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { supabase } from '@/integrations/supabase/client';
import { formatCurrency } from '@/lib/currency';
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { getProductImageUrl, getProductDisplayName } from '@/utils/imageHelper';

interface Product {
  id: string;
  name: string;
  price: number;
  images: string[] | null;
  stock: number;
}

interface CartItem {
  id: string;
  product_id: string;
  quantity: number;
  product: Product;
}

export default function Cart() {
  const { items, removeFromCart, updateQuantity, clearCart, loading: cartLoading } = useCart();
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<Record<string, Product>>({});

  useEffect(() => {
    const fetchProducts = async () => {
      if (items.length === 0) {
        setLoading(false);
        return;
      }

      const productIds = items.map(item => item.product_id);
      const { data, error } = await supabase
        .from('products')
        .select('id, name, price, images, stock')
        .in('id', productIds);

      if (error) {
        console.error('Error fetching products:', error);
      } else if (data) {
        const productMap = data.reduce((acc, product) => {
          acc[product.id] = product;
          return acc;
        }, {} as Record<string, Product>);
        setProducts(productMap);
      }
      setLoading(false);
    };

    fetchProducts();
  }, [items]);

  const totalPrice = items.reduce((sum, item) => {
    const product = products[item.product_id] || item.product;
    return sum + (product.price * item.quantity);
  }, 0);

  if (cartLoading || loading) {
    return (
      <Layout>
        <div className="luxury-container py-12">
          <h1 className="luxury-subheading mb-8">Your Cart</h1>
          <div className="animate-pulse space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex gap-4 p-4 bg-secondary/30">
                <div className="w-24 h-24 bg-secondary/50" />
                <div className="flex-1 space-y-2">
                  <div className="h-5 bg-secondary/50 w-1/2" />
                  <div className="h-4 bg-secondary/50 w-1/4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Layout>
    );
  }

  if (items.length === 0) {
    return (
      <Layout>
        <div className="luxury-container py-20 text-center">
          <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground mb-6" />
          <h1 className="luxury-subheading mb-4">Your Cart is Empty</h1>
          <p className="text-muted-foreground mb-6">
            Looks like you haven't added anything to your cart yet.
          </p>
          <Link to="/shop">
            <Button className="luxury-button">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="luxury-container py-12">
        <h1 className="luxury-subheading mb-8">Your Cart ({items.length} items)</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => {
              const product = products[item.product_id] || item.product;
              const displayName = getProductDisplayName(product.id, product.name);
              const imageUrl = getProductImageUrl(product.images?.[0], product.id);
              
              return (
                <div key={item.id} className="flex gap-4 p-4 luxury-card">
                  <Link to={`/product/${item.product_id}`} className="w-24 h-24 flex-shrink-0 overflow-hidden">
                    <img
                      src={imageUrl}
                      alt={displayName}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        // Fallback to placeholder if image fails to load
                        const target = e.target as HTMLImageElement;
                        target.src = '/placeholder.svg';
                      }}
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <div>
                        <Link to={`/product/${item.product_id}`}>
                          <h3 className="font-serif text-lg font-medium hover:text-primary transition-colors">
                            {displayName}
                          </h3>
                        </Link>
                        <p className="text-muted-foreground">
                          {formatCurrency(product.price)}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product_id)}
                        className="p-1 text-muted-foreground hover:text-destructive transition-colors"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-border">
                        <button
                          onClick={() => updateQuantity(item.product_id, item.quantity - 1)}
                          className="p-2 hover:bg-secondary transition-colors"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-10 text-center text-sm">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
                          className="p-2 hover:bg-secondary transition-colors"
                          disabled={item.quantity >= product.stock}
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="font-medium">
                        {formatCurrency(product.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="luxury-card p-6 sticky top-24">
              <h2 className="font-serif text-xl font-medium mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>{formatCurrency(totalPrice)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>{totalPrice >= 50 ? 'Free' : formatCurrency(5)}</span>
                </div>
                <div className="border-t border-border pt-4">
                  <div className="flex justify-between font-medium">
                    <span>Total</span>
                    <span>{formatCurrency(totalPrice + (totalPrice >= 50 ? 0 : 5))}</span>
                  </div>
                </div>
              </div>

              <Link to="/checkout">
                <Button className="w-full luxury-button" size="lg">
                  Checkout
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>

              <Link to="/shop" className="block text-center mt-4">
                <Button variant="link" className="text-sm text-muted-foreground">
                  Continue Shopping
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}