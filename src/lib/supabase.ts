import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  category: string;
  pack_size: string | null;
  image_url: string | null;
  is_available: boolean;
  sort_order: number;
  created_at: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  customer_name: string;
  customer_address: string;
  customer_phone: string;
  order_items: { product_id: string; name: string; quantity: number; price: number }[];
  total_amount: number;
  notes?: string;
}

export function getProductImageUrl(imagePath: string | null): string {
  if (!imagePath) return '';

  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  return `${supabaseUrl}/storage/v1/object/public/product-images/${imagePath}`;
}
