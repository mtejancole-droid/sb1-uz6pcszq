/*
  # Create Products and Orders Tables for Muskay's Yum Yum Snacks

  1. New Tables
    - `products`
      - `id` (uuid, primary key) - Unique identifier for each product
      - `name` (text) - Product name
      - `description` (text, optional) - Product description
      - `price` (numeric) - Product price in dollars
      - `category` (text) - Product category (cake, powder, specialty)
      - `pack_size` (text, optional) - Pack size information
      - `image_url` (text, optional) - Product image URL
      - `is_available` (boolean) - Whether product is currently available
      - `sort_order` (integer) - Display order on website
      - `created_at` (timestamptz) - Record creation timestamp

    - `orders`
      - `id` (uuid, primary key) - Unique identifier for each order
      - `customer_name` (text) - Customer's name
      - `customer_address` (text) - Delivery address
      - `customer_phone` (text) - Contact phone number
      - `order_items` (jsonb) - Array of ordered items with quantities
      - `total_amount` (numeric) - Total order amount
      - `status` (text) - Order status (pending, confirmed, completed)
      - `notes` (text, optional) - Additional order notes
      - `created_at` (timestamptz) - Order creation timestamp

  2. Security
    - Enable RLS on both tables
    - Products are publicly readable (for website display)
    - Orders can be created by anyone (public ordering)
    - Order details are private and only accessible by authenticated admin users

  3. Initial Data
    - Insert all Muskay's Yum Yum Snacks products
*/

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  price numeric(10,2) NOT NULL,
  category text NOT NULL,
  pack_size text,
  image_url text,
  is_available boolean DEFAULT true,
  sort_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  customer_address text NOT NULL,
  customer_phone text NOT NULL,
  order_items jsonb NOT NULL,
  total_amount numeric(10,2) NOT NULL,
  status text DEFAULT 'pending',
  notes text,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Products policies (publicly readable)
CREATE POLICY "Anyone can view available products"
  ON products FOR SELECT
  USING (is_available = true);

-- Orders policies (public can insert, only authenticated can view)
CREATE POLICY "Anyone can create orders"
  ON orders FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Only authenticated users can view orders"
  ON orders FOR SELECT
  TO authenticated
  USING (true);

-- Insert products
INSERT INTO products (name, description, price, category, pack_size, sort_order) VALUES
  ('Ginger Cake', 'Delicious ginger-flavored cake, perfect for any occasion', 10.00, 'cake', '3 packs', 1),
  ('Granat Cake', 'Sweet and flavorful granat cake', 10.00, 'cake', '3 packs', 2),
  ('Benny Cake', 'Traditional Benny cake made with love', 10.00, 'cake', '3 packs', 3),
  ('Coconut Cake', 'Rich coconut cake with authentic flavor', 10.00, 'cake', '3 packs', 4),
  ('Bigger Pack - All Four Cakes', 'Get all four cake varieties in one larger pack', 20.00, 'cake', '1 bigger pack', 5),
  ('King Driver', 'Premium King Driver snack', 10.00, 'specialty', '1 pack', 6),
  ('Coconut Cake (Flour-Free)', 'Gluten-free coconut cake option', 10.00, 'specialty', '1 bowl', 7),
  ('Benny Powder', 'Authentic Benny powder for traditional recipes', 20.00, 'powder', '1 bowl', 8),
  ('Res Kanyan', 'Traditional Res Kanyan delicacy', 20.00, 'specialty', '1 bowl', 9)
ON CONFLICT DO NOTHING;