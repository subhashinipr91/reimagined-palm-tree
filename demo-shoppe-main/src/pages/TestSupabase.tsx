import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Layout } from '@/components/layout/Layout';

export default function TestSupabase() {
  const [testResult, setTestResult] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function testSupabaseConnection() {
      try {
        setIsLoading(true);
        setTestResult('Testing Supabase connection...');
        
        // Log environment variables
        console.log('Frontend Supabase URL:', import.meta.env.VITE_SUPABASE_URL);
        console.log('Frontend Supabase Key exists:', !!import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY);
        
        // Test basic connection
        const { data: countData, error: countError } = await supabase
          .from('products')
          .select('count()', { count: 'exact' });
          
        if (countError) {
          throw new Error(`Count query failed: ${countError.message}`);
        }
        
        setTestResult(`Connected successfully! Found ${countData[0].count} products in database.`);
        
        // Test featured products query
        setTestResult(prev => prev + '\n\nTesting featured products query...');
        
        const { data, error } = await supabase
          .from('products')
          .select('id, name, price, images, category')
          .eq('featured', true)
          .limit(4);
          
        if (error) {
          throw new Error(`Featured products query failed: ${error.message}`);
        }
        
        setTestResult(prev => 
          prev + `\n\nFound ${data.length} featured products:` +
          data.map((product, index) => 
            `\n${index + 1}. ${product.name} (${product.id}) - ${product.category}`
          ).join('')
        );
      } catch (err) {
        console.error('Supabase test failed:', err);
        setError(err instanceof Error ? err.message : 'Unknown error occurred');
        setTestResult('Test failed. Check console for details.');
      } finally {
        setIsLoading(false);
      }
    }
    
    testSupabaseConnection();
  }, []);

  return (
    <Layout>
      <div className="luxury-container py-12">
        <h1 className="luxury-subheading mb-8">Supabase Connection Test</h1>
        
        <div className="luxury-card p-6">
          <h2 className="text-xl font-medium mb-4">Connection Status</h2>
          
          {isLoading ? (
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mr-3"></div>
              <span>Running tests...</span>
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <h3 className="text-lg font-medium text-red-800 mb-2">Error</h3>
              <p className="text-red-700">{error}</p>
              <button 
                onClick={() => window.location.reload()} 
                className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
              >
                Retry Test
              </button>
            </div>
          ) : (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h3 className="text-lg font-medium text-green-800 mb-2">Success</h3>
              <pre className="whitespace-pre-wrap text-green-700 font-mono text-sm">
                {testResult}
              </pre>
            </div>
          )}
        </div>
        
        <div className="mt-8">
          <h2 className="text-xl font-medium mb-4">Debug Information</h2>
          <div className="luxury-card p-4">
            <p><strong>Supabase URL:</strong> {import.meta.env.VITE_SUPABASE_URL || 'Not set'}</p>
            <p><strong>Supabase Key:</strong> {import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ? 'Set (hidden)' : 'Not set'}</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}