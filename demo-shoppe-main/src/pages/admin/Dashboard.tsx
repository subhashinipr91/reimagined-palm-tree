import { useEffect, useState } from 'react';
import { Package, Users, ShoppingCart, DollarSign } from 'lucide-react';
import { AdminLayout } from './AdminLayout';
import { supabase } from '@/integrations/supabase/client';

interface Stats {
  totalProducts: number;
  totalUsers: number;
  totalOrders: number;
  totalRevenue: number;
}

export default function Dashboard() {
  const [stats, setStats] = useState<Stats>({
    totalProducts: 0,
    totalUsers: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      const [productsRes, usersRes, ordersRes] = await Promise.all([
        supabase.from('products').select('id', { count: 'exact', head: true }),
        supabase.from('profiles').select('id', { count: 'exact', head: true }),
        supabase.from('orders').select('id, total'),
      ]);

      const totalRevenue = ordersRes.data?.reduce((sum, order) => sum + Number(order.total), 0) || 0;

      setStats({
        totalProducts: productsRes.count || 0,
        totalUsers: usersRes.count || 0,
        totalOrders: ordersRes.data?.length || 0,
        totalRevenue,
      });
      setLoading(false);
    }

    fetchStats();
  }, []);

  const statCards = [
    {
      name: 'Total Products',
      value: stats.totalProducts,
      icon: Package,
      color: 'bg-primary/10 text-primary',
    },
    {
      name: 'Total Users',
      value: stats.totalUsers,
      icon: Users,
      color: 'bg-accent/10 text-accent',
    },
    {
      name: 'Total Orders',
      value: stats.totalOrders,
      icon: ShoppingCart,
      color: 'bg-secondary text-secondary-foreground',
    },
    {
      name: 'Total Revenue',
      value: `$${stats.totalRevenue.toFixed(2)}`,
      icon: DollarSign,
      color: 'bg-primary/10 text-primary',
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="font-serif text-2xl font-medium">Dashboard</h1>
          <p className="text-muted-foreground">Overview of your store</p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="luxury-card p-6 animate-pulse">
                <div className="h-10 w-10 bg-secondary/50 rounded-lg mb-4" />
                <div className="h-4 bg-secondary/50 w-1/2 mb-2" />
                <div className="h-8 bg-secondary/50 w-3/4" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {statCards.map((stat) => (
              <div key={stat.name} className="luxury-card p-6">
                <div className={`h-10 w-10 rounded-lg ${stat.color} flex items-center justify-center mb-4`}>
                  <stat.icon className="h-5 w-5" />
                </div>
                <p className="text-sm text-muted-foreground">{stat.name}</p>
                <p className="text-2xl font-medium mt-1">{stat.value}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}