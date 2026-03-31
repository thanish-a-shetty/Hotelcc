INSERT INTO hotels (id, name, location, price, rating, image_url)
VALUES
  (1, 'Aurora Bay Hotel', 'Miami Beach, FL', 189.00, 4.7, 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1400&q=80'),
  (2, 'Seaside Serenity Resort', 'San Diego, CA', 229.00, 4.6, 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80'),
  (3, 'Urban Grove Suites', 'Austin, TX', 145.00, 4.4, 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1400&q=80'),
  (4, 'Cedar Ridge Lodge', 'Denver, CO', 179.00, 4.5, 'https://images.unsplash.com/photo-1496412705862-e0088f16f791?auto=format&fit=crop&w=1400&q=80'),
  (5, 'Marina Executive Hotel', 'Seattle, WA', 260.00, 4.8, 'https://images.unsplash.com/photo-1505693319424-bf8c8b06f8f9?auto=format&fit=crop&w=1400&q=80')
ON CONFLICT (id) DO NOTHING;

