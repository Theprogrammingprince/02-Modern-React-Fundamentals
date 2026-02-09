"use client";
import { createContext, useContext, useState, useCallback, useMemo, ReactNode } from "react";

export type SearchFilters = {
  location: string;
  guests: number;
  priceRange: [number, number];
  propertyType: string[];
  rating: number;
};

type SearchContextType = {
  filters: SearchFilters;
  updateFilters: (newFilters: Partial<SearchFilters>) => void;
  resetFilters: () => void;
};

const initialFilters: SearchFilters = {
  location: "",
  guests: 1,
  priceRange: [0, 500],
  propertyType: [],
  rating: 0,
};

const SearchContext = createContext<SearchContextType | null>(null);

export function SearchProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<SearchFilters>(initialFilters);

  const updateFilters = useCallback((newFilters: Partial<SearchFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(initialFilters);
  }, []);

  const value = useMemo(
    () => ({ filters, updateFilters, resetFilters }),
    [filters, updateFilters, resetFilters]
  );

  return (
    <SearchContext.Provider value={value}>
      {children}
    </SearchContext.Provider>
  );
}

export function useSearchContext() {
  const context = useContext(SearchContext);
  if (!context) throw new Error("useSearchContext must be used inside SearchProvider");
  return context;
}
