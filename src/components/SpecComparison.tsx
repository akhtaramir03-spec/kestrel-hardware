import type { Product } from '../data/products';
import { ProductVisual } from './ProductVisual';

interface SpecComparisonProps {
  products: Product[];
  selectedIds: [string, string, string];
  onChangeSlot: (slotIndex: 0 | 1 | 2, productId: string) => void;
  onConfigure: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function SpecComparison({
  products,
  selectedIds,
  onChangeSlot,
  onConfigure,
  onQuickAdd,
}: SpecComparisonProps) {
  const compared = selectedIds.map(
    (id) => products.find((p) => p.id === id) ?? products[0]
  );

  const specRows: { label: string; getValue: (p: Product) => string; mono?: boolean }[] = [
    { label: 'Category', getValue: (p) => p.category },
    { label: 'Display / Driver', getValue: (p) => p.specs.display },
    { label: 'Silicon / Architecture', getValue: (p) => p.specs.silicon },
    { label: 'Optics / Acoustic', getValue: (p) => p.specs.cameraOrAudio },
    { label: 'Battery & Charge', getValue: (p) => p.specs.battery },
    { label: 'I/O & Connectivity', getValue: (p) => p.specs.connectivity },
    { label: 'Mass', getValue: (p) => p.specs.weight, mono: true },
  ];

  return (
    <section id="compare" className="py-16 sm:py-20 border-t border-zinc-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-medium text-zinc-500">Hardware Matrix</p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 text-balance">
              Compare silicon, displays, and mass side by side
            </h2>
          </div>
          <p className="text-sm text-zinc-600 max-w-md">
            Select any three devices from the Kestrel lineup to evaluate display density, battery endurance, and port compatibility.
          </p>
        </div>

        <div className="overflow-x-auto border border-zinc-200 rounded-xl bg-white">
          <table className="w-full min-w-[760px] text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-200">
                <th className="w-48 p-5 align-bottom text-xs font-medium text-zinc-500 bg-[#F7F7F8]">
                  Device Model
                </th>
                {compared.map((item, idx) => (
                  <th key={`${item.id}-${idx}`} className="p-5 align-top border-l border-zinc-200 w-1/4">
                    <div className="space-y-4">
                      <select
                        aria-label={`Select device ${idx + 1} to compare`}
                        value={item.id}
                        onChange={(e) => onChangeSlot(idx as 0 | 1 | 2, e.target.value)}
                        className="w-full rounded-lg border border-zinc-200 bg-[#F7F7F8] px-3 py-2 text-sm font-medium text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                      >
                        {products.map((option) => (
                          <option key={option.id} value={option.id}>
                            {option.name} (${option.basePrice.toLocaleString()})
                          </option>
                        ))}
                      </select>

                      <div className="aspect-[4/3] w-full rounded-lg overflow-hidden bg-[#EFEFF2] border border-zinc-200/80">
                        <ProductVisual
                          product={item}
                          accentHex={item.finishes[0]?.hex}
                          className="w-full h-full"
                        />
                      </div>

                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-base font-semibold text-zinc-950">{item.name}</span>
                        <span className="font-mono-tech text-sm font-semibold text-zinc-900">
                          ${item.basePrice.toLocaleString()}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onConfigure(item)}
                          className="flex-1 px-3 py-2 rounded-lg border border-zinc-200 text-xs font-medium text-zinc-800 hover:bg-zinc-50 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Configure
                        </button>
                        <button
                          type="button"
                          onClick={() => onQuickAdd(item)}
                          className="flex-1 px-3 py-2 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-xs font-medium text-white transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Add to Bag
                        </button>
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 text-sm">
              {specRows.map((row) => (
                <tr key={row.label} className="hover:bg-zinc-50/70 transition-colors">
                  <td className="p-4 sm:px-5 text-xs font-medium text-zinc-500 bg-[#F7F7F8]">
                    {row.label}
                  </td>
                  {compared.map((item, idx) => (
                    <td
                      key={`${row.label}-${item.id}-${idx}`}
                      className={`p-4 sm:px-5 border-l border-zinc-200 text-zinc-800 ${
                        row.mono ? 'font-mono-tech' : ''
                      }`}
                    >
                      {row.getValue(item)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
