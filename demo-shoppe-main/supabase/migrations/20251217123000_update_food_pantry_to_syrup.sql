-- Update product_category enum to replace 'food-pantry' with 'syrup'
-- First, add the new value
ALTER TYPE public.product_category ADD VALUE 'syrup';

-- Update all existing products with 'food-pantry' category to 'syrup'
UPDATE public.products SET category = 'syrup' WHERE category = 'food-pantry';

-- Note: PostgreSQL doesn't allow removing enum values directly, so we'll keep 'food-pantry' for backward compatibility
-- In a production environment, you might want to create a new table and migrate data