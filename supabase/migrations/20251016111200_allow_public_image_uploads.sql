/*
  # Allow Public Image Uploads for Admin Panel

  1. Changes
    - Drop existing restrictive policies on storage.objects
    - Create new policies that allow public upload, update, and delete for product images
    - Keep public read access as before

  2. Security Notes
    - This allows anyone to manage product images
    - Suitable for small business admin needs
    - In production, you would typically add authentication
*/

-- Drop existing policies
DROP POLICY IF EXISTS "Authenticated users can upload product images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update product images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete product images" ON storage.objects;

-- Allow anyone to upload images
CREATE POLICY "Anyone can upload product images"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'product-images');

-- Allow anyone to update images
CREATE POLICY "Anyone can update product images"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'product-images');

-- Allow anyone to delete images
CREATE POLICY "Anyone can delete product images"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'product-images');
