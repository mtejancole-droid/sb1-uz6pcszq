/*
  # Add Payment Method to Orders

  1. Changes
    - Add `payment_method` column to `orders` table
      - Type: text
      - Values: 'cash' or 'zelle'
      - Default: 'cash'
    
  2. Notes
    - This allows customers to choose between cash on delivery or Zelle payment
    - Zelle payments should be sent to 850-544-7719
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'orders' AND column_name = 'payment_method'
  ) THEN
    ALTER TABLE orders ADD COLUMN payment_method text DEFAULT 'cash';
  END IF;
END $$;
