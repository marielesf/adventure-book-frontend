import { Search, Filter } from "lucide-react";

interface SearchAndFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  filterOptions: string[];
  activeFilters: string[];
  onToggleFilter: (filter: string) => void;
}

export const SearchAndFilters = ({
  searchQuery,
  onSearchChange,
  filterOptions,
  activeFilters,
  onToggleFilter,
}: SearchAndFiltersProps) =>{
  return (
    <div className="mb-6">
      <section className="relative max-w-xl mx-auto rounded-lg border border-orange-100">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search adventures..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-12 pr-4 py-3 bg-[#f3ebe1] rounded-lg placeholder-stone-400 focus:outline-none"
        />
      </section>

      <section className="flex mt-4 text-center mb-12 ">
        <div className="flex flex-wrap justify-center gap-2">
          <div className="flex flex-wrap items-center justify-center gap-3 mb-3">
            <Filter className="w-4 h-4 text-stone-600" />
            <span className="text-sm text-stone-600">Filters:</span>
            {filterOptions.map((filter) => (
              <button
                key={filter}
                onClick={() => onToggleFilter(filter)}
                className={`px-4 py-2 rounded-full text-sm transition-colors font-bold border border-orange-100 ${activeFilters.includes(filter) ? "bg-stone-700 text-white" : "bg-[#f3ebe1] text-stone-700 hover:bg-stone-50"}`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
