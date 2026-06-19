import type { Product, ProductSpecs } from "@/types/product";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface ComparisonTableProps {
  products: Product[];
  onRemove: (product: Product) => void;
}

const specKeys: (keyof ProductSpecs)[] = [
  "Brand",
  "Price",
  "Screen Size",
  "Memory",
  "Storage",
  "Camera",
  "Battery",
  "Operating System",
];

const translateSpecKey = (key: string) => {
  const map: Record<string, string> = {
    "Brand": "Бренд",
    "Price": "Цена",
    "Screen Size": "Экран",
    "Memory": "ОЗУ",
    "Storage": "Память",
    "Camera": "Камера",
    "Battery": "Аккумулятор",
    "Operating System": "ОС",
  };
  return map[key] || key;
};

export function ComparisonTable({ products, onRemove }: ComparisonTableProps) {
  const [showDiffOnly, setShowDiffOnly] = useState(false);

  // Determine which rows have different values
  const differingRows = useMemo(() => {
    const diffs = new Set<keyof ProductSpecs>();
    if (products.length <= 1) return diffs;

    specKeys.forEach((key) => {
      const firstValue = products[0].specs[key];
      const hasDifference = products.some(p => p.specs[key] !== firstValue);
      if (hasDifference) {
        diffs.add(key);
      }
    });
    return diffs;
  }, [products]);

  if (products.length === 0) return null;

  const rowsToRender = showDiffOnly 
    ? specKeys.filter(key => differingRows.has(key)) 
    : specKeys;

  return (
    <div className="w-full">
      {products.length > 1 && (
        <div className="flex items-center justify-end mb-6 px-4 sm:px-0">
          <label className="flex items-center cursor-pointer gap-3 group">
            <span className="text-sm font-semibold text-slate-600 group-hover:text-slate-900 transition-colors">
              Показывать только отличия
            </span>
            <div className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 ${showDiffOnly ? 'bg-indigo-500 shadow-inner shadow-indigo-700/50' : 'bg-slate-300 shadow-inner'}`}>
              <span className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform duration-300 ${showDiffOnly ? 'translate-x-5' : 'translate-x-0.5'}`} />
            </div>
            <input 
              type="checkbox" 
              className="sr-only" 
              checked={showDiffOnly}
              onChange={() => setShowDiffOnly(!showDiffOnly)}
            />
          </label>
        </div>
      )}

      <div className="w-full overflow-x-auto pb-6 custom-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
        <table className="w-full text-sm text-left whitespace-nowrap min-w-[700px] border-separate border-spacing-0">
          <thead>
            <tr>
              <th className="sticky left-0 z-30 w-56 p-6 bg-white/90 backdrop-blur-xl border-b border-border font-semibold text-slate-500 rounded-tl-2xl">
                Характеристики
              </th>
              {products.map((product, index) => (
                <th key={product.id} className={`p-6 bg-white/90 backdrop-blur-xl border-b border-border min-w-[220px] w-[280px] ${index === products.length - 1 ? 'rounded-tr-2xl' : ''}`}>
                  <div className="relative group flex flex-col items-center text-center p-4 bg-slate-50/50 rounded-2xl border border-slate-100 hover:shadow-xl hover:border-indigo-100 hover:bg-white transition-all duration-300">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute -top-3 -right-3 h-8 w-8 rounded-full bg-white shadow-md text-slate-400 opacity-0 group-hover:opacity-100 transition-all hover:bg-rose-500 hover:text-white z-10"
                      onClick={() => onRemove(product)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                    <div className="w-28 h-28 mb-4 p-2 bg-white rounded-xl shadow-sm flex items-center justify-center">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover mix-blend-multiply transition-transform duration-300 group-hover:scale-110" />
                    </div>
                    <h3 className="font-extrabold text-lg text-slate-900 mb-1 leading-tight">{product.name}</h3>
                    <span className="text-indigo-600 font-bold text-lg bg-indigo-50 px-3 py-1 rounded-lg">{product.price}</span>
                  </div>
                </th>
              ))}
              {/* Fill empty columns if less than 3 */}
              {Array.from({ length: 3 - products.length }).map((_, i) => (
                <th key={`empty-head-${i}`} className="p-6 bg-white/40 backdrop-blur-xl border-b border-dashed border-slate-200 min-w-[220px] w-[280px]">
                  <div className="flex flex-col items-center justify-center h-full text-slate-400 p-4 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/30">
                    <div className="w-16 h-16 rounded-full mb-4 flex items-center justify-center bg-white shadow-sm">
                      <span className="text-3xl text-slate-300 font-light">+</span>
                    </div>
                    <span className="font-medium text-sm">Добавить товар</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white relative">
            <AnimatePresence initial={false}>
              {rowsToRender.map((key, index) => {
                const isDifferent = differingRows.has(key);
                const isLast = index === rowsToRender.length - 1;
                
                return (
                  <motion.tr 
                    key={key} 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className={`transition-colors duration-300 group ${isDifferent ? 'bg-indigo-50/40 hover:bg-indigo-50/80' : 'hover:bg-slate-50'}`}
                  >
                    <th className={`sticky left-0 z-20 p-5 font-semibold text-slate-700 border-b border-border transition-colors ${isDifferent ? 'bg-indigo-50/90 backdrop-blur-xl group-hover:bg-indigo-100/90' : 'bg-white/90 backdrop-blur-xl group-hover:bg-slate-50/90'} ${isLast ? 'rounded-bl-2xl border-b-0' : ''}`}>
                      <div className="flex items-center">
                        {translateSpecKey(key as string)}
                        {isDifferent && (
                          <span className="ml-2 w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.6)]" title="Есть отличия"></span>
                        )}
                      </div>
                    </th>
                    {products.map((product) => (
                      <td key={`${product.id}-${key}`} className={`p-5 border-b border-border text-slate-600 font-medium ${isLast ? 'border-b-0' : ''}`}>
                        {product.specs[key]}
                      </td>
                    ))}
                    {/* Fill empty columns if less than 3 */}
                    {Array.from({ length: 3 - products.length }).map((_, i) => (
                      <td key={`empty-cell-${i}-${key}`} className={`p-5 border-b border-dashed border-slate-200 text-slate-300 ${isLast ? 'border-b-0' : ''}`}>
                        -
                      </td>
                    ))}
                  </motion.tr>
                );
              })}
            </AnimatePresence>
            {rowsToRender.length === 0 && (
              <tr>
                <td colSpan={4} className="p-8 text-center text-slate-500 rounded-b-2xl">
                  Нет отличий между выбранными товарами
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
