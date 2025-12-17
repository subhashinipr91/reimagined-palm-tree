import { ProductCard } from './ProductCard';

interface Product {
  id: string;
  name: string;
  price: number;
  images: string[];
  category: string;
}

interface ProductGridProps {
  products: Product[];
  loading?: boolean;
}

export function ProductGrid({ products, loading }: ProductGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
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
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-muted-foreground">No products found</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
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
  );
}