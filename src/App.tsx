import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  ShoppingBag,
  ArrowRight,
  SlidersHorizontal,
  Check,
  Shield,
  Truck,
  RotateCcw,
  Globe,
} from 'lucide-react';
import {
  CARE_PLAN_PRICE,
  HERO_IMAGE,
  PRODUCTS,
  TESTIMONIALS,
  type CartItem,
  type OrderRecord,
  type Product,
  type ProductCategory,
  type ProductFinish,
  type StorageOption,
} from './data/products';
import { ProductVisual } from './components/ProductVisual';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SpecComparison } from './components/SpecComparison';
import { CartDrawer } from './components/CartDrawer';

const CATEGORIES: ('All' | ProductCategory)[] = [
  'All',
  'Smartphones',
  'Tablets',
  'Laptops',
  'Audio',
  'Accessories',
];

type SortOption = 'featured' | 'price-asc' | 'price-desc';

const STORAGE_CART_KEY = 'kestrel_hardware_cart_v1';
const STORAGE_ORDERS_KEY = 'kestrel_hardware_orders_v1';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<'All' | ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const [selectedProductFinishes, setSelectedProductFinishes] = useState<Record<string, string>>(
    {}
  );
  const [modalProduct, setModalProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [compareSlots, setCompareSlots] = useState<[string, string, string]>([
    'kestrel-phone-1-pro',
    'kestrel-slate-13',
    'kestrel-book-14',
  ]);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ORDERS_KEY);
      return saved ? (JSON.parse(saved) as OrderRecord[]) : [];
    } catch {
      return [];
    }
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchesCat = activeCategory === 'All' || p.category === activeCategory;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.specs.silicon.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.basePrice - b.basePrice);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.basePrice - a.basePrice);
    }
    return list;
  }, [activeCategory, searchQuery, sortBy]);

  const totalBagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const addConfiguredToBag = ({
    product,
    finish,
    storage,
    carePlan,
  }: {
    product: Product;
    finish: ProductFinish;
    storage: StorageOption;
    carePlan: boolean;
  }) => {
    const unitPrice =
      product.basePrice + storage.priceDelta + (carePlan ? CARE_PLAN_PRICE : 0);
    const key = `${product.id}__${finish.id}__${storage.id}__${carePlan ? 'care' : 'std'}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          category: product.category,
          finish,
          storage,
          carePlan,
          unitPrice,
          quantity: 1,
          image: product.image,
          vectorRender: product.vectorRender,
        },
      ];
    });
    setToastMessage(`Added ${product.name} (${finish.name}) to bag`);
  };

  const handleQuickAdd = (product: Product) => {
    const chosenFinishId = selectedProductFinishes[product.id];
    const finish =
      product.finishes.find((f) => f.id === chosenFinishId) ?? product.finishes[0];
    const storage = product.storageOptions[0];
    addConfiguredToBag({ product, finish, storage, carePlan: false });
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handlePlaceOrder = (
    orderInput: Omit<OrderRecord, 'id' | 'createdAt' | 'status'>
  ): OrderRecord => {
    const newOrder: OrderRecord = {
      ...orderInput,
      id: `KS-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      status: 'Confirmed — Preparing Shipment',
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    return newOrder;
  };

  const jumpToCategory = (category: 'All' | ProductCategory) => {
    setActiveCategory(category);
    const el = document.getElementById('catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F8] text-[#111113]">
      {/* Strict 3-Zone Single-Row Top Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xs border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-zinc-950 whitespace-nowrap shrink-0"
          >
            Kestrel Hardware
          </a>

          <nav
            aria-label="Primary categories"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
          >
            <button
              type="button"
              onClick={() => jumpToCategory('Smartphones')}
              className="hover:text-zinc-950 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Smartphones
            </button>
            <button
              type="button"
              onClick={() => jumpToCategory('Tablets')}
              className="hover:text-zinc-950 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Tablets
            </button>
            <button
              type="button"
              onClick={() => jumpToCategory('Laptops')}
              className="hover:text-zinc-950 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Laptops
            </button>
            <button
              type="button"
              onClick={() => jumpToCategory('Audio')}
              className="hover:text-zinc-950 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Audio
            </button>
            <a
              href="#compare"
              className="hover:text-zinc-950 transition-colors whitespace-nowrap shrink-0"
            >
              Compare
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Bag ({totalBagCount})</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Section 1: Storefront Hero */}
        <section className="bg-white border-b border-zinc-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-5 flex flex-col justify-center">
                <p className="text-xs font-medium text-zinc-500">
                  Unlocked Series 4 · Worldwide 5G & Thunderbolt
                </p>
                <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-950 leading-[1.08] text-balance">
                  Flagship smartphones, tablets, and studio tools.
                </h1>
                <p className="mt-4 text-base text-zinc-600 leading-relaxed max-w-lg">
                  Precision-milled titanium phones, tandem OLED pro tablets, and lossless acoustic hardware engineered for clean daily performance.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => jumpToCategory('All')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Shop Collection</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalProduct(PRODUCTS[0])}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-900 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Configure One Pro</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="h-full min-h-[280px] sm:min-h-[380px] rounded-xl overflow-hidden border border-zinc-200 bg-[#EFEFF2]">
                  <img
                    src={HERO_IMAGE}
                    alt="Kestrel One Pro titanium smartphone and Slate Pro tablet with stylus on architectural concrete"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Guarantee Strip */}
            <div className="mt-10 pt-8 border-t border-zinc-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="flex items-start gap-3">
                <Truck className="w-4 h-4 text-zinc-700 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-zinc-900">Free Express Courier</p>
                  <p className="text-xs text-zinc-500 mt-0.5">Insured delivery on orders $499+</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="w-4 h-4 text-zinc-700 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-zinc-900">2-Year Hardware Warranty</p>
                  <p className="text-xs text-zinc-500 mt-0.5">Direct workshop replacement</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <RotateCcw className="w-4 h-4 text-zinc-700 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-zinc-900">30-Day Trial Returns</p>
                  <p className="text-xs text-zinc-500 mt-0.5">Prepaid return courier included</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Globe className="w-4 h-4 text-zinc-700 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-zinc-900">Factory Unlocked 5G</p>
                  <p className="text-xs text-zinc-500 mt-0.5">Dual eSIM & global bands</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Interactive Catalog Grid */}
        <section id="catalog" className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div>
                <p className="text-xs font-medium text-zinc-500">Device Catalog</p>
                <h2 className="mt-1.5 text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950">
                  Engineered across every form factor
                </h2>
              </div>

              {/* Search and Sort Controls */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search phones, tablets, specs..."
                    aria-label="Search electronics catalog"
                    className="w-full sm:w-64 pl-9 pr-3.5 py-2 rounded-lg border border-zinc-200 bg-white text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                  />
                </div>

                <div className="relative flex items-center">
                  <SlidersHorizontal className="w-4 h-4 text-zinc-400 absolute left-3 pointer-events-none" />
                  <select
                    aria-label="Sort products"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="w-full sm:w-auto pl-9 pr-8 py-2 rounded-lg border border-zinc-200 bg-white text-sm font-medium text-zinc-800 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] cursor-pointer"
                  >
                    <option value="featured">Sort: Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Category Segmented Filter Bar */}
            <div className="flex items-center gap-1.5 p-1 bg-zinc-200/70 rounded-lg overflow-x-auto mb-8 w-full sm:w-fit">
              {CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-zinc-950 shadow-xs'
                        : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    {category === 'All' ? 'All Devices' : category}
                  </button>
                );
              })}
            </div>

            {/* Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white border border-zinc-200 rounded-xl p-12 text-center">
                <p className="text-base font-semibold text-zinc-900">
                  No devices match your current filter
                </p>
                <p className="text-sm text-zinc-500 mt-1">
                  Try clearing your search query or switching back to All Devices.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('All');
                    setSearchQuery('');
                  }}
                  className="mt-4 px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-sm font-medium cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {filteredProducts.map((product) => {
                  const chosenFinishId =
                    selectedProductFinishes[product.id] ?? product.finishes[0].id;
                  const activeFinish =
                    product.finishes.find((f) => f.id === chosenFinishId) ??
                    product.finishes[0];

                  return (
                    <article
                      key={product.id}
                      className="group bg-white border border-zinc-200 rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <button
                        type="button"
                        onClick={() => setModalProduct(product)}
                        className="aspect-[4/3] w-full overflow-hidden bg-[#EFEFF2] text-left cursor-pointer"
                        aria-label={`Inspect ${product.name}`}
                      >
                        <ProductVisual
                          product={product}
                          accentHex={activeFinish.hex}
                          className="w-full h-full"
                        />
                      </button>

                      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                        <div>
                          {/* Clean Unboxed Metadata */}
                          <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
                            <span>
                              {product.category} <span aria-hidden="true">·</span>{' '}
                              {product.availability}
                            </span>
                            <span className="font-mono-tech text-zinc-500">
                              {product.storageOptions[0].label}
                            </span>
                          </div>

                          <div className="mt-2 flex items-baseline justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => setModalProduct(product)}
                              className="text-left cursor-pointer"
                            >
                              <h3 className="text-base font-semibold text-zinc-950 group-hover:text-[#1D4ED8] transition-colors">
                                {product.name}
                              </h3>
                            </button>
                            <span className="font-mono-tech text-base font-semibold text-zinc-950 shrink-0">
                              ${product.basePrice.toLocaleString()}
                            </span>
                          </div>

                          <p className="mt-1.5 text-sm text-zinc-600 line-clamp-2">
                            {product.subtitle}
                          </p>
                        </div>

                        <div className="mt-5 pt-4 border-t border-zinc-100 flex items-center justify-between gap-3">
                          {/* Finish Swatches */}
                          <div className="flex items-center gap-1.5" role="group" aria-label={`Finishes for ${product.name}`}>
                            {product.finishes.map((finish) => {
                              const isSelected = finish.id === activeFinish.id;
                              return (
                                <button
                                  key={finish.id}
                                  type="button"
                                  title={finish.name}
                                  aria-label={`Select ${finish.name} finish`}
                                  onClick={() =>
                                    setSelectedProductFinishes((prev) => ({
                                      ...prev,
                                      [product.id]: finish.id,
                                    }))
                                  }
                                  className={`w-5 h-5 rounded-full border transition-transform cursor-pointer ${
                                    isSelected
                                      ? 'ring-2 ring-offset-2 ring-[#1D4ED8] border-black/20 scale-105'
                                      : 'border-black/15 hover:scale-105'
                                  }`}
                                  style={{ backgroundColor: finish.hex }}
                                />
                              );
                            })}
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setModalProduct(product)}
                              className="px-3 py-1.5 rounded-lg border border-zinc-200 text-xs font-medium text-zinc-800 hover:bg-zinc-50 transition-colors cursor-pointer whitespace-nowrap"
                            >
                              Specs
                            </button>
                            <button
                              type="button"
                              onClick={() => handleQuickAdd(product)}
                              className="px-3.5 py-1.5 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                            >
                              Add to Bag
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Section 3: Interactive Spec Comparison */}
        <SpecComparison
          products={PRODUCTS}
          selectedIds={compareSlots}
          onChangeSlot={(slotIdx, productId) =>
            setCompareSlots((prev) => {
              const next: [string, string, string] = [...prev] as [string, string, string];
              next[slotIdx] = productId;
              return next;
            })
          }
          onConfigure={(product) => setModalProduct(product)}
          onQuickAdd={handleQuickAdd}
        />

        {/* Section 4: Field Proof & Attributable Reviews */}
        <section className="py-16 sm:py-20 border-t border-zinc-200 bg-[#F7F7F8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-medium text-zinc-500">Field Deployment</p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 text-balance">
                Trusted by design studios and engineering teams
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.name}
                  className="bg-white border border-zinc-200 rounded-xl p-6 flex flex-col justify-between"
                >
                  <p className="text-sm text-zinc-700 leading-relaxed">“{item.quote}”</p>
                  <footer className="mt-6 pt-4 border-t border-zinc-100">
                    <p className="text-sm font-semibold text-zinc-950">{item.name}</p>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      {item.role} · {item.organization}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Clean Minimal Footer */}
      <footer className="bg-white border-t border-zinc-200 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-display text-base font-bold text-zinc-950">Kestrel Hardware</p>
            <p className="text-xs text-zinc-500 mt-1">
              Unlocked mobile computing, tablets, and acoustic instruments.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-zinc-600">
            <button
              type="button"
              onClick={() => jumpToCategory('Smartphones')}
              className="hover:text-zinc-950 cursor-pointer"
            >
              Smartphones
            </button>
            <button
              type="button"
              onClick={() => jumpToCategory('Tablets')}
              className="hover:text-zinc-950 cursor-pointer"
            >
              Tablets
            </button>
            <button
              type="button"
              onClick={() => jumpToCategory('Laptops')}
              className="hover:text-zinc-950 cursor-pointer"
            >
              Laptops
            </button>
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="hover:text-zinc-950 cursor-pointer"
            >
              Bag & Order Tracking
            </button>
          </div>

          <p className="text-xs text-zinc-400">
            © {new Date().getFullYear()} Kestrel Hardware Inc.
          </p>
        </div>
      </footer>

      {/* Product Detail & Configurator Modal */}
      <ProductDetailModal
        product={modalProduct}
        initialFinishId={modalProduct ? selectedProductFinishes[modalProduct.id] : undefined}
        onClose={() => setModalProduct(null)}
        onAddToBag={addConfiguredToBag}
      />

      {/* Shopping Bag, Checkout & Orders Slide-Over Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        orders={orders}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
      />

      {/* Subtle Add-to-Bag Feedback Toast */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-40 flex items-center gap-3 bg-zinc-950 text-white px-4 py-3 rounded-xl shadow-lg border border-zinc-800 text-sm">
          <Check className="w-4 h-4 text-blue-400 shrink-0" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="ml-2 text-xs font-medium text-blue-300 hover:text-blue-200 underline cursor-pointer whitespace-nowrap"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}
