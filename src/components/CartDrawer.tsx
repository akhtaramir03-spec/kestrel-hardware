import { useState, type FormEvent } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowLeft,
  CheckCircle2,
  Truck,
  CreditCard,
  Banknote,
  Receipt,
} from 'lucide-react';
import type { CartItem, OrderRecord } from '../data/products';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  orders: OrderRecord[];
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onPlaceOrder: (order: Omit<OrderRecord, 'id' | 'createdAt' | 'status'>) => OrderRecord;
}

type DrawerTab = 'bag' | 'orders';
type BagStep = 'cart' | 'checkout' | 'confirmed';

export function CartDrawer({
  isOpen,
  onClose,
  items,
  orders,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
}: CartDrawerProps) {
  const [tab, setTab] = useState<DrawerTab>('bag');
  const [step, setStep] = useState<BagStep>('cart');
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod'>('card');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const [customer, setCustomer] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
  });
  const [formError, setFormError] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const shipping = items.length === 0 ? 0 : discountedSubtotal >= 499 ? 0 : 15;
  const tax = Math.round(discountedSubtotal * 0.08);
  const total = discountedSubtotal + shipping + tax;
  const freeShippingRemaining = Math.max(0, 499 - discountedSubtotal);

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (code === 'KESTREL10') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoApplied(false);
      setPromoError('Invalid code. Try KESTREL10 for 10% off.');
    }
  };

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (
      !customer.fullName.trim() ||
      !customer.email.trim() ||
      !customer.phone.trim() ||
      !customer.address.trim() ||
      !customer.city.trim() ||
      !customer.postalCode.trim()
    ) {
      setFormError('Please fill in all delivery and contact fields.');
      return;
    }
    setFormError('');
    const created = onPlaceOrder({
      items,
      subtotal,
      discount,
      shipping,
      tax,
      total,
      paymentMethod,
      customer: { ...customer },
    });
    setConfirmedOrder(created);
    setStep('confirmed');
    setPromoApplied(false);
    setPromoInput('');
  };

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('cart');
      setConfirmedOrder(null);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-zinc-950/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag and Orders"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-lg bg-white h-full flex flex-col border-l border-zinc-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-zinc-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-1 p-1 bg-zinc-100 rounded-lg">
            <button
              type="button"
              onClick={() => {
                setTab('bag');
                if (step === 'confirmed') setStep('cart');
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                tab === 'bag'
                  ? 'bg-white text-zinc-950 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              Bag ({items.reduce((s, i) => s + i.quantity, 0)})
            </button>
            <button
              type="button"
              onClick={() => setTab('orders')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                tab === 'orders'
                  ? 'bg-white text-zinc-950 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              Orders ({orders.length})
            </button>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close drawer"
            className="w-9 h-9 rounded-lg border border-zinc-200 flex items-center justify-center text-zinc-600 hover:text-zinc-950 hover:bg-zinc-50 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Orders History Tab */}
        {tab === 'orders' ? (
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {orders.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <Receipt className="w-10 h-10 text-zinc-300 mb-3" strokeWidth={1.5} />
                <p className="text-base font-semibold text-zinc-900">No orders placed yet</p>
                <p className="text-sm text-zinc-500 mt-1 max-w-xs">
                  Confirmed orders and hardware receipts will appear here for tracking.
                </p>
              </div>
            ) : (
              orders.map((order) => (
                <div
                  key={order.id}
                  className="border border-zinc-200 rounded-xl p-4 bg-[#F7F7F8] space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-mono-tech text-sm font-semibold text-zinc-950">
                        Order #{order.id}
                      </p>
                      <p className="text-xs text-zinc-500 mt-0.5">
                        {new Date(order.createdAt).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}{' '}
                        · {order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Card Paid'}
                      </p>
                    </div>
                    <span className="text-xs font-medium text-[#1D4ED8]">{order.status}</span>
                  </div>
                  <div className="divide-y divide-zinc-200 border-t border-b border-zinc-200 py-1">
                    {order.items.map((item) => (
                      <div
                        key={item.key}
                        className="py-2 flex items-center justify-between text-xs text-zinc-700"
                      >
                        <span>
                          {item.quantity}× {item.name} ({item.finish.name}, {item.storage.label})
                        </span>
                        <span className="font-mono-tech font-medium text-zinc-900">
                          ${(item.unitPrice * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-sm font-semibold text-zinc-950">
                    <span>Total Charged</span>
                    <span className="font-mono-tech">${order.total.toLocaleString()}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : step === 'confirmed' && confirmedOrder ? (
          /* Order Confirmation State */
          <div className="flex-1 overflow-y-auto p-6 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="p-5 rounded-xl border border-zinc-200 bg-[#F7F7F8]">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#1D4ED8] shrink-0" />
                  <div>
                    <p className="font-mono-tech text-sm font-semibold text-zinc-950">
                      Order #{confirmedOrder.id} Confirmed
                    </p>
                    <p className="text-xs text-zinc-600 mt-0.5">{confirmedOrder.status}</p>
                  </div>
                </div>
                <p className="text-sm text-zinc-700 mt-4 leading-relaxed">
                  Confirmation receipt sent to{' '}
                  <span className="font-medium text-zinc-950">{confirmedOrder.customer.email}</span>.
                  Estimated express courier dispatch within 24 hours to{' '}
                  <span className="font-medium text-zinc-950">
                    {confirmedOrder.customer.city}, {confirmedOrder.customer.postalCode}
                  </span>
                  .
                </p>
              </div>

              <div className="border border-zinc-200 rounded-xl p-4 space-y-3">
                <h3 className="text-xs font-medium text-zinc-500">Order Receipt Summary</h3>
                <div className="divide-y divide-zinc-200">
                  {confirmedOrder.items.map((item) => (
                    <div key={item.key} className="py-2.5 flex items-center justify-between text-sm">
                      <div>
                        <p className="font-medium text-zinc-900">
                          {item.quantity}× {item.name}
                        </p>
                        <p className="text-xs text-zinc-500">
                          {item.finish.name} · {item.storage.label}
                          {item.carePlan ? ' · KestrelCare+' : ''}
                        </p>
                      </div>
                      <span className="font-mono-tech text-zinc-900 font-medium">
                        ${(item.unitPrice * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="pt-3 border-t border-zinc-200 space-y-1.5 text-sm">
                  <div className="flex justify-between text-zinc-600">
                    <span>Shipping</span>
                    <span className="font-mono-tech">
                      {confirmedOrder.shipping === 0 ? 'Free' : `$${confirmedOrder.shipping}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-zinc-600">
                    <span>Estimated Tax</span>
                    <span className="font-mono-tech">${confirmedOrder.tax.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-zinc-950 pt-1.5">
                    <span>
                      {confirmedOrder.paymentMethod === 'cod'
                        ? 'Due on Delivery (COD)'
                        : 'Total Paid'}
                    </span>
                    <span className="font-mono-tech">
                      ${confirmedOrder.total.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-zinc-200 flex gap-3">
              <button
                type="button"
                onClick={() => setTab('orders')}
                className="flex-1 py-3 px-4 rounded-lg border border-zinc-200 text-sm font-medium text-zinc-800 hover:bg-zinc-50 transition-colors cursor-pointer"
              >
                View All Orders
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="flex-1 py-3 px-4 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-sm font-medium text-white transition-colors cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        ) : step === 'checkout' ? (
          /* Checkout Form View */
          <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              <button
                type="button"
                onClick={() => setStep('cart')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-950 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Bag</span>
              </button>

              <div>
                <h2 className="text-lg font-semibold text-zinc-950">Delivery & Verification</h2>
                <p className="text-xs text-zinc-500 mt-0.5">
                  All devices ship insured with signature verification.
                </p>
              </div>

              {formError && (
                <div className="p-3 rounded-lg border border-red-200 bg-red-50 text-xs text-red-700">
                  {formError}
                </div>
              )}

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Alex Mercer"
                    value={customer.fullName}
                    onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                    className="w-full rounded-lg border border-zinc-200 px-3.5 py-2.5 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="alex@studio.com"
                      value={customer.email}
                      onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                      className="w-full rounded-lg border border-zinc-200 px-3.5 py-2.5 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+1 (555) 234-8910"
                      value={customer.phone}
                      onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                      className="w-full rounded-lg border border-zinc-200 px-3.5 py-2.5 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1">
                    Street Address
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="420 Mercer Street, Apt 4B"
                    value={customer.address}
                    onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                    className="w-full rounded-lg border border-zinc-200 px-3.5 py-2.5 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1">City</label>
                    <input
                      type="text"
                      required
                      placeholder="Seattle"
                      value={customer.city}
                      onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                      className="w-full rounded-lg border border-zinc-200 px-3.5 py-2.5 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1">
                      Postal Code
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="98101"
                      value={customer.postalCode}
                      onChange={(e) => setCustomer({ ...customer, postalCode: e.target.value })}
                      className="w-full rounded-lg border border-zinc-200 px-3.5 py-2.5 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="pt-2">
                <label className="block text-xs font-medium text-zinc-700 mb-2">
                  Payment Method
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`flex items-center gap-2.5 p-3 rounded-lg border text-left text-sm cursor-pointer transition-colors ${
                      paymentMethod === 'card'
                        ? 'border-[#1D4ED8] bg-blue-50/40 text-zinc-950 font-medium'
                        : 'border-zinc-200 text-zinc-700 hover:border-zinc-300'
                    }`}
                  >
                    <CreditCard className="w-4 h-4 shrink-0" />
                    <span>Card / Express</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`flex items-center gap-2.5 p-3 rounded-lg border text-left text-sm cursor-pointer transition-colors ${
                      paymentMethod === 'cod'
                        ? 'border-[#1D4ED8] bg-blue-50/40 text-zinc-950 font-medium'
                        : 'border-zinc-200 text-zinc-700 hover:border-zinc-300'
                    }`}
                  >
                    <Banknote className="w-4 h-4 shrink-0" />
                    <span>Cash on Delivery</span>
                  </button>
                </div>

                {paymentMethod === 'cod' && (
                  <p className="mt-2.5 text-xs text-zinc-600 bg-[#F7F7F8] border border-zinc-200 rounded-lg p-3">
                    Pay <span className="font-mono-tech font-semibold text-zinc-900">${total.toLocaleString()}</span> upon courier delivery. Free express shipping applies on orders over $499.
                  </p>
                )}
              </div>
            </div>

            <div className="p-6 border-t border-zinc-200 bg-[#F7F7F8] space-y-3">
              <div className="flex items-center justify-between text-sm font-semibold text-zinc-950">
                <span>Order Total</span>
                <span className="font-mono-tech text-lg">${total.toLocaleString()}</span>
              </div>
              <button
                type="submit"
                className="w-full py-3 px-5 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                Place Order — ${total.toLocaleString()}
              </button>
            </div>
          </form>
        ) : (
          /* Bag Items View */
          <>
            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-10 h-10 text-zinc-300 mb-3" strokeWidth={1.5} />
                  <p className="text-base font-semibold text-zinc-900">Your bag is empty</p>
                  <p className="text-sm text-zinc-500 mt-1 max-w-xs">
                    Explore flagship smartphones, pro tablets, and audio hardware to add items.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-5 px-5 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-sm font-medium text-white transition-colors cursor-pointer"
                  >
                    Browse Catalog
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Free shipping indicator */}
                  <div className="flex items-center gap-2.5 p-3 rounded-lg bg-[#F7F7F8] border border-zinc-200 text-xs text-zinc-700">
                    <Truck className="w-4 h-4 text-[#1D4ED8] shrink-0" />
                    {freeShippingRemaining === 0 ? (
                      <span>Unlocked complimentary express insured courier shipping.</span>
                    ) : (
                      <span>
                        Add <span className="font-mono-tech font-medium">${freeShippingRemaining}</span> more for complimentary express shipping.
                      </span>
                    )}
                  </div>

                  <div className="divide-y divide-zinc-200">
                    {items.map((item) => (
                      <div key={item.key} className="py-4 flex gap-4">
                        <div className="w-20 h-16 rounded-lg overflow-hidden border border-zinc-200 shrink-0 bg-[#EFEFF2]">
                          <ProductVisual
                            product={{
                              name: item.name,
                              category: item.category,
                              image: item.image,
                              vectorRender: item.vectorRender,
                            }}
                            accentHex={item.finish.hex}
                            className="w-full h-full"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h3 className="text-sm font-semibold text-zinc-950 truncate">
                                {item.name}
                              </h3>
                              <p className="text-xs text-zinc-500 mt-0.5">
                                {item.finish.name} · {item.storage.label}
                                {item.carePlan ? ' · KestrelCare+' : ''}
                              </p>
                            </div>
                            <span className="font-mono-tech text-sm font-semibold text-zinc-950 shrink-0">
                              ${(item.unitPrice * item.quantity).toLocaleString()}
                            </span>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center border border-zinc-200 rounded-lg bg-white">
                              <button
                                type="button"
                                aria-label={`Decrease quantity of ${item.name}`}
                                onClick={() => onUpdateQty(item.key, -1)}
                                className="w-8 h-8 flex items-center justify-center text-zinc-600 hover:text-zinc-950 cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="font-mono-tech w-8 text-center text-xs font-medium text-zinc-900">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                aria-label={`Increase quantity of ${item.name}`}
                                onClick={() => onUpdateQty(item.key, 1)}
                                className="w-8 h-8 flex items-center justify-center text-zinc-600 hover:text-zinc-950 cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <button
                              type="button"
                              aria-label={`Remove ${item.name}`}
                              onClick={() => onRemoveItem(item.key)}
                              className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-red-600 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Remove</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Promo code */}
                  <div className="pt-2">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="Promo code (e.g. KESTREL10)"
                        className="flex-1 rounded-lg border border-zinc-200 px-3 py-2 text-xs text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                      />
                      <button
                        type="button"
                        onClick={handleApplyPromo}
                        className="px-4 py-2 rounded-lg border border-zinc-200 text-xs font-medium text-zinc-800 hover:bg-zinc-50 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Apply
                      </button>
                    </div>
                    {promoError && <p className="text-xs text-red-600 mt-1.5">{promoError}</p>}
                    {promoApplied && (
                      <p className="text-xs text-[#1D4ED8] mt-1.5">
                        KESTREL10 applied — 10% studio discount active.
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-zinc-200 bg-[#F7F7F8] space-y-3">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-zinc-600">
                    <span>Subtotal</span>
                    <span className="font-mono-tech">${subtotal.toLocaleString()}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[#1D4ED8]">
                      <span>Discount (10%)</span>
                      <span className="font-mono-tech">-${discount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-zinc-600">
                    <span>Express Shipping</span>
                    <span className="font-mono-tech">
                      {shipping === 0 ? 'Free' : `$${shipping}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-zinc-600">
                    <span>Estimated Tax (8%)</span>
                    <span className="font-mono-tech">${tax.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-base font-semibold text-zinc-950 pt-2 border-t border-zinc-200">
                    <span>Total</span>
                    <span className="font-mono-tech">${total.toLocaleString()}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full py-3 px-5 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
