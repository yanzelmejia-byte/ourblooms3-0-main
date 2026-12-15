create table public.products (
  id bigint generated always as identity primary key,
  name text not null,
  description text,
  price numeric(10, 2) not null check (price >= 0),
  image_url text not null,
  category text not null default 'Bouquets',
  stock integer not null default 0 check (stock >= 0),
  created_at timestamptz not null default now()
);

alter table public.products enable row level security;

create policy "Anyone can read products"
  on public.products for select
  to anon, authenticated
  using (true);

insert into public.products (name, description, price, image_url, category, stock)
values
  ('Dawn Bloom', 'Golden and white seasonal flowers, gathered into a bright bunch.', 55.00, '/images/products/dawn-bloom.png', 'Bouquets', 25),
  ('Solstice Stems', 'A colorful bouquet of lilies and seasonal blooms.', 30.00, '/images/products/lily-bouquet.png', 'Bouquets', 25),
  ('Whisper Greens', 'Fresh tulips arranged in a graceful, garden-inspired bunch.', 120.00, '/images/products/tulips-vase.png', 'Bouquets', 25),
  ('Clarity Petals', 'Soft pink roses for a timeless and thoughtful gift.', 55.00, '/images/products/pink-roses.png', 'Bouquets', 25),
  ('River Stone', 'Blush peonies gathered into a lush seasonal bouquet.', 30.00, '/images/products/peonies-vase.png', 'Bouquets', 25),
  ('Moonlit Meadow', 'A dreamy mix of lilies and delicate seasonal flowers.', 120.00, '/images/products/lily-bouquet.png', 'Bouquets', 25),
  ('Ember Leaf', 'White tulips in a clean, elegant arrangement.', 55.00, '/images/products/white-tulips.png', 'Bouquets', 25),
  ('Skyline Bloom', 'A striking deep magenta peony with rich color.', 75.00, '/images/products/magenta-peony.png', 'Bouquets', 25),
  ('Still Waters', 'Pink tulips wrapped and ready for gifting.', 250.00, '/images/products/wrapped-tulips.png', 'Bouquets', 25);
