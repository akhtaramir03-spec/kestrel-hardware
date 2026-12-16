import { useEffect, useState } from 'react';
import { X, Check, ShieldCheck, Package, ArrowRight } from 'lucide-react';
import {
  CARE_PLAN_PRICE,
  type Product,
  type ProductFinish,
  type StorageOption,
} from '../data/products';
import { ProductVisual } from './ProductVisual';

interface ProductDetailModalProps {
  product: Product | null;
  initialFinishId?: string;
  onClose: () => void;
  onAddToBag: (payload: {
    product: Product;
    finish: ProductFinish;
    storage: StorageOption;
    carePlan: boolean;
  }) => void;
}

export function ProductDetailModal({
  product,
  initialFinishId,
  onClose,
  onAddToBag,
}: ProductDetailModalProps) {
  const [selectedFinish, setSelectedFinish] = useState<ProductFinish | null>(null);
  const [selectedStorage, setSelectedStorage] = useState<StorageOption | null>(null);
  const [carePlan, setCarePlan] = useState(false);

  useEffect(() => {
    if (!product) return;
    const matchedFinish =
      product.finishes.find((f) => f.id === initialFinishId) ?? product.finishes[0];
    setSelectedFinish(matchedFinish);
    setSelectedStorage(product.storageOptions[0]);
    setCarePlan(false);
  }, [product, initialFinishId]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product || !selectedFinish || !selectedStorage) return null;

  const totalPrice =
    product.basePrice + selectedStorage.priceDelta + (carePlan ? CARE_PLAN_PRICE : 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/55 backdrop-blur-xs p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-white border border-zinc-200 rounded-xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product configurator"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-lg bg-white/90 border border-zinc-200 flex items-center justify-center text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 overflow-y-auto">
          {/* Left Sticky Studio Column */}
          <div className="lg:col-span-6 bg-[#F7F7F8] p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-zinc-200">
            <div>
              <div className="aspect-[4/3] w-full rounded-lg overflow-hidden border border-zinc-200/80 bg-[#EFEFF2]">
                <ProductVisual
                  product={product}
                  accentHex={selectedFinish.hex}
                  className="w-full h-full"
                />
              </div>

              <div className="mt-6 pt-5 border-t border-zinc-200">
                <h3 className="text-xs font-medium text-zinc-500 mb-3">
                  Technical Specifications
                </h3>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
                  <div>
                    <dt className="text-xs text-zinc-500">Display / Driver</dt>
                    <dd className="text-zinc-900 font-medium mt-0.5">{product.specs.display}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-zinc-500">Processor / Silicon</dt>
                    <dd className="text-zinc-900 font-medium mt-0.5">{product.specs.silicon}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-zinc-500">Optics / Output</dt>
                    <dd className="text-zinc-900 font-medium mt-0.5">
                      {product.specs.cameraOrAudio}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-zinc-500">Power & Battery</dt>
                    <dd className="text-zinc-900 font-medium mt-0.5">{product.specs.battery}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-zinc-500">Connectivity</dt>
                    <dd className="text-zinc-900 font-medium mt-0.5">
                      {product.specs.connectivity}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-zinc-500">Mass</dt>
                    <dd className="font-mono-tech text-zinc-900 font-medium mt-0.5">
                      {product.specs.weight}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span className="text-zinc-800 font-medium">{product.availability}</span>
              </div>

              <h2
                id="pdp-modal-title"
                className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 text-balance"
              >
                {product.name}
              </h2>

              <p className="mt-2 text-sm sm:text-base text-zinc-600 leading-relaxed">
                {product.description}
              </p>

              <div className="mt-5 pb-5 border-b border-zinc-200 flex items-baseline justify-between">
                <div>
                  <span className="font-mono-tech text-2xl font-semibold text-zinc-950">
                    ${totalPrice.toLocaleString()}
                  </span>
                  <span className="ml-2 text-xs text-zinc-500">
                    Free express shipping over $499
                  </span>
                </div>
              </div>

              {/* Finish Selector */}
              <div className="mt-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-zinc-900">Finish</span>
                  <span className="text-zinc-600">{selectedFinish.name}</span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2.5">
                  {product.finishes.map((finish) => {
                    const active = finish.id === selectedFinish.id;
                    return (
                      <button
                        key={finish.id}
                        type="button"
                        onClick={() => setSelectedFinish(finish)}
                        className={`flex items-center gap-2.5 px-3.5 py-2 rounded-lg border text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          active
                            ? 'border-[#1D4ED8] bg-blue-50/40 text-zinc-950 font-medium'
                            : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-black/15 shrink-0"
                          style={{ backgroundColor: finish.hex }}
                        />
                        <span>{finish.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Storage / Configuration Selector */}
              <div className="mt-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-zinc-900">Configuration</span>
                  <span className="text-zinc-500 text-xs">Factory unlocked</span>
                </div>
                <div className="mt-2.5 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {product.storageOptions.map((opt) => {
                    const active = opt.id === selectedStorage.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedStorage(opt)}
                        className={`px-3.5 py-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                          active
                            ? 'border-[#1D4ED8] bg-blue-50/40 text-zinc-950'
                            : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300'
                        }`}
                      >
                        <div className="text-sm font-medium whitespace-nowrap">{opt.label}</div>
                        <div className="font-mono-tech text-xs text-zinc-500 mt-0.5">
                          {opt.priceDelta === 0 ? 'Included' : `+$${opt.priceDelta}`}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* KestrelCare+ Toggle */}
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => setCarePlan((v) => !v)}
                  className={`w-full flex items-start justify-between gap-4 p-3.5 rounded-lg border text-left transition-colors cursor-pointer ${
                    carePlan
                      ? 'border-[#1D4ED8] bg-blue-50/40'
                      : 'border-zinc-200 bg-zinc-50/60 hover:border-zinc-300'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <ShieldCheck
                      className={`w-5 h-5 mt-0.5 shrink-0 ${
                        carePlan ? 'text-[#1D4ED8]' : 'text-zinc-500'
                      }`}
                    />
                    <div>
                      <div className="text-sm font-medium text-zinc-900">
                        Add KestrelCare+ (2-Year Coverage)
                      </div>
                      <p className="text-xs text-zinc-600 mt-0.5">
                        Accidental screen & liquid damage protection with next-day replacement.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono-tech text-sm font-medium text-zinc-900">
                      +${CARE_PLAN_PRICE}
                    </span>
                    <span
                      className={`w-5 h-5 rounded flex items-center justify-center border ${
                        carePlan
                          ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white'
                          : 'bg-white border-zinc-300'
                      }`}
                    >
                      {carePlan && <Check className="w-3.5 h-3.5" />}
                    </span>
                  </div>
                </button>
              </div>

              {/* In the Box */}
              <div className="mt-5 pt-4 border-t border-zinc-200">
                <div className="flex items-center gap-2 text-xs font-medium text-zinc-500 mb-2">
                  <Package className="w-3.5 h-3.5" />
                  <span>Included in Box</span>
                </div>
                <p className="text-xs text-zinc-600">{product.inBox.join(' · ')}</p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-200 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onAddToBag({
                    product,
                    finish: selectedFinish,
                    storage: selectedStorage,
                    carePlan,
                  });
                  onClose();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-medium text-sm px-6 py-3 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Add to Bag — ${totalPrice.toLocaleString()}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
