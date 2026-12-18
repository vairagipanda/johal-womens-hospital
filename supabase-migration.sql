-- ============================================
-- Jogal Women's Hospital - Full Database Schema
-- Run this in Supabase SQL Editor
-- ============================================

-- 1. HERO SLIDERS
CREATE TABLE IF NOT EXISTS hero_sliders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  subtitle TEXT,
  image_url TEXT NOT NULL,
  button_text TEXT DEFAULT 'Book Appointment',
  button_link TEXT DEFAULT '/contact',
  sort_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. SERVICES / DEPARTMENTS
CREATE TABLE IF NOT EXISTS services (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  long_description TEXT,
  icon_name TEXT DEFAULT 'Stethoscope',
  image_url TEXT,
  slug TEXT UNIQUE,
  sort_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. DOCTORS
CREATE TABLE IF NOT EXISTS doctors (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  specialization TEXT,
  qualification TEXT,
  experience TEXT,
  bio TEXT,
  image_url TEXT,
  phone TEXT,
  email TEXT,
  sort_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 4. TESTIMONIALS
CREATE TABLE IF NOT EXISTS testimonials (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  patient_name TEXT NOT NULL,
  review TEXT NOT NULL,
  rating INT DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  source TEXT DEFAULT 'Google Review',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 5. GALLERY
CREATE TABLE IF NOT EXISTS gallery (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT,
  image_url TEXT NOT NULL,
  category TEXT DEFAULT 'Hospital',
  sort_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 6. ABOUT CONTENT (single-row settings)
CREATE TABLE IF NOT EXISTS about_content (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  hospital_name TEXT DEFAULT 'Jogal Women''s Hospital',
  tagline TEXT,
  description TEXT,
  mission TEXT,
  vision TEXT,
  image_url_1 TEXT,
  image_url_2 TEXT,
  years_experience TEXT DEFAULT '10+',
  happy_patients TEXT DEFAULT '5000+',
  expert_staff TEXT DEFAULT '20+',
  emergency_text TEXT DEFAULT '24/7',
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 7. CONTACT / SITE SETTINGS
CREATE TABLE IF NOT EXISTS site_settings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  hospital_name TEXT DEFAULT 'Jogal Women''s Hospital',
  phone TEXT DEFAULT '+91 9601426225',
  email TEXT DEFAULT 'care@jogalwomenshospital.com',
  address TEXT DEFAULT 'Aakashdeep Complex, Near Leva Patel Hospital Rd, opp. Reliance Petrol Pump, Aiya Nagar, Bhuj, Gujarat 370001',
  google_maps_embed TEXT,
  facebook_url TEXT,
  instagram_url TEXT,
  linkedin_url TEXT,
  youtube_url TEXT,
  whatsapp_number TEXT,
  logo_url TEXT,
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 8. APPOINTMENTS
CREATE TABLE IF NOT EXISTS appointments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  patient_name TEXT NOT NULL,
  patient_email TEXT,
  patient_phone TEXT NOT NULL,
  date DATE NOT NULL,
  time TEXT,
  doctor_id UUID REFERENCES doctors(id) ON DELETE SET NULL,
  notes TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending','confirmed','completed','cancelled')),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 9. BLOG POSTS
CREATE TABLE IF NOT EXISTS blog_posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE,
  excerpt TEXT,
  content TEXT,
  image_url TEXT,
  author TEXT DEFAULT 'Dr. Deven Jogal',
  tags TEXT[],
  is_published BOOLEAN DEFAULT false,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 10. HEALTH PACKAGES
CREATE TABLE IF NOT EXISTS health_packages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  price TEXT,
  features TEXT[],
  is_popular BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 11. FAQs
CREATE TABLE IF NOT EXISTS faqs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  category TEXT DEFAULT 'General',
  sort_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================
-- ENABLE ROW LEVEL SECURITY
-- ============================================
ALTER TABLE hero_sliders ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE doctors ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE about_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE health_packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE faqs ENABLE ROW LEVEL SECURITY;

-- ============================================
-- RLS POLICIES: Public read for website content
-- ============================================

-- Public read policies (for the website frontend)
CREATE POLICY "Public read hero_sliders" ON hero_sliders FOR SELECT USING (true);
CREATE POLICY "Public read services" ON services FOR SELECT USING (true);
CREATE POLICY "Public read doctors" ON doctors FOR SELECT USING (true);
CREATE POLICY "Public read testimonials" ON testimonials FOR SELECT USING (true);
CREATE POLICY "Public read gallery" ON gallery FOR SELECT USING (true);
CREATE POLICY "Public read about_content" ON about_content FOR SELECT USING (true);
CREATE POLICY "Public read site_settings" ON site_settings FOR SELECT USING (true);
CREATE POLICY "Public read blog_posts" ON blog_posts FOR SELECT USING (is_published = true);
CREATE POLICY "Public read health_packages" ON health_packages FOR SELECT USING (true);
CREATE POLICY "Public read faqs" ON faqs FOR SELECT USING (true);

-- Public insert for appointments (patients can book)
CREATE POLICY "Public insert appointments" ON appointments FOR INSERT WITH CHECK (true);

-- Admin full access policies (authenticated users)
CREATE POLICY "Admin full access hero_sliders" ON hero_sliders FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access services" ON services FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access doctors" ON doctors FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access testimonials" ON testimonials FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access gallery" ON gallery FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access about_content" ON about_content FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access site_settings" ON site_settings FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access appointments" ON appointments FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access blog_posts" ON blog_posts FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access health_packages" ON health_packages FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access faqs" ON faqs FOR ALL USING (auth.role() = 'authenticated');

-- ============================================
-- SEED DATA
-- ============================================

-- Seed hero sliders
INSERT INTO hero_sliders (title, subtitle, image_url, button_text, button_link, sort_order) VALUES
('Expert Care for Every Stage of Womanhood', 'Top-notch maternity, gynecology, and infertility services in Kutch, Gujarat.', 'https://images.unsplash.com/photo-1532938911079-1b06ac7ce243?auto=format&fit=crop&w=1200&q=80', 'Book Appointment', '/contact', 1),
('Your Dreams of Motherhood Are Within Reach', 'Advanced IVF & fertility treatments with compassion and clinical excellence.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80', 'Learn More', '/services', 2),
('24/7 Emergency Gynecology & Obstetrics Care', 'Round-the-clock specialist care when you need it most.', 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80', 'Contact Us', '/contact', 3);

-- Seed services
INSERT INTO services (title, description, long_description, icon_name, slug, sort_order) VALUES
('Maternity', 'Expecting? Trust Jogal Women''s Hospital for top-notch maternity services.', 'Complete maternity care including prenatal checkups, high-risk pregnancy management, delivery (normal & C-section), and postnatal care in a comfortable environment.', 'Baby', 'maternity', 1),
('Delivery', 'Safe and comfortable deliveries with experienced specialists.', 'Our team has vast experience in safe deliveries. We offer normal delivery, C-section, painless delivery, and manage high-risk deliveries with advanced NICU support.', 'HeartPulse', 'delivery', 2),
('Endoscopy Procedures', 'Minimally invasive gynecological endoscopy for fast recovery.', 'Experience a clear view of your reproductive health with gynecological endoscopy — a minimally invasive procedure for diagnosis and treatment with faster recovery times.', 'Microscope', 'endoscopy', 3),
('Gynaecology', 'Comprehensive women''s health care and support through every phase.', 'From routine checkups to complex treatments, our gynecology department covers menstrual disorders, PCOS/PCOD, fibroids, ovarian cysts, infections, and more.', 'Stethoscope', 'gynaecology', 4),
('Infertility & IVF', 'Expert fertility care with compassion — your dreams of motherhood are within reach.', 'Complete infertility workup, IUI, IVF, ICSI, egg/sperm donation, and surrogacy management. We combine advanced technology with a deeply personal approach.', 'Activity', 'infertility-ivf', 5),
('Cancer Screening', 'Don''t let cancer define your femininity. Early detection saves lives.', 'Comprehensive screening for cervical cancer, breast cancer, ovarian cancer, and uterine cancer with advanced diagnostic tools and compassionate counseling.', 'Shield', 'cancer-screening', 6);

-- Seed doctors
INSERT INTO doctors (name, specialization, qualification, experience, bio, image_url, sort_order) VALUES
('Dr. Deven Jogal', 'Senior Gynecologist & IVF Expert', 'MBBS, MS (OB/GYN), Fellowship in IVF', '15+ Years', 'Dr. Deven Jogal is a dedicated specialist providing the best care for maternity and infertility treatments with a compassionate approach. He is known for his expertise in advanced laparoscopic surgery and IVF.', 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80', 1),
('Dr. Neha Sharma', 'Obstetrician & High-Risk Pregnancy Specialist', 'MBBS, DGO, DNB', '10+ Years', 'Expert in high-risk pregnancies and minimally invasive endoscopic procedures. Known for her caring approach towards expecting mothers.', 'https://images.unsplash.com/photo-1594824436998-d843232c2196?auto=format&fit=crop&w=400&q=80', 2);

-- Seed testimonials
INSERT INTO testimonials (patient_name, review, rating, source) VALUES
('Bhakti Varsani', 'It''s our 2nd delivery. Dr gives 100% attention. Never in a hurry. After experiencing, recommended most.', 5, 'Google Review'),
('Pooja Joshi', 'This was our first experience here and I am so happy with the treatment, especially Dr Deven Jogal — he is a wonderful person.', 5, 'Google Review'),
('Pallavi Manek', 'The staff and cleanliness at hospital is appreciated. Thanks from heart to all the team.', 5, 'Google Review');

-- Seed about content
INSERT INTO about_content (hospital_name, tagline, description, mission, vision, years_experience, happy_patients, expert_staff, emergency_text) VALUES
('Jogal Women''s Hospital',
 'Best place for women''s health and wellness in Kutch — Gujarat',
 'Jogal Women''s Hospital provides top-notch maternity services, advanced gynaecological care, and expert infertility treatments. We believe every woman deserves access to quality healthcare in a dignified and comfortable environment. Our team is dedicated to providing compassionate, patient-first care.',
 'To provide world-class women''s healthcare accessible to everyone in the Kutch region with compassion and clinical excellence.',
 'To be the most trusted women''s hospital in Gujarat, setting new standards in maternity, gynecology, and fertility care.',
 '10+', '5000+', '20+', '24/7');

-- Seed site settings
INSERT INTO site_settings (hospital_name, phone, email, address, google_maps_embed, whatsapp_number) VALUES
('Jogal Women''s Hospital',
 '+91 9601426225',
 'care@jogalwomenshospital.com',
 'Aakashdeep Complex, Near Leva Patel Hospital Rd, opp. Reliance Petrol Pump, Aiya Nagar, Bhuj, Gujarat 370001',
 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3666.123456789!2d69.66!3d23.25!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDE1JzAwLjAiTiA2OcKwMzknMzYuMCJF!5e0!3m2!1sen!2sin!4v1234567890',
 '+919601426225');

-- Seed FAQs
INSERT INTO faqs (question, answer, category, sort_order) VALUES
('What services does Jogal Women''s Hospital provide?', 'We provide comprehensive women''s healthcare including maternity care, gynecology, IVF & infertility treatments, endoscopy, cancer screening, and 24/7 emergency services.', 'General', 1),
('Do you offer IVF treatment?', 'Yes, we offer complete IVF and fertility treatments including IUI, IVF, ICSI, and other advanced reproductive technologies.', 'Infertility', 2),
('What are the visiting hours?', 'Our OPD is open from 9 AM to 9 PM. Emergency services are available 24/7.', 'General', 3),
('How can I book an appointment?', 'You can book an appointment through our website, call us at +91 9601426225, or visit the hospital directly.', 'General', 4);

-- Seed health packages
INSERT INTO health_packages (title, description, price, features, is_popular, sort_order) VALUES
('Basic Women''s Health Checkup', 'Essential health screening for women of all ages', '₹1,499', ARRAY['CBC & Blood Sugar', 'Thyroid Profile', 'Urine Analysis', 'BMI & BP Check', 'Doctor Consultation'], false, 1),
('Complete Gynecology Package', 'Comprehensive gynecological assessment', '₹3,999', ARRAY['All Basic Package Tests', 'Pap Smear', 'Pelvic Ultrasound', 'Breast Examination', 'Hormone Panel', 'Expert Consultation'], true, 2),
('Maternity Package', 'Complete pregnancy care from conception to delivery', '₹24,999', ARRAY['All Prenatal Checkups', 'Ultrasound Scans', 'Lab Investigations', 'Normal/C-Section Delivery', '3-Day Hospital Stay', 'Newborn Care'], false, 3);
