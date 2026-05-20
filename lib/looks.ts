export interface Look {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  productIds: string[];
}

export const LOOKS: Look[] = [
  {
    id: "look-1",
    image: "https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?q=80&w=800&auto=format&fit=crop",
    title: "Urban Elegance",
    subtitle: "Street-ready sophistication",
    productIds: ["prod-1", "prod-3", "prod-5"]
  },
  {
    id: "look-2",
    image: "https://images.unsplash.com/photo-1549062572-544a64fb0c56?q=80&w=800&auto=format&fit=crop",
    title: "Weekend Casual",
    subtitle: "Relaxed yet refined",
    productIds: ["prod-2", "prod-7", "prod-9"]
  },
  {
    id: "look-3",
    image: "https://images.unsplash.com/photo-1534030612185-ee0011559e8b?q=80&w=800&auto=format&fit=crop",
    title: "The Evening Standard",
    subtitle: "Formal perfection",
    productIds: ["prod-4", "prod-8"]
  }
];

export function getLooks() {
  return LOOKS;
}
