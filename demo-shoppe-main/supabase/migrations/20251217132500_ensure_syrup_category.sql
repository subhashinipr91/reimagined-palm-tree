-- Ensure syrup category is properly added to product_category enum
-- This addresses any potential issues with the previous migration

-- Check if 'syrup' already exists in the enum
DO $$ 
BEGIN
  -- Try to add the value if it doesn't exist
  BEGIN
    ALTER TYPE public.product_category ADD VALUE 'syrup';
  EXCEPTION 
    WHEN duplicate_object THEN 
      -- Value already exists, do nothing
      NULL;
  END;
END $$;

-- Update all products that should be in the syrup category
-- Based on our analysis, Feroneq Iron Tonic should be in the syrup category
UPDATE public.products 
SET category = 'syrup' 
WHERE name = 'Feroneq Iron Tonic';

-- Also update any products that were previously in food-pantry to syrup
UPDATE public.products 
SET category = 'syrup' 
WHERE category = 'food-pantry';