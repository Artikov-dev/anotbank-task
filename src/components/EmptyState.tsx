
export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center bg-white/50 backdrop-blur-md rounded-3xl border border-dashed border-indigo-200 shadow-sm min-h-[300px] transition-all duration-300 hover:bg-white hover:shadow-md hover:border-indigo-300">
      <h3 className="text-2xl font-extrabold text-slate-800 mb-3 tracking-tight">Товары не выбраны</h3>
      <p className="text-slate-500 max-w-md text-lg leading-relaxed">
        Выберите до 3 товаров из каталога выше, чтобы начать детальное сравнение их характеристик.
      </p>
    </div>
  );
}
