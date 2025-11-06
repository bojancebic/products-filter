"use client";

import { useState, useMemo, useCallback } from "react";
import { useProductsQuery } from "../hooks/useProductsQuery";
import { FilterSidebar } from "../components/FilterSidebar";
import { ProductGrid } from "../components/ProductGrid";
import { GroupCategory } from "@/types/Product";

export default function Home() {
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [isDrawerOpen, setIsDrawerOpen] = useState(false); // mobile drawer
  const { data, isLoading, error } = useProductsQuery();

  const updateFilter = useCallback((key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const filteredProducts = useMemo(() => {
    const results = data?.results ?? [];
    return results.filter((p) => {
      const passesFilters = Object.entries(filters).every(([key, value]) => {
        if (!value || value === "all" || key === "keyword") return true;
        return p[key as GroupCategory] === value;
      });

      const keyword = filters.keyword?.toLowerCase() || "";
      const passesKeyword =
        !keyword ||
        p.title.toLowerCase().includes(keyword) ||
        p.description.toLowerCase().includes(keyword);

      return passesFilters && passesKeyword;
    });
  }, [data?.results, filters]);

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar drawer */}
      <FilterSidebar
        filters={filters}
        updateFilter={updateFilter}
        filterGroups={data?.filters || []}
        labels={data?.labels}
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />

      {/* Main content */}
      <main className="flex-1 min-w-full sm:min-w-auto">
        <header className="p-6 border-b bg-white shadow-sm flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">{data?.labels?.headline}</h1>
          <button
            className="sm:hidden px-4 py-2 border rounded bg-gray-100 hover:bg-gray-200"
            onClick={() => setIsDrawerOpen(true)}
          >
            Filters
          </button>
        </header>

        {isLoading && <p className="p-6 text-gray-500">Loading products...</p>}
        {error && <p className="p-6 text-red-500">{error.message}</p>}
        
        {filteredProducts.length === 0 ? (
          <p className="p-6 text-gray-500">{data?.labels?.noResultsFound}</p>
        ) : <ProductGrid products={filteredProducts} />}
      </main>
    </div>
  );
}
