import { ProductCategory } from '../types';

interface ProductSeed {
  name: string;
  basePrice: number;
  description: string;
  highlights: string[];
}

interface CategorySeed {
  category: ProductCategory;
  description: string;
  spotlight: string;
  image: string;
  brands: string[];
  gallery: string[];
  products: ProductSeed[];
}

export const catalogSeeds: CategorySeed[] = [
  {
    category: 'Electronics',
    description: 'Precision devices for focused work, immersive sound, and clean connected living.',
    spotlight: 'Best for hybrid work and entertainment setups',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    brands: ['Apple', 'Sony', 'Samsung', 'Bose', 'JBL', 'Canon', 'Garmin', 'Dell'],
    gallery: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=1200&q=80'
    ],
    products: [
      {
        name: 'Aural Pro Headphones',
        basePrice: 249,
        description:
          '{brand} tuned these wireless headphones for rich detail, long-wear comfort, and calm travel days.',
        highlights: ['Active noise canceling', '40-hour battery', 'Fast pairing']
      },
      {
        name: 'Studio 14 Laptop',
        basePrice: 1399,
        description:
          'The {brand} Studio 14 balances slim industrial design with everyday creator performance and all-day battery life.',
        highlights: ['14-inch display', 'Lightweight chassis', 'Fast SSD storage']
      },
      {
        name: 'Lumina 4K Monitor',
        basePrice: 499,
        description:
          '{brand} delivers crisp 4K detail, accurate color, and a minimalist stand built for focused desks.',
        highlights: ['4K UHD panel', 'USB-C connectivity', 'Slim bezel design']
      },
      {
        name: 'Vector Smartwatch',
        basePrice: 329,
        description:
          'A refined {brand} smartwatch with health insights, workout tracking, and understated premium styling.',
        highlights: ['Heart-rate tracking', 'GPS built-in', 'Five-day battery']
      },
      {
        name: 'Pulse Bluetooth Speaker',
        basePrice: 179,
        description:
          'The {brand} Pulse speaker brings balanced sound, portable durability, and weekend-ready battery life.',
        highlights: ['Portable audio', 'Water resistant', 'Stereo pairing']
      }
    ]
  },
  {
    category: 'Fashion Men',
    description: 'Tailored menswear essentials with premium textures and quiet luxury proportions.',
    spotlight: 'Refined layers that move from weekday to weekend',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80',
    brands: ['Theory', 'COS', 'Reiss', 'APC', 'Club Monaco', 'AllSaints', 'Everlane', 'Ted Baker'],
    gallery: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80'
    ],
    products: [
      {
        name: 'Tailored Wool Coat',
        basePrice: 298,
        description:
          'A polished {brand} overcoat cut with clean lines, a soft shoulder, and room for layered knitwear.',
        highlights: ['Italian wool blend', 'Tailored silhouette', 'Interior pocket']
      },
      {
        name: 'Merino Crew Sweater',
        basePrice: 118,
        description:
          'This {brand} knit uses fine-gauge merino for breathable warmth and a sharp year-round fit.',
        highlights: ['Merino yarn', 'Ribbed cuffs', 'Lightweight warmth']
      },
      {
        name: 'Relaxed Oxford Shirt',
        basePrice: 92,
        description:
          '{brand} updates the classic oxford with softened structure and an easy modern drape.',
        highlights: ['Button-down collar', 'Soft-washed cotton', 'Relaxed fit']
      },
      {
        name: 'Selvedge Denim Jean',
        basePrice: 146,
        description:
          'Crafted by {brand}, this denim pair combines lasting structure with a broken-in everyday feel.',
        highlights: ['Selvedge edge', 'Straight fit', 'Premium hardware']
      },
      {
        name: 'Structured Bomber Jacket',
        basePrice: 224,
        description:
          'The {brand} bomber is trimmed back for cleaner lines, better layering, and understated impact.',
        highlights: ['Matte shell', 'Two-way zip', 'Soft lining']
      }
    ]
  },
  {
    category: 'Fashion Women',
    description: 'Elegant womenswear with soft tailoring, elevated drape, and polished seasonal color.',
    spotlight: 'Wardrobe foundations that feel editorial and wearable',
    image:
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80',
    brands: ['Vince', 'Sezane', 'Reformation', 'Maje', 'Sandro', 'Aritzia', 'Theory', 'Self Portrait'],
    gallery: [
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80'
    ],
    products: [
      {
        name: 'Silk Slip Dress',
        basePrice: 198,
        description:
          '{brand} shapes this slip dress with fluid lines, tonal sheen, and evening-ready ease.',
        highlights: ['Silk blend', 'Bias-cut drape', 'Adjustable straps']
      },
      {
        name: 'Cashmere Cardigan',
        basePrice: 176,
        description:
          'A soft {brand} cardigan designed for elegant layering, lightweight warmth, and a refined hand feel.',
        highlights: ['Cashmere blend', 'Mother-of-pearl buttons', 'Relaxed shape']
      },
      {
        name: 'Pleated Wide-Leg Trouser',
        basePrice: 144,
        description:
          '{brand} gives this trouser a graceful long line with subtle pleating and a clean waistband.',
        highlights: ['Wide-leg silhouette', 'Tailored pleats', 'Day-to-night wear']
      },
      {
        name: 'Satin Button Blouse',
        basePrice: 124,
        description:
          'This satin {brand} blouse brings quiet polish to office days, dinners, and easy layered looks.',
        highlights: ['Soft satin finish', 'Covered placket', 'Fluid fit']
      },
      {
        name: 'Cropped Trench Coat',
        basePrice: 238,
        description:
          '{brand} updates the trench with a shorter proportion, clean hardware, and architectural structure.',
        highlights: ['Water-resistant shell', 'Waist tie', 'Modern cropped cut']
      }
    ]
  },
  {
    category: 'Footwear',
    description: 'Everyday shoes spanning polished leather pairs, clean sneakers, and performance silhouettes.',
    spotlight: 'A smarter rotation for commuting, training, and weekends',
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80',
    brands: ['Nike', 'Adidas', 'New Balance', 'Cole Haan', 'Veja', 'On', 'Asics', 'Clarks'],
    gallery: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=1200&q=80'
    ],
    products: [
      {
        name: 'Court Sneaker',
        basePrice: 118,
        description:
          '{brand} refines the classic court profile with crisp leather panels and everyday comfort.',
        highlights: ['Leather upper', 'Cushioned footbed', 'Low-profile sole']
      },
      {
        name: 'Leather Chelsea Boot',
        basePrice: 214,
        description:
          'This {brand} boot is cut from supple leather with a sleek toe and versatile city-ready stance.',
        highlights: ['Elastic side gusset', 'Leather lining', 'Grip outsole']
      },
      {
        name: 'Performance Runner',
        basePrice: 156,
        description:
          '{brand} tunes this running shoe for quick transitions, supportive cushioning, and breathable miles.',
        highlights: ['Responsive foam', 'Engineered mesh', 'Training ready']
      },
      {
        name: 'Suede Loafer',
        basePrice: 168,
        description:
          'A soft suede {brand} loafer for dressed-down tailoring, travel days, and polished off-hours.',
        highlights: ['Suede upper', 'Flexible sole', 'Slip-on ease']
      },
      {
        name: 'Trail Hiker',
        basePrice: 188,
        description:
          '{brand} balances trail traction, lightweight support, and weather-ready materials in this modern hiker.',
        highlights: ['All-terrain outsole', 'Padded collar', 'Weather-resistant finish']
      }
    ]
  },
  {
    category: 'Home & Kitchen',
    description: 'Design-led kitchen and home essentials with durable materials and countertop-worthy form.',
    spotlight: 'Practical upgrades for cooks, hosts, and organized homes',
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    brands: ['Le Creuset', 'Fellow', 'Ninja', 'KitchenAid', 'Vitamix', 'Our Place', 'Breville', 'Cuisinart'],
    gallery: [
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80'
    ],
    products: [
      {
        name: 'Cast Iron Dutch Oven',
        basePrice: 172,
        description:
          '{brand} delivers dependable heat retention, beautiful enamel finish, and oven-to-table presentation.',
        highlights: ['Enameled cast iron', 'Large loop handles', 'Oven safe']
      },
      {
        name: 'Espresso Coffee Maker',
        basePrice: 299,
        description:
          'The {brand} espresso maker pairs compact engineering with cafe-style pressure and milk texturing.',
        highlights: ['15-bar pump', 'Steam wand', 'Compact footprint']
      },
      {
        name: 'Smart Air Fryer Oven',
        basePrice: 238,
        description:
          '{brand} combines speed, crisp convection, and streamlined controls for weeknight efficiency.',
        highlights: ['Multiple cook modes', 'Digital controls', 'Family-size capacity']
      },
      {
        name: 'Stoneware Dinner Set',
        basePrice: 124,
        description:
          'A tactile {brand} dinnerware set that layers beautifully into modern tables and daily rituals.',
        highlights: ['Service for four', 'Dishwasher safe', 'Matte glaze finish']
      },
      {
        name: 'Chef Knife Block',
        basePrice: 146,
        description:
          '{brand} builds this knife set for prep confidence, balanced handling, and a clean countertop presence.',
        highlights: ['Forged steel blades', 'Wood block', 'Everyday prep kit']
      }
    ]
  },
  {
    category: 'Beauty',
    description: 'Skincare, fragrance, and beauty tools curated for polished routines and visible results.',
    spotlight: 'Daily rituals with sensorial textures and elevated packaging',
    image:
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80',
    brands: ['Aesop', 'Rare Beauty', 'Tatcha', 'Olaplex', 'Glossier', 'Sunday Riley', 'Charlotte Tilbury', 'Necessaire'],
    gallery: [
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1200&q=80'
    ],
    products: [
      {
        name: 'Vitamin C Serum',
        basePrice: 46,
        description:
          '{brand} formulates this brightening serum to support tone, clarity, and a glassy morning finish.',
        highlights: ['Brightening complex', 'Daily antioxidant care', 'Lightweight texture']
      },
      {
        name: 'Hydration Face Cream',
        basePrice: 58,
        description:
          'A rich but balanced {brand} moisturizer that leaves skin supple, calm, and comfortably nourished.',
        highlights: ['Barrier support', 'Soft finish', 'Derm-tested formula']
      },
      {
        name: 'Repair Hair Mask',
        basePrice: 39,
        description:
          '{brand} designed this intensive mask to smooth damage, soften texture, and restore shine.',
        highlights: ['Weekly treatment', 'Split-end support', 'Glossy finish']
      },
      {
        name: 'Signature Eau de Parfum',
        basePrice: 84,
        description:
          'The {brand} signature fragrance layers fresh top notes with warm woods for an elegant dry down.',
        highlights: ['Long-wear scent', 'Layer-friendly profile', 'Glass bottle']
      },
      {
        name: 'Artist Brush Set',
        basePrice: 62,
        description:
          '{brand} balances soft bristles and precise shapes in this professional-grade beauty brush collection.',
        highlights: ['Five-piece set', 'Soft synthetic bristles', 'Travel pouch']
      }
    ]
  },
  {
    category: 'Sports',
    description: 'Training and recovery gear built for movement, discipline, and modern at-home fitness.',
    spotlight: 'High-performance tools for routines that actually stick',
    image:
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80',
    brands: ['Peloton', 'Nike', 'Adidas', 'Therabody', 'Garmin', 'Lululemon', 'Bowflex', 'Wilson'],
    gallery: [
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1518611012118-f8d4cf1a0d88?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1571019613914-85f342c55f55?auto=format&fit=crop&w=1200&q=80'
    ],
    products: [
      {
        name: 'Adjustable Dumbbell Set',
        basePrice: 229,
        description:
          '{brand} keeps strength training compact and versatile with quick weight changes and a stable grip.',
        highlights: ['Compact storage', 'Quick-adjust dial', 'Home gym ready']
      },
      {
        name: 'Carbon Yoga Mat',
        basePrice: 88,
        description:
          'The {brand} mat provides grounded grip, dense cushioning, and a clean finish for daily flows.',
        highlights: ['Non-slip surface', 'Carrying strap', 'Dense support']
      },
      {
        name: 'Recovery Massage Gun',
        basePrice: 196,
        description:
          '{brand} tunes this massage gun for muscle recovery, quiet sessions, and compact portability.',
        highlights: ['Quiet motor', 'Multiple heads', 'Long battery life']
      },
      {
        name: 'Resistance Band Kit',
        basePrice: 54,
        description:
          '{brand} makes travel-friendly strength sessions easy with progressive resistance and durable materials.',
        highlights: ['Three resistance levels', 'Door anchor included', 'Portable pouch']
      },
      {
        name: 'Indoor Cycling Bike',
        basePrice: 799,
        description:
          '{brand} delivers studio-style cardio with smooth resistance, a stable frame, and a sleek footprint.',
        highlights: ['Silent belt drive', 'Adjustable fit', 'Performance display']
      }
    ]
  },
  {
    category: 'Books',
    description: 'Thoughtful reads spanning design, business, wellness, and modern lifestyle inspiration.',
    spotlight: 'Coffee-table worthy titles and practical reads with staying power',
    image:
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1200&q=80',
    brands: ['Penguin', 'HarperCollins', 'Phaidon', 'Taschen', 'Chronicle', 'Random House', 'Monacelli', 'Simon & Schuster'],
    gallery: [
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1200&q=80'
    ],
    products: [
      {
        name: 'The Quiet Circuit',
        basePrice: 28,
        description:
          '{brand} publishes this sharp study of calm technology, better tools, and intentional digital habits.',
        highlights: ['Hardcover edition', 'Design-forward writing', 'Giftable format']
      },
      {
        name: 'The Future Kitchen',
        basePrice: 34,
        description:
          'A beautifully produced {brand} title exploring materials, rituals, and the next wave of home cooking.',
        highlights: ['Full-color photography', 'Modern home focus', 'Large-format print']
      },
      {
        name: 'The Modern Runner',
        basePrice: 24,
        description:
          '{brand} pairs training advice with visual storytelling in this motivating and practical running guide.',
        highlights: ['Training insights', 'Wellness perspective', 'Easy reference chapters']
      },
      {
        name: 'Living With Light',
        basePrice: 42,
        description:
          'This {brand} design volume studies lighting, atmosphere, and spatial calm through iconic interiors.',
        highlights: ['Interior photography', 'Collector-worthy print', 'Design reference']
      },
      {
        name: 'The Crafted Closet',
        basePrice: 29,
        description:
          '{brand} curates timeless wardrobe advice, fabric insight, and practical styling frameworks in one volume.',
        highlights: ['Wardrobe strategy', 'Beautiful cover design', 'Long-shelf-life reference']
      }
    ]
  }
];
