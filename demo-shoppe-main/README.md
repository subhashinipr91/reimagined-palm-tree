# Crescent Siddha Pharma - Demo Shop

## Project Overview

This is a premium e-commerce application for Crescent Siddha Pharma, specializing in Siddha and herbal formulations for natural wellness.

## How to Run This Project

### Prerequisites
- Node.js & npm installed

### Development Setup

```sh
# Step 1: Clone the repository
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies
npm install

# Step 4: Start the development server with auto-reloading and an instant preview
npm run dev
```

### Production Build

```sh
# Build the project for production
npm run build

# Preview the production build locally
npm run preview
```

The built files will be located in the `dist` directory and can be deployed to any static hosting service.

## Technologies Used

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS
- Supabase (Backend)

## Deployment Instructions

### Option 1: Deploy to Vercel/Netlify/etc.
1. Build the project: `npm run build`
2. Deploy the `dist` folder to your preferred static hosting platform

### Option 2: Self-hosted Server
1. Build the project: `npm run build`
2. Copy the contents of the `dist` folder to your web server's document root
3. Configure your web server to serve the files

## Environment Variables

Ensure the following environment variables are set for production:

```
VITE_SUPABASE_PROJECT_ID="your_project_id"
VITE_SUPABASE_PUBLISHABLE_KEY="your_publishable_key"
VITE_SUPABASE_URL="your_supabase_url"
```

## Support

For any issues or questions, please contact the development team.