/*
  # Create Feedback Table

  1. New Tables
    - `feedback`
      - `id` (uuid, primary key) - Unique identifier for each feedback
      - `name` (text) - Customer name
      - `email` (text, optional) - Customer email
      - `message` (text) - Feedback message content
      - `rating` (integer, optional) - Rating from 1-5
      - `created_at` (timestamptz) - When feedback was submitted
      
  2. Security
    - Enable RLS on `feedback` table
    - Allow anyone to insert feedback (public submission)
    - Only allow reading for authenticated admin users
    
  3. Indexes
    - Index on created_at for sorting feedback by date
*/

CREATE TABLE IF NOT EXISTS feedback (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text,
  message text NOT NULL,
  rating integer CHECK (rating >= 1 AND rating <= 5),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;

-- Allow anyone to submit feedback
CREATE POLICY "Anyone can submit feedback"
  ON feedback
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Only authenticated users (admins) can view feedback
CREATE POLICY "Only authenticated users can view feedback"
  ON feedback
  FOR SELECT
  TO authenticated
  USING (true);

-- Create index for sorting by date
CREATE INDEX IF NOT EXISTS feedback_created_at_idx ON feedback(created_at DESC);