import { Search } from "lucide-react";
import { useState } from "react";

export const SearchBar = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="mb-6">
      <div className="relative max-w-xl mx-auto">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-stone-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search adventures..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-3 bg-white border border-stone-300 rounded-lg text-stone-700 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-yellow-600 focus:border-transparent"
        />
      </div>
    </div>
  );
};