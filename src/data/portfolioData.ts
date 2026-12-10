export interface NavItem {
  id: string;
  label: string;
  path: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: 'pen' | 'monitor' | 'layers' | 'printer' | 'gem';
  deliverables: string[];
  timeline: string;
}

export interface ProjectGalleryItem {
  title: string;
  image: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  categoryLine: string;
  category:
    | 'Logo Design'
    | 'Brand Identity'
    | 'Website Design'
    | 'Social Media'
    | 'Packaging Design'
    | 'Brand Identity & Packaging Design'
    | 'Print Media';
  filterCategories?: string[];
  image: string;
  client: string;
  year: string;
  summary: string;
  deliverables: string[];
  tools: string[];
  gallery?: ProjectGalleryItem[];
}

export interface SkillItem {
  id: string;
  name: string;
  percentage: number;
  badgeType: 'ps' | 'ai' | 'elementor' | 'wp' | 'branding' | 'ui';
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  icon: 'search' | 'pencil' | 'code' | 'check';
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'about', label: 'About', path: '/about' },
  { id: 'services', label: 'Services', path: '/services' },
  { id: 'portfolio', label: 'Portfolio', path: '/portfolio' },
  { id: 'contact', label: 'Contact', path: '/contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'logo-design',
    title: 'Logo Design',
    description: 'Unique and memorable logos that define your brand.',
    icon: 'pen',
    deliverables: ['Primary & Secondary Marks', 'Vector Source Files (AI, SVG, EPS)', 'Monochrome & Color Variations'],
    timeline: '3–5 Days',
  },
  {
    id: 'website-design',
    title: 'Website Design',
    description: 'Modern, responsive websites that look great and perform well.',
    icon: 'monitor',
    deliverables: ['Custom UI/UX Layout', 'WordPress & Elementor Build', 'Mobile-First Responsive Design'],
    timeline: '1–2 Weeks',
  },
  {
    id: 'social-media-design',
    title: 'Social Media Design',
    description: 'Engaging and on-brand content for all social platforms.',
    icon: 'layers',
    deliverables: ['Instagram & Facebook Post Kits', 'Carousel & Story Templates', 'Ad Creatives & Banners'],
    timeline: '2–4 Days',
  },
  {
    id: 'print-design',
    title: 'Print Design',
    description: 'Professional print materials like brochures, flyers, and business cards.',
    icon: 'printer',
    deliverables: ['Print-Ready CMYK Files', 'Business Cards & Stationery', 'Brochures, Flyers & Packaging'],
    timeline: '3–5 Days',
  },
  {
    id: 'visual-identity',
    title: 'Visual Identity',
    description: 'A complete and consistent brand look & feel across all platforms.',
    icon: 'gem',
    deliverables: ['Brand Style Guidelines', 'Color Palette & Typography', 'Complete Brand Collateral'],
    timeline: '1–2 Weeks',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'logo-folio',
    title: 'Logo Folio',
    categoryLine: 'Logo Design • Brand Marks • Typography • Visual Identity',
    category: 'Logo Design',
    image: '/images/logo-folio/cover-logo-folio.webp',
    client: 'Selected Brand & Corporate Clients',
    year: '2026',
    summary:
      'A curated collection of twelve bespoke logo marks and custom wordmarks spanning healthcare, hospitality, wellness, fashion, technology, and consumer brands—each crafted for memorability, scalability, and timeless visual clarity.',
    deliverables: [
      'Custom Brand Marks & Symbols',
      'Bespoke Wordmarks & Typography',
      'Scalable Vector Master Files (AI, SVG, EPS)',
      'Color & Monochrome Logo Variations',
    ],
    tools: ['Adobe Illustrator', 'Typography', 'Brand Geometry'],
    gallery: [
      { title: 'Sai Heart Hospital', image: '/images/logo-folio/01-sai-heart-hospital.webp' },
      { title: 'HEUPOSS', image: '/images/logo-folio/02-heuposs.webp' },
      { title: 'Akiram', image: '/images/logo-folio/03-akiram.webp' },
      { title: 'Barbent', image: '/images/logo-folio/04-barbent.webp' },
      { title: 'Ourvita', image: '/images/logo-folio/05-ourvita.webp' },
      { title: 'CRYST Hotels & Resorts', image: '/images/logo-folio/06-cryst-hotels-resorts.webp' },
      { title: 'Alexan', image: '/images/logo-folio/07-alexan.webp' },
      { title: 'Western', image: '/images/logo-folio/08-western.webp' },
      { title: 'Sunplus', image: '/images/logo-folio/09-sunplus.webp' },
      { title: 'TRESLR', image: '/images/logo-folio/10-treslr.webp' },
      { title: 'VINOMA', image: '/images/logo-folio/11-vinoma.webp' },
      { title: 'Mystishy', image: '/images/logo-folio/12-mystishy.webp' },
    ],
  },
  {
    id: 'website-design',
    title: 'Website Design',
    categoryLine: 'Web Design • UI/UX Design • Website Redesign',
    category: 'Website Design',
    image: '/images/website-design/01-website-redesign-overview.jpg',
    client: 'Design Concept • Epic Games Store Redesign',
    year: '2026',
    summary:
      'A modern UI/UX website redesign concept for the Epic Games Store focused on streamlined navigation, clearer game discovery, improved categorization, and an elevated dark-mode storefront experience.',
    deliverables: [
      'Website Redesign Overview & UX Strategy',
      'Before & After Storefront Comparison',
      'Main Pages & Responsive UI System',
      'Interactive Wishlist & Discovery Concepts',
    ],
    tools: ['UI/UX Design', 'Figma', 'Adobe Photoshop'],
    gallery: [
      { title: 'Website Redesign Overview & Key Features', image: '/images/website-design/01-website-redesign-overview.jpg' },
      { title: 'Before & After Website Redesign', image: '/images/website-design/02-before-after-redesign.jpg' },
      { title: 'Main Website Pages & UI Design', image: '/images/website-design/03-main-pages-ui-design.jpg' },
    ],
  },
  {
    id: 'social-media',
    title: 'Social Media',
    categoryLine: 'Social Media Design • Content Design • Digital Advertising',
    category: 'Social Media',
    image: '/images/social-media/01-social-media-campaign-suite.jpg',
    client: 'Multiple Brand & Commercial Campaigns',
    year: '2026',
    summary:
      'A curated collection of scroll-stopping social media posts, promotional ad creatives, product highlights, and festival campaigns crafted for high engagement across Instagram and Facebook.',
    deliverables: [
      'Instagram & Facebook Post Suites',
      'Promotional & Product Ad Creatives',
      'Event, Travel & Food Campaign Visuals',
      'Consistent Brand Grid Templates',
    ],
    tools: ['Adobe Photoshop', 'Adobe Illustrator'],
    gallery: [
      { title: 'Social Media Campaign & Ad Suite', image: '/images/social-media/01-social-media-campaign-suite.jpg' },
      { title: 'Instagram Content & Promotional Grid', image: '/images/social-media/02-instagram-content-grid.jpg' },
    ],
  },
  {
    id: 'packaging-designs',
    title: 'Packaging Designs',
    categoryLine: 'Product Packaging • Label Design • Mockup Design',
    category: 'Packaging Design',
    image: '/images/maryam-organic/cover-brand-identity.jpg',
    client: 'Multiple FMCG, Food & Skincare Brands',
    year: '2026',
    summary:
      'A combined showcase of product packaging, label design, and 3D mockups across food, beverage, skincare, and consumer goods—including Arabian Dates, Strawberry Milkshake, Paneer Tikka Masala, Face Wash, Cookies, Ice Cream, Spices, Ketchup, LED Bulbs, Banana Chips, and Maryam Organic Hair Oil.',
    deliverables: [
      'Pouch, Box, Can & Tube Packaging',
      'Print-Ready Die-Lines & Labels',
      'Gift Box & Retail Display Mockups',
      'Photorealistic 3D Product Presentations',
    ],
    tools: ['Adobe Illustrator', 'Adobe Photoshop', '3D Mockup'],
    gallery: [
      { title: 'Arabian Dates, Milkshake, Masala, Face Wash & Cookie', image: '/images/packaging-designs/food-personal-care-showcase.jpg' },
      { title: 'Ice Cream, Chilli Powder, Ketchup, LED Bulb & Banana Chips', image: '/images/packaging-designs/snacks-condiments-showcase.jpg' },
      { title: 'Product Packaging Mockup', image: '/images/maryam-organic/01-product-packaging.jpg' },
      { title: 'Hair Oil Bottle & Label Design', image: '/images/maryam-organic/02-bottle-label-design.jpg' },
      { title: 'Branded Shopping Bag', image: '/images/maryam-organic/04-branded-shopping-bag.jpg' },
      { title: 'Premium Gift Box Packaging', image: '/images/maryam-organic/08-gift-box-packaging.jpg' },
    ],
  },
  {
    id: 'morning-nook-cafe',
    title: 'Morning Nook Café – Brand Identity',
    categoryLine: 'Logo Design • Visual Identity • Brand Packaging',
    category: 'Brand Identity',
    image: '/images/morning-nook-cafe-mockup.jpg',
    client: 'Morning Nook Café',
    year: '2026',
    summary:
      'Developed a warm, cohesive brand identity system for Morning Nook Café spanning a custom sunrise-and-coffee-cup emblem, bespoke pattern language, staff apparel, signage, stationery, and takeout packaging.',
    deliverables: ['Logo & Brand Mark', 'Custom Brand Pattern', 'Apparel, Signage & Stationery', 'Cups, Bags & Bakery Box Packaging'],
    tools: ['Adobe Illustrator', 'Adobe Photoshop'],
    gallery: [
      { title: 'Logo Design', image: '/images/morning-nook/01-logo-design.jpg' },
      { title: 'Branded Cap', image: '/images/morning-nook/02-branded-cap.jpg' },
      { title: 'Polo Shirt / Staff Uniform', image: '/images/morning-nook/03-polo-uniform.jpg' },
      { title: 'Coffee Cup Design', image: '/images/morning-nook/04-coffee-cup.jpg' },
      { title: 'Brand Pattern', image: '/images/morning-nook/05-brand-pattern.jpg' },
      { title: 'Business Card Design', image: '/images/morning-nook/06-business-card.jpg' },
      { title: 'Café Exterior Signage', image: '/images/morning-nook/07-exterior-signage.jpg' },
      { title: 'Shopping Bag Design', image: '/images/morning-nook/08-shopping-bag.jpg' },
      { title: 'Pastry Box Packaging', image: '/images/morning-nook/09-pastry-box.jpg' },
    ],
  },
  {
    id: 'print-media',
    title: 'Print Media – Advertising & Marketing Design',
    categoryLine: 'Brochure Design • Billboard Design • Standee Design',
    category: 'Print Media',
    image: '/images/print-media/brochure-design.jpg',
    client: 'Multiple Commercial & Real Estate Brands',
    year: '2026',
    summary:
      'Designed high-impact print and outdoor advertising collateral including multi-page interior design brochures, promotional roll-up standees, and large-format highway billboards crafted for maximum readability and brand recall.',
    deliverables: [
      'Multi-Spread Print Brochures',
      'Roll-Up Standee Displays',
      'Large-Format Outdoor Billboards',
      'Print-Ready CMYK Production Files',
    ],
    tools: ['Adobe Illustrator', 'Adobe Photoshop', 'CorelDRAW'],
    gallery: [
      { title: 'Brochure Design', image: '/images/print-media/brochure-design.jpg' },
      { title: 'Standee Design', image: '/images/print-media/standee-design.jpg' },
      { title: 'Billboard Design', image: '/images/print-media/billboard-design.jpg' },
    ],
  },
  {
    id: 'ourvita',
    title: 'Ourvita – Brand Identity',
    categoryLine: 'Logo Design • Visual Identity • Brand Strategy • Stationery Design',
    category: 'Brand Identity',
    image: '/images/ourvita/01-brand-overview.jpg',
    client: 'Ourvita • Cosmetics & Skincare',
    year: '2026',
    summary:
      'Created a clean, eco-conscious brand identity for Ourvita, a natural cosmetics and skincare brand. The system pairs a custom rounded wordmark featuring a subtle negative-space leaf motif with a botanical green palette, Labora typography, brand pattern, stationery suite, and digital touchpoints.',
    deliverables: [
      'Wordmark Logo & Negative-Space Leaf Motif',
      'Color Palette & Labora Typography System',
      'Stationery Suite (Letterhead, Envelope, ID & Cards)',
      'Packaging, Social Media & Web Applications',
    ],
    tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Brand Strategy'],
    gallery: [
      { title: 'Brand Overview, Color Palette & Typography', image: '/images/ourvita/01-brand-overview.jpg' },
      { title: 'Logo Concept & Design Explanation', image: '/images/ourvita/02-logo-concept.jpg' },
      { title: 'Brand Applications, Stationery & Digital Branding', image: '/images/ourvita/03-brand-applications.jpg' },
    ],
  },
];

export const SKILLS: SkillItem[] = [
  { id: 'photoshop', name: 'Photoshop', percentage: 95, badgeType: 'ps' },
  { id: 'wordpress', name: 'WordPress', percentage: 92, badgeType: 'wp' },
  { id: 'illustrator', name: 'Illustrator', percentage: 90, badgeType: 'ai' },
  { id: 'branding', name: 'Branding', percentage: 95, badgeType: 'branding' },
  { id: 'elementor', name: 'Elementor', percentage: 88, badgeType: 'elementor' },
  { id: 'ui-design', name: 'UI Design', percentage: 90, badgeType: 'ui' },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discover',
    description: 'Understand your goals, ideas, and requirements.',
    icon: 'search',
  },
  {
    step: '02',
    title: 'Design',
    description: 'Create modern and purpose-driven concepts.',
    icon: 'pencil',
  },
  {
    step: '03',
    title: 'Develop',
    description: 'Turn the design into a functional and polished solution.',
    icon: 'code',
  },
  {
    step: '04',
    title: 'Deliver',
    description: "Finalize, share, and ensure you're 100% satisfied.",
    icon: 'check',
  },
];
