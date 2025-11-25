'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useChat } from 'ai/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  Send,
  Bot,
  User,
  ShoppingCart as ShoppingCartIcon,
  Loader2,
} from 'lucide-react';
import { MessageContent } from '@/components/MessageContent';
import { Cart } from '@/components/Cart';
import { OrderSuccessDialog } from '@/components/OrderSuccessDialog';
import { CheckoutDialog } from '@/components/CheckoutDialog';
import {
  Product,
  CartItem,
  Order,
  ShippingAddress,
  PaymentDetails,
} from '@/types/product';
import { supabaseClient } from '@/lib/supabase/client';

export default function ShopPage() {
  const { messages, input, handleInputChange, handleSubmit, isLoading } =
    useChat();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showOrderSuccess, setShowOrderSuccess] = useState(false);
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
  const [showMobileCart, setShowMobileCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // fetch products from supabase, till product are fteching show full screen loader,
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [products, setProducts] = useState<Product[]>([]);
  useEffect(() => {
    const fetchProducts = async () => {
      const { data: products, error } = await supabaseClient
        .from('products')
        .select('*')
        .order('title');
      if (error) {
        console.error('Error fetching products:', error);
        return;
      }
      setProducts(products as Product[]);
      setIsLoadingProducts(false);
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const addToCart = (product: Product) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find(
        (item) => item.product.id === product.id
      );
      if (existingItem) {
        return currentCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...currentCart, { product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.product.id !== productId)
    );
  };

  const handleStartCheckout = () => {
    setShowCheckout(true);
  };

  const handlePlaceOrder = async (
    shippingAddress: ShippingAddress,
    paymentDetails: PaymentDetails
  ) => {
    const orderNumber = `ORD-${Date.now()}`;
    const order: Order = {
      id: `order-${Date.now()}`,
      orderNumber,
      items: [...cart],
      total: cart.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      ),
      timestamp: new Date(),
      status: 'confirmed',
      shippingAddress,
      paymentDetails,
    };

    try {
      // Save order to database
      const { error } = await supabaseClient.from('orders').insert({
        order_number: orderNumber,
        status: order.status,
        total: order.total,
        items: order.items,
        shipping_address: shippingAddress,
        payment_details: paymentDetails,
      });

      if (error) {
        console.error('Error saving order:', error);
        throw new Error('Failed to save order');
      }

      // Calculate points earned from this order
      const pointsEarned = cart.reduce((totalPoints, item) => {
        const itemValue = item.product.price * item.quantity;
        const rewardPercentage = item.product.rewardpercentage || 1.0;
        const itemPoints = Math.floor((itemValue * rewardPercentage) / 100);
        return totalPoints + itemPoints;
      }, 0);

      // Update user points if points were earned
      if (pointsEarned > 0) {
        try {
          // Get current user
          const {
            data: { user },
          } = await supabaseClient.auth.getUser();

          if (user) {
            // First get current points, then update
            const { data: userData, error: fetchError } = await supabaseClient
              .from('users')
              .select('points')
              .eq('id', user.id)
              .single();

            if (fetchError) {
              console.error('Error fetching user points:', fetchError);
            } else {
              const currentPoints = userData?.points || 0;
              const newPoints = currentPoints + pointsEarned;

              // Update user points by incrementing the current points
              const { error: pointsError } = await supabaseClient
                .from('users')
                .update({
                  points: newPoints,
                })
                .eq('id', user.id);

              if (pointsError) {
                console.error('Error updating user points:', pointsError);
                // Don't throw error here as the order was successful
              } else {
                console.log(
                  `Successfully added ${pointsEarned} points to user ${user.id}. New total: ${newPoints}`
                );
              }
            }
          }
        } catch (pointsUpdateError) {
          console.error('Error in points update process:', pointsUpdateError);
          // Don't throw error here as the order was successful
        }
      }

      // Set current order and show success dialog
      setCurrentOrder(order);
      setShowOrderSuccess(true);
      setShowCheckout(false);

      // Clear cart
      setCart([]);
      setShowMobileCart(false);
    } catch (error) {
      console.error('Error placing order:', error);
      throw error;
    }
  };

  const handleCloseOrderDialog = () => {
    setShowOrderSuccess(false);
    setCurrentOrder(null);
  };

  if (isLoadingProducts) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="h-12 w-12 animate-spin" />
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-lg font-medium">No products found</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-4rem)] gap-4 lg:gap-6 p-4 max-w-6xl mx-auto">
      {/* Chat Section */}
      <div className="flex-1 flex flex-col min-w-0 border rounded-lg p-4 min-h-[60vh] lg:min-h-0">
        {/* Messages Container - Scrollable middle section */}
        <div className="flex-1 overflow-y-auto pr-2">
          <div className="space-y-4">
            {messages.length === 0 && (
              <div className="text-center text-muted-foreground py-8">
                <Bot className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium mb-2">
                  Welcome to your Shopping Assistant!
                </p>
                <p className="text-muted-foreground text-center mb-6">
                  Ask me anything about our products! I can help you find items,
                  compare prices, and make recommendations.
                </p>
                {/* Quick Actions - Only show when no messages */}
                <div className="mt-6">
                  <h3 className="text-lg font-semibold mb-3">
                    Quick Questions
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {[
                      'What ingredients do I need for pizza?',
                      'Compare flour brands and prices',
                      'Show me all cheese options',
                      "What's the cheapest way to make pizza?",
                    ].map((question, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        className="text-left justify-start h-auto py-3 px-4"
                        onClick={() => {
                          handleInputChange({
                            target: { value: question },
                          } as any);
                        }}
                        disabled={isLoading}
                      >
                        <span className="text-sm">{question}</span>
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[85%] lg:max-w-[80%] rounded-lg px-4 py-2 ${
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground ml-auto'
                      : 'bg-muted'
                  }`}
                >
                  {message.role === 'assistant' ? (
                    <MessageContent
                      content={message.content}
                      onAddToCart={addToCart}
                      products={products}
                    />
                  ) : (
                    <div className="whitespace-pre-wrap text-sm">
                      {message.content}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3 justify-start">
                <Avatar className="h-8 w-8 bg-primary flex-shrink-0">
                  <AvatarFallback>
                    <Bot className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
                <div className="bg-muted rounded-lg px-4 py-2">
                  <div className="flex items-center gap-1 text-sm">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"
                        style={{ animationDelay: '0.1s' }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"
                        style={{ animationDelay: '0.2s' }}
                      ></div>
                    </div>
                    <span className="ml-2 text-muted-foreground">
                      Assistant is typing...
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Invisible element to scroll to */}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Chat Input - Fixed at bottom */}
        <div className="pt-4">
          <form onSubmit={handleSubmit} className="flex items-end relative">
            <div className="flex-1">
              <Input
                value={input}
                onChange={handleInputChange}
                placeholder="Ask about products, prices, or get recommendations..."
                className="w-full text-base lg:text-lg px-2 lg:px-6 py-6 rounded-2xl border-2 border-border focus:border-primary pr-12"
                disabled={isLoading}
              />
            </div>
            <Button
              size="icon"
              variant="default"
              type="submit"
              disabled={isLoading || !input.trim()}
              className="absolute right-2 top-2"
            >
              <Send className="h-5 w-5 lg:h-6 lg:w-6" />
            </Button>
          </form>
        </div>
      </div>

      {/* Desktop Cart Section - Right side */}
      <div className="hidden lg:block w-80 flex-shrink-0">
        {cart.length > 0 && (
          <Cart
            cart={cart}
            onUpdateQuantity={updateQuantity}
            onRemoveItem={removeFromCart}
            onStartCheckout={handleStartCheckout}
          />
        )}
      </div>

      {/* Mobile Cart Button */}
      {cart.length > 0 && (
        <div className="lg:hidden">
          <Button
            onClick={() => setShowMobileCart(true)}
            className="fixed bottom-4 right-4 z-40 rounded-full shadow-lg"
            size="lg"
          >
            <ShoppingCartIcon className="h-5 w-5 mr-2" />
            Cart ({cart.length})
          </Button>
        </div>
      )}

      {/* Mobile Cart Modal */}
      {showMobileCart && (
        <div className="lg:hidden fixed inset-0 z-50 bg-background/80 backdrop-blur">
          <div className="fixed bottom-0 left-0 right-0 bg-background border-t rounded-t-xl max-h-[80vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="text-lg font-semibold">Shopping Cart</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowMobileCart(false)}
              >
                ✕
              </Button>
            </div>
            <div className="overflow-y-auto max-h-[calc(80vh-80px)]">
              <div className="p-4">
                <Cart
                  cart={cart}
                  onUpdateQuantity={updateQuantity}
                  onRemoveItem={removeFromCart}
                  onStartCheckout={handleStartCheckout}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Checkout Dialog */}
      <CheckoutDialog
        isOpen={showCheckout}
        onClose={() => setShowCheckout(false)}
        cart={cart}
        onPlaceOrder={handlePlaceOrder}
      />

      {/* Order Success Dialog */}
      <OrderSuccessDialog
        isOpen={showOrderSuccess}
        onClose={handleCloseOrderDialog}
        order={currentOrder}
      />
    </div>
  );
}
