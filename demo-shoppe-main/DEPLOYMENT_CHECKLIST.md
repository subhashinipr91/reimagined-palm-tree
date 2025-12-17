# Deployment Checklist for Crescent Siddha Pharma Demo Shop

## Pre-deployment Checklist

- [x] Verify all environment variables are correctly configured
- [x] Run production build successfully
- [x] Test build locally using `npm run preview`
- [x] Update project metadata in index.html
- [x] Update README.md with deployment instructions
- [x] Verify all product images are properly mapped
- [x] Confirm all product names are correctly displayed
- [x] Test all major functionality (navigation, cart, checkout)

## Files to Deploy

The following files and directories need to be deployed to your production server:

1. `dist/` - Contains all built assets (HTML, CSS, JS, images)
2. `.env.production` - Environment variables for production (rename to `.env` on server)

## Deployment Steps

### Option 1: Static Hosting (Vercel, Netlify, etc.)

1. Run `npm run build` to generate the `dist` folder
2. Deploy the contents of the `dist` folder to your hosting provider
3. Set the environment variables in your hosting provider's dashboard:
   - `VITE_SUPABASE_PROJECT_ID`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
   - `VITE_SUPABASE_URL`

### Option 2: Self-hosted Server

1. Run `npm run build` to generate the `dist` folder
2. Copy the contents of the `dist` folder to your web server's document root
3. Configure your web server to serve static files
4. Set up environment variables on your server or rename `.env.production` to `.env`

## Post-deployment Verification

After deployment, verify the following:

- [ ] Homepage loads correctly
- [ ] All navigation links work
- [ ] Product images display properly
- [ ] Product names show correctly (special mappings for Linga Chenduram, etc.)
- [ ] Shopping cart functionality works
- [ ] Checkout process completes successfully
- [ ] Authentication works (sign in, sign up)
- [ ] All pages are responsive on mobile devices

## Troubleshooting

If you encounter issues after deployment:

1. Check browser console for JavaScript errors
2. Verify all environment variables are correctly set
3. Ensure the Supabase backend is accessible
4. Confirm all image paths are correct
5. Check that the web server is properly configured to serve static files

## Support

For any deployment issues, contact the development team.