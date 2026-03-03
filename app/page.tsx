import Hero from '@/components/ui/Hero';
import ListingGrid from '@/components/features/ListingGrid';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Navbar Mock */}
      <header className="w-full h-20 border-b border-gray-100 flex items-center justify-between px-4 sm:px-6 lg:px-8 bg-white fixed top-0 z-50">
        <div className="text-primary font-bold text-2xl tracking-tighter flex items-center gap-1 cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
            <path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z" />
            <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21a.75.75 0 01-.75.75H5.625a1.875 1.875 0 01-1.875-1.875v-6.198a2.29 2.29 0 00.091-.086L12 5.43z" />
          </svg>
          <span className="hidden md:block">airbnb</span>
        </div>

        {/* Auth / Profile Mock */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:block text-sm font-medium hover:bg-gray-50 px-4 py-2 rounded-full cursor-pointer transition">
            Airbnb your home
          </div>
          <div className="flex items-center gap-3 border border-gray-200 rounded-full p-2 hover:shadow-md transition cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 ml-1">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
            <div className="bg-gray-500 text-white rounded-full p-1.5">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content with sticky header offset */}
      <div className="pt-20">
        <Hero />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <ListingGrid />
        </div>
      </div>

    </main>
  );
}
