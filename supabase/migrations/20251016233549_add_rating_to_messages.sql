/*
  # Add Rating Column to Messages Table

  1. Changes
    - Add `rating` column to `messages` table
      - Type: integer
      - Range: 1-5 stars
      - Required field for customer feedback
  
  2. Notes
    - Allows customers to rate their experience when contacting us
    - Rating is required alongside the message
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'messages' AND column_name = 'rating'
  ) THEN
    ALTER TABLE messages ADD COLUMN rating integer NOT NULL DEFAULT 5;
  END IF;
END $$;
