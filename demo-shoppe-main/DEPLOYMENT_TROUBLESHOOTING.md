# Deployment Troubleshooting Guide

## Blank Screen Issues

If you're seeing a blank screen after deployment, follow these troubleshooting steps:

### 1. Check Browser Console
Open the browser's developer tools (F12) and check the Console tab for any error messages. Common errors include:

- JavaScript errors
- Failed resource loading (404 errors)
- CORS issues
- Environment variable issues

### 2. Verify Environment Variables
Ensure all required environment variables are set correctly:

```
VITE_SUPABASE_PROJECT_ID=your_project_id
VITE_SUPABASE_PUBLISHABLE_KEY=your_publishable_key
VITE_SUPABASE_URL=your_supabase_url
```

### 3. Check Network Tab
In the browser's developer tools, check the Network tab to see if:
- All JavaScript and CSS files are loading correctly (200 status)
- Any files are returning 404 errors
- The main index.html file is being served correctly

### 4. Verify Base Path Configuration
If deploying to a subdirectory, ensure the `base` property in `vite.config.ts` is set correctly:

```typescript
export default defineConfig({
  base: "/", // For root deployment
  // OR
  base: "/subdirectory/", // For subdirectory deployment
})
```

### 5. Check Routing Configuration
Ensure the BrowserRouter in `src/App.tsx` has the correct basename:

```typescript
<BrowserRouter basename="/">
```

### 6. Verify Build Output
Check that the build process completed successfully and all files are present in the `dist` folder:

```
dist/
├── index.html
├── assets/
│   ├── index-*.js
│   ├── index-*.css
│   └── ...
└── ...
```

## Common Deployment Issues and Solutions

### JavaScript Chunk Loading Errors
If you see errors like "Loading chunk [chunk-id] failed", try:
1. Clearing the browser cache
2. Rebuilding the project with `npm run build`
3. Ensuring all files were uploaded correctly

### 404 Errors on Page Refresh
This is typically a routing issue. Solutions:
1. Configure your server to serve `index.html` for all routes
2. For static hosting providers:
   - Vercel: Automatically handles SPA routing
   - Netlify: Add a `_redirects` file with `/* /index.html 200`
   - Apache: Add `.htaccess` file with rewrite rules

### Environment Variables Not Loading
1. Ensure variables are prefixed with `VITE_`
2. Verify variables are set in the deployment environment
3. Check that the build process has access to the variables

## Server Configuration Examples

### Apache (.htaccess)
```apache
Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^ index.html [QSA,L]
```

### Nginx
```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

## Debugging Steps

1. **Check the build locally first**:
   ```bash
   npm run build
   npm run preview
   ```

2. **Verify all files are present** in the dist folder

3. **Check browser console** for specific error messages

4. **Test environment variables** by adding console.log statements

5. **Verify routing** by testing different URLs

If issues persist, please share:
- Browser console errors
- Network tab screenshots
- Deployment platform information
- Environment variable configuration (without sensitive data)