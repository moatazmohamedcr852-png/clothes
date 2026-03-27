import { useState, useMemo, useEffect } from "react";
import { ProductCard } from "./ProductCard";
import { useProducts } from "@/hooks/useProducts";
import { useSearchParams } from "react-router-dom";

export function ProductGrid() {
  const { data: products, isLoading, error } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState(
    searchParams.get("category") || "All"
  );
  const [activeGender, setActiveGender] = useState(
    searchParams.get("gender") || "All"
  );
  const [activeSearch, setActiveSearch] = useState(
    searchParams.get("search") || ""
  );
  const [activeSort, setActiveSort] = useState(
    searchParams.get("sort") || "latest"
  );
  const [currentPage, setCurrentPage] = useState(
    parseInt(searchParams.get("page") || "1", 10)
  );
  const ITEMS_PER_PAGE = 8;

  useEffect(() => {
    const defaultCat = searchParams.get("category") || "All";
    const defaultGen = searchParams.get("gender") || "All";
    const defaultSort = searchParams.get("sort") || "latest";
    const defaultSearch = searchParams.get("search") || "";
    const defaultPage = parseInt(searchParams.get("page") || "1", 10);
    
    if (activeCategory !== defaultCat) {
      setActiveCategory(defaultCat.charAt(0).toUpperCase() + defaultCat.slice(1));
    }
    if (activeGender !== defaultGen) setActiveGender(defaultGen);
    if (activeSort !== defaultSort) setActiveSort(defaultSort);
    if (activeSearch !== defaultSearch) setActiveSearch(defaultSearch);
    if (currentPage !== defaultPage) setCurrentPage(defaultPage);
  }, [searchParams]);

  const updateParams = (updates: Record<string, string>) => {
    const newParams: Record<string, string> = { ...Object.fromEntries(searchParams.entries()), ...updates };
    // Remove default or 'All' values to keep URL clean
    if (newParams.gender === "all" || newParams.gender === "All") delete newParams.gender;
    if (newParams.category === "all" || newParams.category === "All") delete newParams.category;
    if (newParams.sort === "latest") delete newParams.sort;
    if (!newParams.search) delete newParams.search;
    if (newParams.page === "1") delete newParams.page;
    setSearchParams(newParams);
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const sort = e.target.value;
    setActiveSort(sort);
    updateParams({ sort, page: "1" });
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    updateParams({ page: page.toString() });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const filtered = useMemo(() => {
    if (!products) return [];
    const result = products.filter((p) => {
        const matchCategory =
            activeCategory === "All" || p.category.toLowerCase() === activeCategory.toLowerCase();
        const pGender = p.gender ? p.gender.toLowerCase() : "unisex";
        const matchGender =
            activeGender === "All" || pGender === activeGender.toLowerCase();
            
        const matchSearch = !activeSearch || 
            (p.name.toLowerCase().includes(activeSearch.toLowerCase()) || 
             (p.description && p.description.toLowerCase().includes(activeSearch.toLowerCase())));

        return matchCategory && matchGender && matchSearch;
    });

    if (activeSort === "price-asc") {
        result.sort((a, b) => a.price - b.price);
    } else if (activeSort === "price-desc") {
        result.sort((a, b) => b.price - a.price);
    }
    
    return result;
  }, [products, activeCategory, activeGender, activeSort, activeSearch]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginatedProducts = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  if (isLoading) {
    return (
      <section className="container py-16 md:py-24">
        <h2 className="font-display text-2xl md:text-3xl text-center text-foreground mb-10">
          The Collection
        </h2>
        <div className="flex justify-center">
          <div className="animate-pulse font-body text-sm text-muted-foreground">
            Loading products…
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="container py-16 md:py-24">
        <h2 className="font-display text-2xl md:text-3xl text-center text-foreground mb-10">
          The Collection
        </h2>
        <p className="text-center font-body text-sm text-destructive">
          Failed to load products. Please try again later.
        </p>
      </section>
    );
  }

  return (
    <section className="container py-16 md:py-24">
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
          <div className="flex flex-col">
            <h2 className="font-display text-2xl md:text-3xl text-foreground">
              {activeSearch ? `Search Results for "${activeSearch}"` : "The Collection"}
            </h2>
            {activeSearch && (
                <button 
                    onClick={() => {
                        setActiveSearch("");
                        updateParams({ search: "", page: "1" });
                    }} 
                    className="text-xs text-muted-foreground hover:text-foreground text-left mt-1 underline underline-offset-2"
                >
                    Clear Search
                </button>
            )}
          </div>
          {filtered.length > 0 && (
              <div className="flex items-center gap-3">
                  <label htmlFor="sort" className="font-body text-xs text-muted-foreground uppercase tracking-widest">Sort By</label>
                  <select 
                      id="sort"
                      value={activeSort}
                      onChange={handleSortChange}
                      className="bg-transparent border border-border text-foreground font-body text-sm py-1.5 px-3 focus:outline-none focus:border-foreground transition-colors"
                  >
                      <option value="latest">Latest</option>
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                  </select>
              </div>
          )}
      </div>

      {/* Grid */}
      {paginatedProducts.length === 0 ? (
        <p className="text-center font-body text-sm text-muted-foreground py-12">
          No products found matching your filters.
        </p>
      ) : (
        <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-14">
            {paginatedProducts.map((product, i) => (
                <ProductCard key={product._id || product.id} product={product} index={i} />
            ))}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 mt-16">
                    <button 
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="font-body text-xs tracking-widest uppercase px-4 py-2 border border-border text-foreground disabled:opacity-30 transition-opacity hover:border-foreground cursor-pointer"
                    >
                        Prev
                    </button>
                    <div className="flex gap-1 mx-2">
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                            <button
                                key={page}
                                onClick={() => handlePageChange(page)}
                                className={`w-8 h-8 flex items-center justify-center font-body text-sm transition-colors cursor-pointer ${currentPage === page ? 'bg-foreground text-background' : 'text-foreground hover:bg-secondary'}`}
                            >
                                {page}
                            </button>
                        ))}
                    </div>
                    <button 
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="font-body text-xs tracking-widest uppercase px-4 py-2 border border-border text-foreground disabled:opacity-30 transition-opacity hover:border-foreground cursor-pointer"
                    >
                        Next
                    </button>
                </div>
            )}
        </>
      )}
    </section>
  );
}
