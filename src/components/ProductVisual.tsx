import { useState } from 'react';
import { Smartphone, Tablet, Laptop, Headphones, Cpu } from 'lucide-react';
import type { Product, ProductCategory, VectorRenderType } from '../data/products';

interface ProductVisualProps {
  product: Pick<Product, 'name' | 'category' | 'image' | 'vectorRender'>;
  accentHex?: string;
  className?: string;
}

function CategoryFallbackIcon({ category }: { category: ProductCategory }) {
  switch (category) {
    case 'Smartphones':
      return <Smartphone className="w-8 h-8 text-zinc-400" strokeWidth={1.5} />;
    case 'Tablets':
      return <Tablet className="w-8 h-8 text-zinc-400" strokeWidth={1.5} />;
    case 'Laptops':
      return <Laptop className="w-8 h-8 text-zinc-400" strokeWidth={1.5} />;
    case 'Audio':
      return <Headphones className="w-8 h-8 text-zinc-400" strokeWidth={1.5} />;
    default:
      return <Cpu className="w-8 h-8 text-zinc-400" strokeWidth={1.5} />;
  }
}

function HardwareVectorIllustration({
  type,
  accentHex = '#2F3136',
}: {
  type: VectorRenderType;
  accentHex?: string;
}) {
  if (type === 'compact_tablet') {
    return (
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full"
        role="img"
        aria-label="Compact tablet studio illustration"
      >
        <defs>
          <linearGradient id="tabletScreen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="55%" stopColor="#0F172A" />
            <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.65" />
          </linearGradient>
          <filter id="softShadow" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#18181B" floodOpacity="0.14" />
          </filter>
        </defs>
        <rect width="400" height="300" fill="#EFEFF2" />
        <ellipse cx="200" cy="242" rx="115" ry="12" fill="#D4D4D8" opacity="0.55" />
        <g filter="url(#softShadow)">
          <rect x="86" y="42" width="228" height="176" rx="16" fill={accentHex} />
          <rect x="90" y="46" width="220" height="168" rx="13" fill="#09090B" />
          <rect x="97" y="53" width="206" height="154" rx="8" fill="url(#tabletScreen)" />
          <circle cx="200" cy="49.5" r="1.8" fill="#3F3F46" />
          <path d="M126 175 L175 118 L215 148 L268 88" stroke="#60A5FA" strokeWidth="1.5" fill="none" opacity="0.6" />
          <rect x="115" y="72" width="54" height="6" rx="3" fill="#E2E8F0" opacity="0.28" />
          <rect x="115" y="84" width="32" height="4" rx="2" fill="#94A3B8" opacity="0.3" />
        </g>
        <g transform="translate(96, 224)">
          <rect x="0" y="0" width="142" height="8" rx="4" fill="#D4D4D8" stroke="#A1A1AA" strokeWidth="0.75" />
          <polygon points="142,1.5 152,4 142,6.5" fill="#52525B" />
        </g>
      </svg>
    );
  }

  if (type === 'smartphone_lite') {
    return (
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full"
        role="img"
        aria-label="Compact smartphone studio illustration"
      >
        <defs>
          <linearGradient id="phoneDisplay" x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#18181B" />
            <stop offset="60%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.45" />
          </linearGradient>
          <filter id="phoneShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="16" stdDeviation="12" floodColor="#18181B" floodOpacity="0.16" />
          </filter>
        </defs>
        <rect width="400" height="300" fill="#EFEFF2" />
        <ellipse cx="200" cy="252" rx="88" ry="10" fill="#D4D4D8" opacity="0.55" />
        <g filter="url(#phoneShadow)">
          <rect x="148" y="34" width="104" height="208" rx="20" fill={accentHex} stroke="#A1A1AA" strokeWidth="1" />
          <rect x="152" y="38" width="96" height="200" rx="17" fill="#09090B" />
          <rect x="156" y="42" width="88" height="192" rx="14" fill="url(#phoneDisplay)" />
          <rect x="186" y="49" width="28" height="7" rx="3.5" fill="#09090B" />
          <circle cx="200" cy="138" r="24" stroke="#60A5FA" strokeWidth="1" fill="none" opacity="0.45" />
          <circle cx="200" cy="138" r="14" stroke="#93C5FD" strokeWidth="1" fill="none" opacity="0.3" />
          <rect x="184" y="226" width="32" height="3" rx="1.5" fill="#E4E4E7" opacity="0.45" />
        </g>
      </svg>
    );
  }

  if (type === 'studio_buds') {
    return (
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full"
        role="img"
        aria-label="Wireless studio earbuds studio illustration"
      >
        <defs>
          <filter id="budsShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="12" stdDeviation="10" floodColor="#18181B" floodOpacity="0.15" />
          </filter>
        </defs>
        <rect width="400" height="300" fill="#EFEFF2" />
        <ellipse cx="200" cy="236" rx="108" ry="11" fill="#D4D4D8" opacity="0.55" />
        <g filter="url(#budsShadow)">
          <rect x="145" y="76" width="110" height="132" rx="28" fill={accentHex} stroke="#A1A1AA" strokeWidth="1" />
          <line x1="145" y1="118" x2="255" y2="118" stroke="#71717A" strokeWidth="1.2" opacity="0.55" />
          <rect x="188" y="114" width="24" height="4" rx="2" fill="#D4D4D8" opacity="0.7" />
          <circle cx="200" cy="144" r="2.2" fill="#3B82F6" />
        </g>
        <g filter="url(#budsShadow)" transform="translate(-44, 24)">
          <circle cx="155" cy="145" r="16" fill={accentHex} stroke="#A1A1AA" strokeWidth="0.9" />
          <rect x="149" y="156" width="9" height="34" rx="4.5" fill={accentHex} />
          <circle cx="143" cy="145" r="7" fill="#3F3F46" />
        </g>
        <g filter="url(#budsShadow)" transform="translate(44, 24)">
          <circle cx="245" cy="145" r="16" fill={accentHex} stroke="#A1A1AA" strokeWidth="0.9" />
          <rect x="242" y="156" width="9" height="34" rx="4.5" fill={accentHex} />
          <circle cx="257" cy="145" r="7" fill="#3F3F46" />
        </g>
      </svg>
    );
  }

  // gan_dock
  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full h-full"
      role="img"
      aria-label="140W GaN charging station illustration"
    >
      <defs>
        <filter id="dockShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="14" stdDeviation="11" floodColor="#18181B" floodOpacity="0.16" />
        </filter>
      </defs>
      <rect width="400" height="300" fill="#EFEFF2" />
      <ellipse cx="200" cy="232" rx="115" ry="12" fill="#D4D4D8" opacity="0.55" />
      <g filter="url(#dockShadow)">
        <rect x="118" y="88" width="164" height="120" rx="16" fill={accentHex} stroke="#A1A1AA" strokeWidth="1" />
        <rect x="130" y="100" width="140" height="96" rx="10" fill="#18181B" />
        {/* 3 USB-C Ports + 1 USB-A */}
        <rect x="150" y="132" width="18" height="7" rx="3.5" fill="#52525B" stroke="#A1A1AA" strokeWidth="0.8" />
        <rect x="180" y="132" width="18" height="7" rx="3.5" fill="#52525B" stroke="#A1A1AA" strokeWidth="0.8" />
        <rect x="210" y="132" width="18" height="7" rx="3.5" fill="#52525B" stroke="#A1A1AA" strokeWidth="0.8" />
        <rect x="240" y="129" width="14" height="13" rx="2" fill="#3F3F46" stroke="#A1A1AA" strokeWidth="0.8" />
        <rect x="150" y="158" width="44" height="14" rx="3" fill="#09090B" stroke="#27272A" />
        <text x="172" y="168.5" textAnchor="middle" fill="#60A5FA" fontSize="8" fontFamily="monospace">
          140W
        </text>
      </g>
    </svg>
  );
}

export function ProductVisual({ product, accentHex, className = '' }: ProductVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (product.image && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-[#EFEFF2] ${className}`}>
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  if (product.vectorRender) {
    return (
      <div className={`relative overflow-hidden bg-[#EFEFF2] ${className}`}>
        <HardwareVectorIllustration type={product.vectorRender} accentHex={accentHex} />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#EFEFF2] to-[#E4E4E7] flex flex-col items-center justify-center p-6 text-center ${className}`}
    >
      <CategoryFallbackIcon category={product.category} />
      <span className="mt-3 text-xs font-medium text-zinc-500">{product.name}</span>
    </div>
  );
}
