import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CartItem, ShippingAddress, PaymentDetails } from '@/types/product';
import { CreditCard, MapPin, Package, Loader2, Sparkles } from 'lucide-react';

interface CheckoutDialogProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onPlaceOrder: (
    shippingAddress: ShippingAddress,
    paymentDetails: PaymentDetails
  ) => Promise<void>;
}

export function CheckoutDialog({
  isOpen,
  onClose,
  cart,
  onPlaceOrder,
}: CheckoutDialogProps) {
  const [step, setStep] = useState<'shipping' | 'payment' | 'review'>(
    'shipping'
  );
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [shippingAddress, setShippingAddress] = useState<ShippingAddress>({
    fullName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
  });
  const [paymentDetails, setPaymentDetails] = useState<PaymentDetails>({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardHolderName: '',
  });

  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const fillDummyData = () => {
    if (step === 'shipping') {
      setShippingAddress({
        fullName: 'John Doe',
        address: '123 Main Street, Apt 4B',
        city: 'Waterloo',
        state: 'CA',
        zipCode: 'N2L3W8',
        country: 'Canada',
      });
    } else if (step === 'payment') {
      setPaymentDetails({
        cardNumber: '4532 1234 5678 9012',
        expiryDate: '12/25',
        cvv: '123',
        cardHolderName: 'John Doe',
      });
    }
  };

  const handleNextStep = () => {
    if (step === 'shipping') setStep('payment');
    else if (step === 'payment') setStep('review');
  };

  const handlePreviousStep = () => {
    if (step === 'payment') setStep('shipping');
    else if (step === 'review') setStep('payment');
  };

  const handlePlaceOrder = async () => {
    setIsPlacingOrder(true);
    try {
      await onPlaceOrder(shippingAddress, paymentDetails);
      onClose();
    } catch (error) {
      console.error('Error placing order:', error);
    } finally {
      setIsPlacingOrder(false);
    }
  };

  const isShippingValid =
    shippingAddress.fullName &&
    shippingAddress.address &&
    shippingAddress.city &&
    shippingAddress.state &&
    shippingAddress.zipCode;

  const isPaymentValid =
    paymentDetails.cardNumber &&
    paymentDetails.expiryDate &&
    paymentDetails.cvv &&
    paymentDetails.cardHolderName;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-2xl bg-white rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Checkout</h2>
            <Button variant="ghost" size="sm" onClick={onClose}>
              ✕
            </Button>
          </div>

          {/* Progress indicator */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center space-x-4">
              <div
                className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${
                  step === 'shipping'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                <MapPin className="h-4 w-4" />
              </div>
              <div className="h-1 w-12 bg-gray-200"></div>
              <div
                className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${
                  step === 'payment'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                <CreditCard className="h-4 w-4" />
              </div>
              <div className="h-1 w-12 bg-gray-200"></div>
              <div
                className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${
                  step === 'review'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                <Package className="h-4 w-4" />
              </div>
            </div>
          </div>

          {/* Shipping Address Step */}
          {step === 'shipping' && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Shipping Address
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={fillDummyData}
                    className="flex items-center gap-1"
                  >
                    <Sparkles className="h-4 w-4" />
                    Fill Demo Data
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    id="fullName"
                    value={shippingAddress.fullName}
                    onChange={(e) =>
                      setShippingAddress({
                        ...shippingAddress,
                        fullName: e.target.value,
                      })
                    }
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    value={shippingAddress.address}
                    onChange={(e) =>
                      setShippingAddress({
                        ...shippingAddress,
                        address: e.target.value,
                      })
                    }
                    placeholder="123 Main Street, Apt 4B"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={shippingAddress.city}
                      onChange={(e) =>
                        setShippingAddress({
                          ...shippingAddress,
                          city: e.target.value,
                        })
                      }
                      placeholder="San Francisco"
                    />
                  </div>
                  <div>
                    <Label htmlFor="state">State</Label>
                    <Input
                      id="state"
                      value={shippingAddress.state}
                      onChange={(e) =>
                        setShippingAddress({
                          ...shippingAddress,
                          state: e.target.value,
                        })
                      }
                      placeholder="CA"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="zipCode">ZIP Code</Label>
                    <Input
                      id="zipCode"
                      value={shippingAddress.zipCode}
                      onChange={(e) =>
                        setShippingAddress({
                          ...shippingAddress,
                          zipCode: e.target.value,
                        })
                      }
                      placeholder="94102"
                    />
                  </div>
                  <div>
                    <Label htmlFor="country">Country</Label>
                    <Input
                      id="country"
                      value={shippingAddress.country}
                      onChange={(e) =>
                        setShippingAddress({
                          ...shippingAddress,
                          country: e.target.value,
                        })
                      }
                      placeholder="United States"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Payment Details Step */}
          {step === 'payment' && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5" />
                    Payment Details
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={fillDummyData}
                    className="flex items-center gap-1"
                  >
                    <Sparkles className="h-4 w-4" />
                    Fill Demo Data
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="cardHolderName">Cardholder Name</Label>
                  <Input
                    id="cardHolderName"
                    value={paymentDetails.cardHolderName}
                    onChange={(e) =>
                      setPaymentDetails({
                        ...paymentDetails,
                        cardHolderName: e.target.value,
                      })
                    }
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <Label htmlFor="cardNumber">Card Number</Label>
                  <Input
                    id="cardNumber"
                    value={paymentDetails.cardNumber}
                    onChange={(e) =>
                      setPaymentDetails({
                        ...paymentDetails,
                        cardNumber: e.target.value,
                      })
                    }
                    placeholder="4532 1234 5678 9012"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="expiryDate">Expiry Date</Label>
                    <Input
                      id="expiryDate"
                      value={paymentDetails.expiryDate}
                      onChange={(e) =>
                        setPaymentDetails({
                          ...paymentDetails,
                          expiryDate: e.target.value,
                        })
                      }
                      placeholder="MM/YY"
                    />
                  </div>
                  <div>
                    <Label htmlFor="cvv">CVV</Label>
                    <Input
                      id="cvv"
                      value={paymentDetails.cvv}
                      onChange={(e) =>
                        setPaymentDetails({
                          ...paymentDetails,
                          cvv: e.target.value,
                        })
                      }
                      placeholder="123"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Review Step */}
          {step === 'review' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {cart.map((item) => (
                      <div
                        key={item.product.id}
                        className="flex justify-between"
                      >
                        <span>
                          {item.product.title} x {item.quantity}
                        </span>
                        <span>
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                    <div className="border-t pt-2 font-bold">
                      <div className="flex justify-between">
                        <span>Total:</span>
                        <span>${total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Shipping Address</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm">
                    <p>{shippingAddress.fullName}</p>
                    <p>{shippingAddress.address}</p>
                    <p>
                      {shippingAddress.city}, {shippingAddress.state}{' '}
                      {shippingAddress.zipCode}
                    </p>
                    <p>{shippingAddress.country}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Payment Method</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm">
                    <p>{paymentDetails.cardHolderName}</p>
                    <p>**** **** **** {paymentDetails.cardNumber.slice(-4)}</p>
                    <p>Expires: {paymentDetails.expiryDate}</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={step === 'shipping' ? onClose : handlePreviousStep}
            >
              {step === 'shipping' ? 'Cancel' : 'Previous'}
            </Button>

            {step === 'review' ? (
              <Button
                onClick={handlePlaceOrder}
                disabled={isPlacingOrder}
                className="bg-green-600 hover:bg-green-700"
              >
                {isPlacingOrder ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Placing Order...
                  </>
                ) : (
                  <>
                    <Package className="h-4 w-4 mr-2" />
                    Place Order
                  </>
                )}
              </Button>
            ) : (
              <Button
                onClick={handleNextStep}
                disabled={
                  (step === 'shipping' && !isShippingValid) ||
                  (step === 'payment' && !isPaymentValid)
                }
              >
                Next
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
