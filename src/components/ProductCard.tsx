import type { Product } from "@/types/product";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { memo } from "react";

interface ProductCardProps {
  product: Product;
  isSelected: boolean;
  onSelect: (product: Product) => void;
  onRemove: (product: Product) => void;
  disabled: boolean;
}

export const ProductCard = memo(function ProductCard({ product, isSelected, onSelect, onRemove, disabled }: ProductCardProps) {
  return (
    <Card className={`group relative overflow-hidden flex flex-col h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${isSelected ? 'ring-2 ring-primary shadow-md' : 'border-border/50'}`}>
      <div className="aspect-square overflow-hidden bg-slate-50 flex items-center justify-center p-4 shrink-0">
        <img
          src={product.image}
          alt={product.name}
          className="object-cover w-full h-full rounded-md mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <CardHeader className="p-4 pb-2 flex-grow">
        <div className="flex justify-between items-start gap-2">
          <div>
            <CardTitle className="text-lg font-bold tracking-tight">{product.name}</CardTitle>
          </div>
          <span className="font-semibold text-lg text-primary">{product.price}</span>
        </div>
        <CardDescription className="line-clamp-2 text-sm text-muted-foreground mt-2">
          {product.shortSpecs}
        </CardDescription>
      </CardHeader>
      
      <CardFooter className="p-4 pt-4 mt-auto">
        {isSelected ? (
          <Button 
            variant="outline" 
            className="w-full border-primary text-primary hover:bg-primary/5 transition-all"
            onClick={() => onRemove(product)}
          >
            <Check className="w-4 h-4 mr-2" />
            Добавлен
          </Button>
        ) : (
          <Button 
            className="w-full bg-slate-900 hover:bg-slate-800 text-white transition-all shadow-sm group-hover:shadow"
            onClick={() => onSelect(product)}
            disabled={disabled}
          >
            <Plus className="w-4 h-4 mr-2" />
            Сравнить
          </Button>
        )}
      </CardFooter>
    </Card>
  );
});
