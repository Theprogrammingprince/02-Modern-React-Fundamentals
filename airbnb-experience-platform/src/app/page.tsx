import SearchFilters from "@/components/search/SearchFilters";
import SearchResults from "@/components/search/SearchResults";
import SavedSearches from "@/components/search/SavedSearches";

export default function Home() {
  return (
    <main className="bg-gradient-to-br from-white via-gray-50 to-white min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-rose-50 to-orange-50 border-b border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            Discover Extraordinary Experiences
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl">
            Explore unique stays, activities, and adventures around the world
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:col-span-1">
            <div className="sticky top-20">
              <SearchFilters />
            </div>
          </aside>

          {/* Main Content Area */}
          <section className="lg:col-span-3">
            <SearchResults />
          </section>
        </div>

        {/* Saved Searches Section */}
        <section className="mt-16 pt-12 border-t border-gray-200">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Your Saved Searches</h2>
          <SavedSearches />
        </section>
      </div>
    </main>
  );
}
