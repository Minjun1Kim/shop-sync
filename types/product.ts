export interface Product {
  id: string;
  title: string;
  brand: string;
  description: string;
  price: number;
  rewardpercentage: number;
  image: string | null;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ShippingAddress {
  fullName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface PaymentDetails {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardHolderName: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  items: CartItem[];
  total: number;
  timestamp: Date;
  status: 'pending' | 'confirmed' | 'completed';
  shippingAddress?: ShippingAddress;
  paymentDetails?: PaymentDetails;
}
