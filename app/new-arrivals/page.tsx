import { getProducts } from '@/lib/data';
import ProductCard from '@/components/ProductCard';

export default function NewArrivalsPage() {
  const newArrivals = getProducts().filter(p => p.isNewArrival);

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-24 w-full">
      <div className="text-center mb-16">
        <h1 className="font-serif text-4xl mb-4 text-[#E8E4D8]">New Arrivals</h1>
        <p className="text-[#A8A490] max-w-2xl mx-auto">
          Be the first to access the latest collections from our premier luxury partners.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
        {newArrivals.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
