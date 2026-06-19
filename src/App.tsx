import { useState, useEffect, useCallback, useMemo } from "react";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import type { Product } from "@/types/product";
import productData from "@/data/products.json";
import { ProductCard } from "@/components/ProductCard";
import { ComparisonTable } from "@/components/ComparisonTable";
import { EmptyState } from "@/components/EmptyState";
import { SkeletonCard } from "@/components/SkeletonCard";
import { Layers, Share2, Search, Filter, ArrowDownUp } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const MAX_COMPARE = 3;
const STORAGE_KEY = "compare-widget-products";

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [sortOrder, setSortOrder] = useState<"default" | "asc" | "desc">("default");

  const [selectedProducts, setSelectedProducts] = useState<Product[]>(() => {
    // 1. Try URL first
    const params = new URLSearchParams(window.location.search);
    const compareParam = params.get('compare');
    if (compareParam) {
      const ids = compareParam.split(',');
      const fromUrl = ids.map(id => productData.find(p => p.id === id)).filter(Boolean) as Product[];
      if (fromUrl.length > 0) return fromUrl;
    }
    // 2. Try LocalStorage
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error("Failed to parse local storage", e);
    }
    return [];
  });

  // Simulate API fetch
  useEffect(() => {
    const timer = setTimeout(() => {
      setProducts(productData);
      setIsLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  // Sync state to LocalStorage and URL
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedProducts));
    
    const url = new URL(window.location.href);
    if (selectedProducts.length > 0) {
      url.searchParams.set('compare', selectedProducts.map(p => p.id).join(','));
    } else {
      url.searchParams.delete('compare');
    }
    window.history.replaceState({}, '', url);
  }, [selectedProducts]);

  const handleSelect = useCallback((product: Product) => {
    setSelectedProducts((prev) => {
      if (prev.length >= MAX_COMPARE) {
        toast.error(`Вы можете сравнивать не более ${MAX_COMPARE} товаров.`);
        return prev;
      }
      if (prev.find((p) => p.id === product.id)) {
        toast.error("Товар уже добавлен к сравнению.");
        return prev;
      }
      toast.success(`${product.name} добавлен к сравнению`);
      return [...prev, product];
    });
  }, []);

  const handleRemove = useCallback((product: Product) => {
    setSelectedProducts((prev) => prev.filter((p) => p.id !== product.id));
    toast.info(`${product.name} удален из сравнения`, {
      action: {
        label: 'Отмена',
        onClick: () => setSelectedProducts((prev) => {
          if (prev.length >= MAX_COMPARE) return prev;
          if (prev.find(p => p.id === product.id)) return prev;
          return [...prev, product];
        })
      }
    });
  }, []);

  const handleShare = useCallback(() => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Ссылка скопирована в буфер обмена!");
  }, []);

  const uniqueBrands = useMemo(() => ["All", ...Array.from(new Set(productData.map(p => p.brand)))], []);
  
  const filteredProducts = useMemo(() => {
    const result = products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesBrand = selectedBrand === "All" || p.brand === selectedBrand;
      return matchesSearch && matchesBrand;
    });

    if (sortOrder === "asc") {
      result.sort((a, b) => {
        const priceA = parseInt(a.price.replace(/\D/g, ''));
        const priceB = parseInt(b.price.replace(/\D/g, ''));
        return priceA - priceB;
      });
    } else if (sortOrder === "desc") {
      result.sort((a, b) => {
        const priceA = parseInt(a.price.replace(/\D/g, ''));
        const priceB = parseInt(b.price.replace(/\D/g, ''));
        return priceB - priceA;
      });
    }

    return result;
  }, [products, searchQuery, selectedBrand, sortOrder]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20 font-sans">
      <Toaster position="top-center" richColors />
      
      {/* Header */}
      <header className="bg-white/80 border-b border-border sticky top-0 z-30 shadow-sm backdrop-blur-xl">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="font-bold text-2xl tracking-tight">Сравнение<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">Pro</span></h1>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={handleShare}
              className="hidden sm:flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors"
            >
              <Share2 className="w-4 h-4" />
              Поделиться
            </button>
            <div className="text-sm font-semibold text-indigo-700 bg-indigo-50 px-4 py-2 rounded-full shadow-inner">
              Выбрано: {selectedProducts.length} / {MAX_COMPARE}
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {/* Product Catalog */}
        <div className="mb-16">
          <div className="mb-10 text-center sm:text-left flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
            <div>
              <h2 className="text-4xl font-extrabold tracking-tight text-slate-900">
                Каталог товаров
              </h2>
              <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto sm:mx-0">
                Выберите до 3 товаров, чтобы сравнить их характеристики и найти идеальный вариант для ваших задач.
              </p>
            </div>
            
            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Поиск товаров..." 
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-shadow text-sm"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="relative w-full sm:w-48">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <select 
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-shadow text-sm appearance-none"
                  value={selectedBrand}
                  onChange={e => setSelectedBrand(e.target.value)}
                >
                  {uniqueBrands.map(b => (
                    <option key={b} value={b}>{b === "All" ? "Все бренды" : b}</option>
                  ))}
                </select>
              </div>
              <div className="relative w-full sm:w-48">
                <ArrowDownUp className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <select 
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-shadow text-sm appearance-none"
                  value={sortOrder}
                  onChange={e => setSortOrder(e.target.value as "default" | "asc" | "desc")}
                >
                  <option value="default">По умолчанию</option>
                  <option value="asc">Сначала дешевле</option>
                  <option value="desc">Сначала дороже</option>
                </select>
              </div>
            </div>
          </div>
          
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 min-h-[400px]">
            <AnimatePresence mode="popLayout">
              {isLoading ? (
                Array.from({ length: 8 }).map((_, i) => (
                  <motion.div 
                    key={`skeleton-${i}`} 
                    initial={{ opacity: 0, scale: 0.95 }} 
                    animate={{ opacity: 1, scale: 1 }} 
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    className="h-full flex flex-col"
                  >
                    <SkeletonCard />
                  </motion.div>
                ))
              ) : filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <motion.div 
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="h-full flex flex-col"
                  >
                    <ProductCard
                      product={product}
                      isSelected={selectedProducts.some((p) => p.id === product.id)}
                      onSelect={handleSelect}
                      onRemove={handleRemove}
                      disabled={selectedProducts.length >= MAX_COMPARE && !selectedProducts.some((p) => p.id === product.id)}
                    />
                  </motion.div>
                ))
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="col-span-full py-20 text-center text-slate-500"
                >
                  Товары не найдены. Попробуйте изменить параметры поиска.
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Comparison Section */}
        <div className="bg-white/60 backdrop-blur-2xl rounded-[2.5rem] p-6 sm:p-10 shadow-2xl shadow-indigo-100/50 border border-white/50">
          <div className="mb-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 flex items-center gap-3">
                Детальное сравнение
                <span className="flex h-3 w-3 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
                </span>
              </h2>
              <p className="text-slate-500 mt-2 text-lg">
                Наглядное сравнение характеристик выбранных товаров
              </p>
            </div>
            {selectedProducts.length > 0 && (
              <div className="flex items-center gap-3">
                <button 
                  onClick={handleShare}
                  className="sm:hidden text-sm px-4 py-2 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 rounded-full font-semibold transition-all shadow-sm"
                >
                  Поделиться
                </button>
                <button 
                  onClick={() => setSelectedProducts([])}
                  className="text-sm px-4 py-2 bg-rose-50 text-rose-600 hover:bg-rose-100 hover:text-rose-700 rounded-full font-semibold transition-all shadow-sm"
                >
                  Очистить всё
                </button>
              </div>
            )}
          </div>
          
          {selectedProducts.length > 0 ? (
            <ComparisonTable products={selectedProducts} onRemove={handleRemove} />
          ) : (
             <EmptyState />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
