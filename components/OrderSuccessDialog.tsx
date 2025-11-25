import React from 'react';
import { Button } from '@/components/ui/button';
import { CheckCircle, ShoppingBag, Sparkles, X } from 'lucide-react';
import { Order } from '@/types/product';
import Link from 'next/link';

interface OrderSuccessDialogProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order | null;
}

export function OrderSuccessDialog({
  isOpen,
  onClose,
  order,
}: OrderSuccessDialogProps) {
  const handleShopAgain = () => {
    // Refresh the page
    window.location.reload();
  };

  const handleClose = () => {
    onClose();
  };

  if (!isOpen || !order) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      {/* Full-screen overlay */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Dialog content */}
      <div className="relative z-10 w-full max-w-md bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl shadow-2xl animate-in zoom-in-95 duration-300">
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 hover:bg-white transition-colors duration-200 group"
        >
          <X className="h-5 w-5 text-gray-600 group-hover:text-gray-800" />
        </button>

        <div className="p-8 text-center space-y-6">
          {/* Success Icon with animation */}
          <div className="relative mx-auto">
            <div className="relative">
              <CheckCircle className="h-24 w-24 text-green-500 mx-auto animate-pulse" />
              <Sparkles className="h-7 w-7 text-yellow-500 absolute -top-3 -right-3 animate-bounce" />
              <Sparkles
                className="h-5 w-5 text-yellow-400 absolute -bottom-2 -left-3 animate-bounce"
                style={{ animationDelay: '0.5s' }}
              />
              <Sparkles
                className="h-4 w-4 text-yellow-300 absolute top-2 -left-4 animate-bounce"
                style={{ animationDelay: '1s' }}
              />
            </div>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl font-bold text-green-800">🎉 Success!</h1>
            <p className="text-green-700 text-xl font-medium">
              Your order has been placed
            </p>
            <p className="text-green-600 text-sm">
              Order ID:{' '}
              <span className="font-mono font-semibold bg-white/50 px-2 py-1 rounded">
                {order.id}
              </span>
            </p>
          </div>

          {/* Order Summary */}
          <div className="bg-white/60 rounded-xl p-6 border border-green-200/50 backdrop-blur-sm">
            <h3 className="font-semibold text-green-800 mb-4 flex items-center justify-center gap-2 text-lg">
              <ShoppingBag className="h-5 w-5" />
              Order Summary
            </h3>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-gray-700 font-medium">Items:</span>
                <span className="font-semibold text-gray-900">
                  {order.items.length}{' '}
                  {order.items.length === 1 ? 'item' : 'items'}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-gray-700 font-medium">Total:</span>
                <span className="font-bold text-2xl text-green-700">
                  ${order.total.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-gray-700 font-medium">Status:</span>
                <span className="font-semibold text-green-600 capitalize bg-green-100 px-3 py-1 rounded-full text-xs">
                  {order.status}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-gray-700 font-medium">Time:</span>
                <span className="font-medium text-gray-900">
                  {order.timestamp.toLocaleTimeString()}
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col space-y-3 pt-2">
            <Button
              onClick={handleShopAgain}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-4 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-[1.02]"
              size="lg"
            >
              <ShoppingBag className="h-5 w-5 mr-2" />
              Shop Again
            </Button>

            <Button
              variant="outline"
              className="w-full border-2 border-green-300 text-green-700 hover:bg-green-50 font-medium py-3 rounded-xl transition-all duration-200"
            >
              <Link href="/orders">View Orders</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
