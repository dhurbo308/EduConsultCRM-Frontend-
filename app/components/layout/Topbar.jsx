"use client";

import { Search, Menu } from "lucide-react";

export default function Topbar({ onMenuClick }) {
  return (
    <div className="sticky top-0 z-10  bg-gray-100 pb-2 pt-4">
      <div className="flex items-center justify-between gap-3 mb-6">
        {/* Mobile menu button */}
        <button
          type="button"
          onClick={onMenuClick}
          className="md:hidden p-2 rounded-md border border-gray-300 bg-white"
          aria-label="Open menu"
        >
          <Menu size={18} className="text-gray-700" />
        </button>

        {/* Search */}
        <div className="relative flex-1 max-w-md ml-10">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm text-black bg-white"
            placeholder="Search students, applications..."
          />
        </div>
        
      </div>
    </div>
  );
}

