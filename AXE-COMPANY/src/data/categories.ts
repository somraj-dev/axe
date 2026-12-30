import type { NavCategory } from '../types/product'

export const NAV_CATEGORIES: NavCategory[] = [
  {
    id: 'men',
    label: 'MEN',
    to: '/category/men',
    columns: [
      {
        heading: 'Topwear',
        links: [
          { label: 'T-Shirts', to: '/category/men?category=T-Shirts' },
          { label: 'Casual Shirts', to: '/category/men?category=Shirts' },
          { label: 'Formal Shirts', to: '/category/men?category=Shirts' },
          { label: 'Sweatshirts & Hoodies', to: '/category/men?category=Hoodies' },
          { label: 'Jackets', to: '/category/men?category=Jackets' },
        ],
      },
      {
        heading: 'Bottomwear',
        links: [
          { label: 'Jeans', to: '/category/men?category=Jeans' },
          { label: 'Trousers & Chinos', to: '/category/men?category=Trousers' },
          { label: 'Joggers', to: '/category/men?category=Joggers' },
        ],
      },
      {
        heading: 'Footwear & Accessories',
        links: [
          { label: 'Sneakers', to: '/category/men?category=Footwear' },
          { label: 'Watches & Bags', to: '/category/men?category=Accessories' },
          { label: 'Sunglasses', to: '/category/men?category=Accessories' },
        ],
      },
    ],
  },
  {
    id: 'women',
    label: 'WOMEN',
    to: '/category/women',
    columns: [
      {
        heading: 'Western Wear',
        links: [
          { label: 'Dresses', to: '/category/women?category=Dresses' },
          { label: 'Tops & Tees', to: '/category/women?category=Tops' },
          { label: 'Blazers & Coats', to: '/category/women?category=Jackets' },
          { label: 'Jeans & Trousers', to: '/category/women?category=Jeans' },
        ],
      },
      {
        heading: 'Fusion & Ethnic',
        links: [
          { label: 'Kurtas & Sets', to: '/category/women?category=Kurtas' },
          { label: 'Sarees', to: '/category/women?category=Sarees' },
        ],
      },
      {
        heading: 'Footwear & Bags',
        links: [
          { label: 'Heels & Flats', to: '/category/women?category=Footwear' },
          { label: 'Handbags & Totes', to: '/category/women?category=Accessories' },
        ],
      },
    ],
  },
  {
    id: 'kids',
    label: 'KIDS',
    to: '/category/kids',
    columns: [
      {
        heading: 'Boys Clothing',
        links: [
          { label: 'T-Shirts', to: '/category/kids?category=T-Shirts&gender=Boys' },
          { label: 'Shirts & Sets', to: '/category/kids?category=Shirts&gender=Boys' },
          { label: 'Jackets', to: '/category/kids?category=Jackets&gender=Boys' },
        ],
      },
      {
        heading: 'Girls Clothing',
        links: [
          { label: 'Dresses', to: '/category/kids?category=Dresses&gender=Girls' },
          { label: 'Tops & Tees', to: '/category/kids?category=Tops&gender=Girls' },
          { label: 'Activewear', to: '/category/kids?category=Sets&gender=Girls' },
        ],
      },
    ],
  },
  {
    id: 'home',
    label: 'HOME',
    to: '/category/home',
    columns: [
      {
        heading: 'Decor & Living',
        links: [
          { label: 'Lamps & Lighting', to: '/category/home?category=Lighting' },
          { label: 'Cushions & Throws', to: '/category/home?category=Bedding' },
          { label: 'Ceramics & Vases', to: '/category/home?category=Decor' },
        ],
      },
      {
        heading: 'Home Essentials',
        links: [
          { label: 'Bedding Sets', to: '/category/home?category=Bedding' },
          { label: 'Tableware', to: '/category/home?category=Tableware' },
        ],
      },
    ],
  },
  {
    id: 'beauty',
    label: 'BEAUTY',
    to: '/category/beauty',
    columns: [
      {
        heading: 'Skincare & Glow',
        links: [
          { label: 'Serums & Moisturisers', to: '/category/beauty?category=Skincare' },
          { label: 'Cleansers', to: '/category/beauty?category=Skincare' },
        ],
      },
      {
        heading: 'Makeup & Fragrance',
        links: [
          { label: 'Perfumes & Mists', to: '/category/beauty?category=Fragrance' },
          { label: 'Lip & Cheek', to: '/category/beauty?category=Makeup' },
        ],
      },
    ],
  },
  {
    id: 'genz',
    label: 'GENZ',
    to: '/category/genz',
    columns: [
      {
        heading: 'Trending Drops',
        links: [
          { label: 'Oversized Tees', to: '/category/genz?category=T-Shirts' },
          { label: 'Streetwear Hoodies', to: '/category/genz?category=Hoodies' },
          { label: 'Chunky Sneakers', to: '/category/genz?category=Footwear' },
        ],
      },
    ],
  },
  {
    id: 'studio',
    label: 'STUDIO',
    to: '/category/studio',
    badge: 'NEW',
    columns: [
      {
        heading: 'AXE Studio Edits',
        links: [
          { label: 'Editor Picks', to: '/category/studio' },
          { label: 'Top Rated 4.4+', to: '/category/studio?sort=rating' },
          { label: 'Minimalist Capsule', to: '/category/studio?q=AXE' },
        ],
      },
    ],
  },
]

export const HOME_CATEGORY_TILES = [
  { label: 'Men T-Shirts', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=80', to: '/category/men?category=T-Shirts', offer: 'UP TO 60% OFF' },
  { label: 'Women Dresses', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=500&q=80', to: '/category/women?category=Dresses', offer: 'MIN 40% OFF' },
  { label: 'Sneakers', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80', to: '/category/all?category=Footwear', offer: 'STARTING ₹1,299' },
  { label: 'Streetwear', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=500&q=80', to: '/category/genz', offer: 'NEW DROP' },
  { label: 'Beauty Edit', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=500&q=80', to: '/category/beauty', offer: 'UP TO 35% OFF' },
  { label: 'Home & Living', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=500&q=80', to: '/category/home', offer: 'FLAT 30% OFF' },
  { label: 'Kids Wear', image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=500&q=80', to: '/category/kids', offer: 'UNDER ₹999' },
  { label: 'Accessories', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80', to: '/category/all?category=Accessories', offer: 'UP TO 50% OFF' },
]
