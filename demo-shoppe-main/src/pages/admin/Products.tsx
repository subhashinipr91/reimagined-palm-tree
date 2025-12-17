import { useEffect, useState } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { AdminLayout } from './AdminLayout';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { supabase } from '@/integrations/supabase/client';

interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  stock: number;
  category: string;
  images: string[];
  featured: boolean;
}

const categories = [
  { label: 'Syrups', value: 'syrup' },
  { label: 'Skincare', value: 'skincare' },
  { label: 'Kudineer', value: 'wellness' },
  // Removed Home category as requested
];

export default function Products() {
  const { toast } = useToast();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    category: 'syrup',
    images: '',
    featured: false,
  });

  // Function to get the display name
  const getDisplayName = (productId: string, productName: string) => {
    // Special cases for product names
    if (productId === 'a9e1bfc3-cab9-4182-ac76-e6baec9b2d0c') {
      return 'Pavala Parpam Tablet';
    }
    if (productId === '7d7ba872-6e77-4e77-a24b-b46f6ec8c6e4') {
      return 'Linga Chenduram';
    }
    if (productId === 'e46b4b73-e09d-4278-9f5d-581ff5166140') {
      return 'Narayana Thailam';
    }
    return productName;
  };

  // Function to format category for display
  const formatCategory = (cat: string) => {
    // Display 'food-pantry' as 'Syrup' to match the UI
    if (cat === 'food-pantry') {
      return 'Syrup';
    }
    return cat.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  // Function to determine the correct image URL for admin display
  const getAdminImageUrl = (imageUrl: string, productId: string) => {
    // If no image, use a default local image
    if (!imageUrl) {
      return '/placeholder.svg';
    }
    
    // If the image is from Unsplash (not updated), use local images
    if (imageUrl.includes('unsplash.com')) {
      // Map product IDs to local images (more reliable than names)
      const productIdMap: Record<string, string> = {
        '61b15f88-a48b-4be5-a0c1-7e1b520fe117': '/prd1.jpg',           // Nilavembu Kudineer
        'c8e441ba-9459-40c2-8782-fb95b4dee58c': '/prd-2.jpg',          // Maha Boopathy Parpam
        '7c60bda3-9461-45d8-af14-062f695182ee': '/prd-3.jpg',          // Moolanivaranam Lehyam
        'f3507db6-7dec-4d20-b884-f2c2cb2a06e5': '/pr-4.png',           // Myzaime Enzyme Syrup
        'f847e37f-3b50-41df-b00e-2e8be676abcf': '/fr.jpg',             // Feroneq Iron Tonic
        'a9e1bfc3-cab9-4182-ac76-e6baec9b2d0c': '/pr-5.jpg',           // Asmanil Syrup (will show as Pavala Parpam Tablet)
        '7d7ba872-6e77-4e77-a24b-b46f6ec8c6e4': '/lc.jpg',             // Linga Chenduram (formerly Cough Relief Syrup)
        'e46b4b73-e09d-4278-9f5d-581ff5166140': '/nt.jpg',             // Narayana Thailam (formerly Herbal Digestive Syrup)
        '8438bb50-dfff-4636-9d5f-332f1dcc40ad': '/am.jpg',             // Aadathoda Manappagu
        '8c682c78-f746-49a4-93da-9fbe93e8806e': '/al.jpg'              // Ashwagandhi Legiyam
      };
      
      return productIdMap[productId] || '/placeholder.svg';
    }
    
    // Otherwise use the provided image URL
    return imageUrl;
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const { data } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    setProducts(data || []);
    setLoading(false);
  };

  const openDialog = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        description: product.description || '',
        price: product.price.toString(),
        stock: product.stock.toString(),
        category: product.category,
        images: product.images.join('\n'),
        featured: product.featured,
      });
    } else {
      setEditingProduct(null);
      setFormData({
        name: '',
        description: '',
        price: '',
        stock: '',
        category: 'syrup',
        images: '',
        featured: false,
      });
    }
    setDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const productData = {
      name: formData.name,
      description: formData.description || null,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock),
      category: formData.category as 'syrup' | 'skincare' | 'wellness',
      images: formData.images.split('\n').filter(url => url.trim()),
      featured: formData.featured,
    };

    let error;

    if (editingProduct) {
      const { error: updateError } = await supabase
        .from('products')
        .update(productData)
        .eq('id', editingProduct.id);
      error = updateError;
    } else {
      const { error: insertError } = await supabase
        .from('products')
        .insert(productData);
      error = insertError;
    }

    if (error) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Success",
        description: editingProduct ? "Product updated" : "Product created",
      });
      setDialogOpen(false);
      fetchProducts();
    }
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;

    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to delete product",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Deleted",
        description: "Product has been deleted",
      });
      fetchProducts();
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="font-serif text-2xl font-medium">Products</h1>
            <p className="text-muted-foreground">Manage your product catalog</p>
          </div>
          <Button onClick={() => openDialog()} className="luxury-button">
            <Plus className="h-4 w-4 mr-2" />
            Add Product
          </Button>
        </div>

        {loading ? (
          <div className="luxury-card overflow-hidden">
            <div className="animate-pulse">
              <div className="h-12 bg-secondary/50 rounded mb-4" />
              <div className="space-y-3">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-16 bg-secondary/50 rounded" />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="luxury-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-border">
                  <tr>
                    <th className="text-left p-4 font-medium">Product</th>
                    <th className="text-left p-4 font-medium">Category</th>
                    <th className="text-left p-4 font-medium">Price</th>
                    <th className="text-left p-4 font-medium">Stock</th>
                    <th className="text-left p-4 font-medium">Featured</th>
                    <th className="text-right p-4 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id} className="border-b border-border last:border-0 hover:bg-secondary/10">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={getAdminImageUrl(product.images[0], product.id)}
                            alt={product.name}
                            className="w-12 h-12 object-cover rounded"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.src = '/placeholder.svg';
                            }}
                          />
                          <div>
                            <div className="font-medium">{getDisplayName(product.id, product.name)}</div>
                            <div className="text-sm text-muted-foreground line-clamp-1">
                              {product.description || 'No description'}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary text-secondary-foreground">
                          {formatCategory(product.category)}
                        </span>
                      </td>
                      <td className="p-4">₹{product.price.toFixed(2)}</td>
                      <td className="p-4">{product.stock}</td>
                      <td className="p-4">
                        {product.featured ? (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            Yes
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                            No
                          </span>
                        )}
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => openDialog(product)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(product.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Add/Edit Product Dialog */}
        {dialogOpen && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-background rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <h2 className="text-xl font-serif mb-6">
                  {editingProduct ? 'Edit Product' : 'Add Product'}
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-3 py-2 border border-input rounded-md bg-background"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Description</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      className="w-full px-3 py-2 border border-input rounded-md bg-background"
                      rows={3}
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Price (₹)</label>
                      <input
                        type="number"
                        step="0.01"
                        value={formData.price}
                        onChange={(e) => setFormData({...formData, price: e.target.value})}
                        className="w-full px-3 py-2 border border-input rounded-md bg-background"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">Stock</label>
                      <input
                        type="number"
                        value={formData.stock}
                        onChange={(e) => setFormData({...formData, stock: e.target.value})}
                        className="w-full px-3 py-2 border border-input rounded-md bg-background"
                        required
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                      className="w-full px-3 py-2 border border-input rounded-md bg-background"
                    >
                      {categories.map((cat) => (
                        <option key={cat.value} value={cat.value}>
                          {cat.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Images (one URL per line)</label>
                    <textarea
                      value={formData.images}
                      onChange={(e) => setFormData({...formData, images: e.target.value})}
                      className="w-full px-3 py-2 border border-input rounded-md bg-background"
                      rows={3}
                      placeholder="https://example.com/image1.jpg&#10;https://example.com/image2.jpg"
                    />
                  </div>
                  
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="featured"
                      checked={formData.featured}
                      onChange={(e) => setFormData({...formData, featured: e.target.checked})}
                      className="h-4 w-4 text-primary border-input rounded"
                    />
                    <label htmlFor="featured" className="ml-2 block text-sm">
                      Featured Product
                    </label>
                  </div>
                  
                  <div className="flex justify-end gap-3 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setDialogOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button type="submit" disabled={saving} className="luxury-button">
                      {saving ? 'Saving...' : editingProduct ? 'Update' : 'Create'}
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}