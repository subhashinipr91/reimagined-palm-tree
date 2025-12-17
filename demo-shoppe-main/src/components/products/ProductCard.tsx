import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/currency';
import { getProductImageUrl, getProductDisplayName } from '@/utils/imageHelper';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  images: string[] | null;
  category: string;
}

export function ProductCard({ id, name, price, images, category }: ProductCardProps) {
  const { addToCart } = useCart();
  const [imageLoadError, setImageLoadError] = useState(false);

  // Function to format category for display
  const formatCategory = (cat: string) => {
    // Display 'food-pantry' as 'Syrup' to match the UI
    if (cat === 'food-pantry') {
      return 'Syrup';
    }
    return cat.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  const imageUrl = getProductImageUrl(images?.[0], id);
  const displayName = getProductDisplayName(id, name);

  return (
    <div className="group luxury-card overflow-hidden">
      <Link to={`/product/${id}`} className="block">
        <div className="aspect-square overflow-hidden bg-secondary/20">
          <img
            src={imageUrl}
            alt={displayName}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={() => setImageLoadError(true)}
          />
        </div>
      </Link>
      
      <div className="p-4 space-y-2">
        <p className="text-xs uppercase tracking-wider text-muted-foreground">
          {formatCategory(category)}
        </p>
        <Link to={`/product/${id}`}>
          <h3 className="font-serif text-lg font-medium text-foreground hover:text-primary transition-colors line-clamp-1">
            {displayName}
          </h3>
        </Link>
        <div className="flex items-center justify-between pt-2">
          <span className="text-lg font-medium">{formatCurrency(price)}</span>
          <Button
            size="icon"
            variant="outline"
            className="h-9 w-9 border-primary/20 hover:bg-primary hover:text-primary-foreground transition-all"
            onClick={() => addToCart(id)}
          >
            <ShoppingBag className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
