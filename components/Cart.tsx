import React from 'react';
import { CartItem } from '@/types/product';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ShoppingCart, Plus, Minus, Trash2, CreditCard } from 'lucide-react';

interface CartProps {
  cart: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onStartCheckout: () => void;
}

export function Cart({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onStartCheckout,
}: CartProps) {
  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const totalRewardPoints = cart.reduce(
    (sum, item) =>
      sum +
      Math.floor(
        item.product.price * item.quantity * item.product.rewardpercentage
      ),
    0
  );

  if (cart.length === 0) {
    return (
      <Card className="w-full h-fit">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
            <ShoppingCart className="h-4 sm:h-5 w-4 sm:w-5" />
            Cart
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-6 sm:py-8 text-muted-foreground">
            <ShoppingCart className="h-10 sm:h-12 w-10 sm:w-12 mx-auto mb-3 sm:mb-4 opacity-50" />
            <p className="text-sm sm:text-base">Your cart is empty</p>
            <p className="text-xs sm:text-sm">
              Start adding products from the chat!
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full h-fit">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
          <ShoppingCart className="h-4 sm:h-5 w-4 sm:w-5" />
          Cart ({cart.length} {cart.length === 1 ? 'item' : 'items'})
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-3 sm:space-y-4">
        {cart.map((item) => (
          <div key={item.product.id} className="space-y-2">
            <div className="flex items-start gap-2 sm:gap-3">
              <div className="w-12 sm:w-16 h-12 sm:h-16 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                {item.product.image ? (
                  <img
                    src={item.product.image}
                    alt={item.product.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = `https://via.placeholder.com/64x64/f3f4f6/9ca3af?text=${encodeURIComponent(
                        item.product.title.slice(0, 2)
                      )}`;
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    <ShoppingCart className="h-4 sm:h-6 w-4 sm:w-6" />
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-xs sm:text-sm leading-tight line-clamp-2">
                  {item.product.title}
                </h4>
                <p className="text-xs text-muted-foreground truncate">
                  {item.product.brand}
                </p>
                <div className="flex items-center gap-1 sm:gap-2 mt-1">
                  <span className="font-semibold text-xs sm:text-sm">
                    ${item.product.price.toFixed(2)}
                  </span>
                  <Badge variant="outline" className="text-xs px-1 py-0">
                    {item.product.rewardpercentage}x
                  </Badge>
                </div>
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => onRemoveItem(item.product.id)}
                className="h-6 sm:h-8 w-6 sm:w-8 p-0 text-red-500 hover:text-red-700 flex-shrink-0"
              >
                <Trash2 className="h-3 sm:h-4 w-3 sm:w-4" />
              </Button>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 sm:gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    onUpdateQuantity(
                      item.product.id,
                      Math.max(0, item.quantity - 1)
                    )
                  }
                  className="h-6 sm:h-8 w-6 sm:w-8 p-0"
                  disabled={item.quantity <= 1}
                >
                  <Minus className="h-2.5 sm:h-3 w-2.5 sm:w-3" />
                </Button>
                <span className="font-medium w-6 sm:w-8 text-center text-xs sm:text-sm">
                  {item.quantity}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    onUpdateQuantity(item.product.id, item.quantity + 1)
                  }
                  className="h-6 sm:h-8 w-6 sm:w-8 p-0"
                >
                  <Plus className="h-2.5 sm:h-3 w-2.5 sm:w-3" />
                </Button>
              </div>

              <span className="font-semibold text-xs sm:text-sm">
                ${(item.product.price * item.quantity).toFixed(2)}
              </span>
            </div>

            <Separator />
          </div>
        ))}

        <div className="space-y-1 sm:space-y-2 pt-2">
          <div className="flex justify-between text-xs sm:text-sm">
            <span>Subtotal:</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-xs sm:text-sm text-green-600">
            <span>Points earned:</span>
            <span>{totalRewardPoints} pts</span>
          </div>
          <Separator />
          <div className="flex justify-between font-semibold text-sm sm:text-lg">
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-3 sm:p-4">
        <Button
          onClick={onStartCheckout}
          className="w-full text-sm sm:text-base"
          size="lg"
        >
          <CreditCard className="h-3 sm:h-4 w-3 sm:w-4 mr-1.5 sm:mr-2" />
          Checkout
        </Button>
      </CardFooter>
    </Card>
  );
}
