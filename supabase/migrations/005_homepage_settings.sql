-- Homepage Content Management System
-- This allows editing all homepage sections from the admin dashboard

-- Main homepage settings table
CREATE TABLE homepage_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  section_key TEXT UNIQUE NOT NULL,
  section_data JSONB NOT NULL,
  is_active BOOLEAN DEFAULT true,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert default homepage sections
INSERT INTO homepage_settings (section_key, section_data) VALUES
-- Hero Section
('hero', '{
  "title": "Discover Your Next Adventure",
  "subtitle": "Explore breathtaking destinations with our curated travel packages",
  "primaryButtonText": "Explore Packages",
  "primaryButtonLink": "/packages",
  "secondaryButtonText": "Plan Your Trip",
  "secondaryButtonLink": "/contact",
  "backgroundImage": "/hero-bg.jpg"
}'::jsonb),

-- Stats Section
('stats', '{
  "stats": [
    {"label": "Happy Travelers", "value": "10,000+", "icon": "Users"},
    {"label": "Destinations", "value": "50+", "icon": "MapPin"},
    {"label": "Tour Packages", "value": "200+", "icon": "Package"},
    {"label": "Years Experience", "value": "15+", "icon": "Award"}
  ]
}'::jsonb),

-- Features Section
('features', '{
  "title": "Why Choose SafarSoul",
  "subtitle": "Experience the difference with our premium travel services",
  "features": [
    {
      "title": "Best Price Guarantee",
      "description": "We offer competitive prices and exclusive deals on all our packages",
      "icon": "DollarSign"
    },
    {
      "title": "Expert Guidance",
      "description": "Our experienced travel consultants help you plan the perfect trip",
      "icon": "Users"
    },
    {
      "title": "24/7 Support",
      "description": "Round-the-clock customer support for a worry-free travel experience",
      "icon": "HeadphonesIcon"
    },
    {
      "title": "Secure Booking",
      "description": "Safe and secure payment options for your peace of mind",
      "icon": "Shield"
    }
  ]
}'::jsonb),

-- Testimonials Section
('testimonials', '{
  "title": "What Our Travelers Say",
  "subtitle": "Real experiences from real travelers",
  "testimonials": [
    {
      "name": "Sarah Johnson",
      "location": "New York, USA",
      "rating": 5,
      "text": "Amazing experience! The Dubai package exceeded all expectations. Everything was perfectly organized.",
      "image": "/testimonial-1.jpg"
    },
    {
      "name": "Michael Chen",
      "location": "Singapore",
      "rating": 5,
      "text": "Best vacation ever! The Maldives resort was paradise. Thank you SafarSoul for the memories!",
      "image": "/testimonial-2.jpg"
    },
    {
      "name": "Emma Williams",
      "location": "London, UK",
      "rating": 5,
      "text": "The European tour was incredible. Great value for money and excellent service throughout.",
      "image": "/testimonial-3.jpg"
    }
  ]
}'::jsonb),

-- CTA Section
('cta', '{
  "title": "Ready to Start Your Journey?",
  "subtitle": "Book your dream vacation today and create memories that last a lifetime",
  "buttonText": "Get Started",
  "buttonLink": "/packages",
  "backgroundImage": "/cta-bg.jpg"
}'::jsonb);

-- Auto-update timestamp trigger
CREATE TRIGGER update_homepage_settings_updated_at 
BEFORE UPDATE ON homepage_settings
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Success message
DO $$
BEGIN
  RAISE NOTICE 'Homepage settings table created successfully with default content!';
END $$;
