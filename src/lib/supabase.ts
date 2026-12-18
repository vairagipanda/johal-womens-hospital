import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// ===== TypeScript Interfaces =====

export interface HeroSlider {
  id: string;
  title: string;
  subtitle: string | null;
  image_url: string;
  button_text: string;
  button_link: string;
  sort_order: number;
  is_active: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string | null;
  long_description: string | null;
  icon_name: string;
  image_url: string | null;
  slug: string | null;
  sort_order: number;
  is_active: boolean;
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string | null;
  qualification: string | null;
  experience: string | null;
  bio: string | null;
  image_url: string | null;
  phone: string | null;
  email: string | null;
  sort_order: number;
  is_active: boolean;
}

export interface Testimonial {
  id: string;
  patient_name: string;
  review: string;
  rating: number;
  source: string;
  is_active: boolean;
}

export interface Gallery {
  id: string;
  title: string | null;
  image_url: string;
  category: string;
  sort_order: number;
  is_active: boolean;
}

export interface AboutContent {
  id: string;
  hospital_name: string;
  tagline: string | null;
  description: string | null;
  mission: string | null;
  vision: string | null;
  image_url_1: string | null;
  image_url_2: string | null;
  years_experience: string;
  happy_patients: string;
  expert_staff: string;
  emergency_text: string;
}

export interface SiteSettings {
  id: string;
  hospital_name: string;
  phone: string;
  email: string;
  address: string;
  google_maps_embed: string | null;
  facebook_url: string | null;
  instagram_url: string | null;
  linkedin_url: string | null;
  youtube_url: string | null;
  whatsapp_number: string | null;
  logo_url: string | null;
}

export interface Appointment {
  id: string;
  patient_name: string;
  patient_email: string | null;
  patient_phone: string;
  date: string;
  time: string | null;
  doctor_id: string | null;
  notes: string | null;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  created_at: string;
  doctors?: { name: string } | null;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string | null;
  excerpt: string | null;
  content: string | null;
  image_url: string | null;
  author: string;
  tags: string[] | null;
  is_published: boolean;
  published_at: string | null;
  created_at: string;
}

export interface HealthPackage {
  id: string;
  title: string;
  description: string | null;
  price: string | null;
  features: string[] | null;
  is_popular: boolean;
  is_active: boolean;
  sort_order: number;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  sort_order: number;
  is_active: boolean;
}
