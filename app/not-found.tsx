import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 text-center">
      <h1 className="font-serif text-6xl mb-4 text-[#E8E4D8]">404</h1>
      <h2 className="font-serif text-2xl mb-8 text-[#A8A490]">Page Not Found</h2>
      <p className="text-[#A8A490] max-w-md mb-12">
        The luxury piece you are looking for might have been moved or is currently unavailable in our curated collection.
      </p>
      <Link 
        href="/" 
        className="px-10 py-4 bg-[#E8E4D8] text-[#1A1F0E] uppercase tracking-widest text-xs font-semibold hover:bg-white transition-colors"
      >
        Return to Home
      </Link>
    </div>
  );
}
