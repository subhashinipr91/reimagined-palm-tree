// Utility to check if environment variables are properly loaded
export const checkEnvVariables = () => {
  const requiredVars = [
    'VITE_SUPABASE_URL',
    'VITE_SUPABASE_PUBLISHABLE_KEY',
    'VITE_SUPABASE_PROJECT_ID'
  ];

  const missingVars = requiredVars.filter(varName => !import.meta.env[varName]);

  if (missingVars.length > 0) {
    console.warn('Missing environment variables:', missingVars);
    return false;
  }

  console.log('Environment variables loaded successfully');
  console.log('Supabase URL:', import.meta.env.VITE_SUPABASE_URL);
  return true;
};

// Check on module load
checkEnvVariables();