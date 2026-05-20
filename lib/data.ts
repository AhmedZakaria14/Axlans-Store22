export const BRANDS = [
  "Alexander McQueen",
  "Gucci",
  "Zegna",
  "Moncler",
  "Prada",
  "Louis Vuitton",
  "Hermès",
  "Boss",
  "Valentino",
  "Giuseppe Zanotti",
  "Balenciaga",
  "Nike",
  "Adidas",
  "ASICS"
];

export const CATEGORIES = [
  "Men",
  "Women",
  "Sneakers",
  "Formal",
  "Limited Edition"
];

export const COLORS = [
  "Black",
  "White",
  "Blue",
  "Brown",
  "Grey",
  "Beige",
  "Navy",
  "Red"
];

export const MATERIALS = [
  "Leather",
  "Suede",
  "Canvas",
  "Mesh",
  "Synthetic",
  "Knit"
];

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  category: string;
  color: string;
  material: string;
  images: string[];
  description: string;
  isNewArrival?: boolean;
}

const placeholderShoes = [
  "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop", // generic shoe
  "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop", // sneaker
  "https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=600&auto=format&fit=crop", // luxury
  "https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=600&auto=format&fit=crop", // another
  "https://images.unsplash.com/photo-1533867617858-e7b97e060509?q=80&w=600&auto=format&fit=crop", // formal
  "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?q=80&w=600&auto=format&fit=crop", // sneaker 2
];

export const PRODUCTS: Product[] = Array.from({ length: 24 }).map((_, i) => {
  const brand = BRANDS[i % BRANDS.length];
  const category = CATEGORIES[i % CATEGORIES.length];
  const color = COLORS[i % COLORS.length];
  const material = MATERIALS[i % MATERIALS.length];
  const price = Math.floor(15000 + ((i * 7351) % 20000)); // 15,000 to 35,000 EGP
  
  return {
    id: `prod-${i + 1}`,
    name: `${brand} Signature ${category === 'Formal' ? 'Oxford' : 'Sneaker'}`,
    brand,
    price,
    category,
    color,
    material,
    images: [
      placeholderShoes[i % placeholderShoes.length],
      placeholderShoes[(i + 1) % placeholderShoes.length],
      placeholderShoes[(i + 2) % placeholderShoes.length],
      placeholderShoes[(i + 3) % placeholderShoes.length],
    ],
    description: "Crafted with the finest materials, this piece represents the pinnacle of luxury footwear. Featuring a comfortable fit and a striking silhouette, it is designed to elevate any ensemble.",
    isNewArrival: i < 6,
  };
});

export function getProducts() {
  return PRODUCTS;
}

export function getProductById(id: string) {
  return PRODUCTS.find(p => p.id === id);
}

export function getProductsByBrand(brand: string) {
  return PRODUCTS.filter(p => p.brand.toLowerCase() === brand.toLowerCase());
}
