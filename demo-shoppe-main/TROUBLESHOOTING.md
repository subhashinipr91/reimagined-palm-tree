# Troubleshooting Featured Products Issue

## Problem Description
The homepage shows "Failed to load featured products" with a message to refresh the page, but refreshing doesn't resolve the issue.

## Diagnostic Steps

### 1. Check Backend Connection
Run the test scripts to verify Supabase connectivity:
```bash
# Test general Supabase connection
node test-supabase-connection.mjs

# Test featured products query specifically
node test-featured-products.mjs

# Test network connectivity
node network-test.mjs
```

### 2. Check Frontend Debug Page
Visit `/test-supabase` in your browser to run live diagnostics.

### 3. Check Browser Console
Open browser developer tools (F12) and check:
- Console tab for JavaScript errors
- Network tab for failed requests to Supabase
- Application tab for environment variables

## Common Causes and Solutions

### Environment Variables Not Loaded
1. Verify `.env` file exists with correct variables:
   ```
   VITE_SUPABASE_PROJECT_ID="your_project_id"
   VITE_SUPABASE_PUBLISHABLE_KEY="your_publishable_key"
   VITE_SUPABASE_URL="https://your-project.supabase.co"
   ```

2. For production deployments, ensure environment variables are set in your hosting platform.

### CORS Issues
If you see CORS errors in the browser console:
1. Check that your Supabase project URL is correctly configured
2. Verify that your site's domain is whitelisted in Supabase settings

### Network Connectivity
If requests are timing out:
1. Check your internet connection
2. Verify that Supabase services are operational
3. Try accessing the site from a different network

### Authentication Issues
If you see 401/403 errors:
1. Verify that your Supabase key has the correct permissions
2. Check that Row Level Security (RLS) policies aren't blocking access

## Debug Information

### Expected Featured Products
Based on database inspection, these products should appear:
1. Aadathoda Manappagu
2. Ashwagandhi Legiyam
3. Feroneq Iron Tonic
4. Moolanivaranam Lehyam
5. Nilavembu Kudineer

### Supabase Client Initialization
The client should be initialized with:
```typescript
const supabase = createClient<Database>(
  SUPABASE_URL || 'http://localhost:54321', 
  SUPABASE_PUBLISHABLE_KEY || 'missing-key', 
  {
    auth: {
      storage: localStorage,
      persistSession: true,
      autoRefreshToken: true,
    }
  }
);
```

## Resolution Steps

1. **Verify environment variables are loaded correctly**
   - Check browser console for logged environment variables
   - Ensure VITE_ prefix is used for client-side variables

2. **Test the specific query that's failing**
   - Use the test page at `/test-supabase` to isolate the issue

3. **Check for network errors**
   - Look for failed requests in the Network tab
   - Verify response codes and error messages

4. **Validate database records**
   - Confirm that products exist with `featured = true`
   - Verify that the products have valid data

If issues persist after these steps, please share:
- Browser console output
- Network request details
- Any error messages from the test page