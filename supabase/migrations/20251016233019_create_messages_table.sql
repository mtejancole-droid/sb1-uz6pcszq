/*
  # Create Messages Table for Contact Form

  1. New Tables
    - `messages`
      - `id` (uuid, primary key) - Unique identifier for each message
      - `name` (text) - Sender's name
      - `email` (text) - Sender's email address
      - `message` (text) - The message content
      - `created_at` (timestamptz) - Message submission timestamp
  
  2. Security
    - Enable RLS on messages table
    - Anyone can insert messages (public contact form)
    - Only authenticated users can read messages (admin only)
*/

CREATE TABLE IF NOT EXISTS messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit messages"
  ON messages FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Only authenticated users can view messages"
  ON messages FOR SELECT
  TO authenticated
  USING (true);
