
import { Search } from "lucide-react";

function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <div className="relative w-full max-w-md">

      <Search
        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-500"
        size={20}
      />

      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white placeholder:text-gray-400 dark:placeholder:text-slate-500 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
      />

    </div>
  );
}

export default SearchBar;
