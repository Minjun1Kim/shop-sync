import React from 'react';
import { Product } from '@/types/product';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Star } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <Card className="w-full max-w-sm mx-auto">
      <CardContent className="p-3 sm:p-4">
        <div className="aspect-square w-full mb-3 sm:mb-4 bg-gray-100 rounded-lg overflow-hidden">
          {product.image ? (
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                // Fallback to placeholder if image fails to load
                const target = e.target as HTMLImageElement;
                target.src = `https://via.placeholder.com/300x300/f3f4f6/9ca3af?text=${encodeURIComponent(
                  product.title
                )}`;
              }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              <div className="text-center">
                <ShoppingCart className="h-8 sm:h-12 w-8 sm:w-12 mx-auto mb-2" />
                <span className="text-xs sm:text-sm">{product.title}</span>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-2">
          <div className="flex flex-col gap-1 sm:gap-2">
            <h3 className="font-semibold text-sm sm:text-base leading-tight line-clamp-2">
              {product.title}
            </h3>
          </div>
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs sm:text-sm text-muted-foreground font-medium truncate">
              {product.brand}
            </p>
            <Badge
              variant="secondary"
              className="text-xs px-1.5 py-0.5 flex-shrink-0"
            >
              {product.rewardpercentage}x points
            </Badge>
          </div>

          <div className="flex items-center justify-between pt-1 sm:pt-2">
            <span className="text-lg sm:text-xl font-bold text-primary">
              ${product.price.toFixed(2)}
            </span>
            <div className="flex items-center gap-1 text-yellow-500">
              <Star className="h-3 sm:h-4 w-3 sm:w-4 fill-current" />
              <span className="text-xs sm:text-sm text-gray-600">4.5</span>
            </div>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-3 sm:p-4 pt-0">
        <Button
          onClick={() => onAddToCart(product)}
          className="w-full text-xs sm:text-sm"
          size="sm"
        >
          <ShoppingCart className="mr-1.5 sm:mr-2 h-3 sm:h-4 w-3 sm:w-4" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
