import React, { useState, useEffect, useCallback, useMemo } from "react";
import { Search, X } from "lucide-react";
import { toast } from "react-toastify";
import ProductCard from "./ProductCard";
import { getAllProducts } from "../Services/product-service";
import "./Products.css";

export default function Products() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [allProducts, setAllProducts] = useState([]);

  const fetchProducts = useCallback(() => {
    setLoading(true);
    getAllProducts("")
      .then((data) => {
        setAllProducts(Array.isArray(data?.content) ? data.content : []);
      })
      .catch((error) => {
        console.log(error);
        toast.error(error.response?.data?.message || "Failed to load catalog");
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const categories = useMemo(() => {
    const unique = new Set();
    allProducts.forEach((p) => {
      if (p.categoryName) unique.add(p.categoryName);
    });
    return ["All", ...Array.from(unique)];
  }, [allProducts]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allProducts.filter((item) => {
      const catMatch =
        activeCategory === "All" || item.categoryName === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        (item.name && item.name.toLowerCase().includes(q)) ||
        (item.categoryName && item.categoryName.toLowerCase().includes(q)) ||
        (item.description && item.description.toLowerCase().includes(q))
      );
    });
  }, [allProducts, activeCategory, query]);

  return (
    <div className="catalog-page">
      <div className="catalog-header">
        <div className="wrap">
          <div className="catalog-header__top">
            <div>
              <h1>Cement catalog</h1>
              <p>
                Factory-sealed 50 kg bags across authorized mills. Live wholesale rates updated from regional terminals.
              </p>
            </div>
            <span className="mono catalog-count">
              {filteredProducts.length} SKU{filteredProducts.length === 1 ? "" : "s"}
            </span>
          </div>

          <div className="catalog-toolbar">
            <div className="catalog-search">
              <Search size={16} strokeWidth={1.6} className="catalog-search__icon" />
              <input
                type="search"
                placeholder="Search brand, grade, or application"
                aria-label="Search cement catalog"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {query && (
                <button
                  type="button"
                  className="catalog-search__clear"
                  aria-label="Clear search"
                  onClick={() => setQuery("")}
                >
                  <X size={14} strokeWidth={1.6} />
                </button>
              )}
            </div>

            <div className="catalog-filters" role="tablist" aria-label="Filter by cement grade">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  className={`filter-chip ${activeCategory === cat ? "is-active" : ""}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="wrap catalog-body">
        {loading ? (
          <div className="catalog-empty">
            <p className="mono">Loading terminal stock...</p>
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="catalog-grid">
            {filteredProducts.map((item) => (
              <ProductCard data={item} key={item.id} />
            ))}
          </div>
        ) : (
          <div className="catalog-empty">
            <h3>No products match that filter</h3>
            <p>Clear your search query or switch back to all grades.</p>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setQuery("");
                setActiveCategory("All");
              }}
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
