'use client';

import { useState } from 'react';
import { Tag, X } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';

export default function PromoInput() {
  const { promo, applyPromo, removePromo } = useCartStore();
  const [input, setInput] = useState('');
  const [message, setMessage] = useState<{ text: string; ok: boolean } | null>(null);

  const handleApply = () => {
    if (!input.trim()) return;
    const result = applyPromo(input);
    setMessage({ text: result.message, ok: result.ok });
    if (result.ok) setInput('');
  };

  if (promo) {
    return (
      <div className="flex items-center justify-between bg-secondary-50 border border-secondary-200 rounded-lg px-3 py-2">
        <div className="flex items-center gap-2 text-sm">
          <Tag size={14} className="text-secondary-600" />
          <span className="font-medium text-secondary-700">{promo.code}</span>
          <span className="text-secondary-600">— {promo.label}</span>
        </div>
        <button onClick={removePromo} className="text-secondary-400 hover:text-secondary-600 transition-colors">
          <X size={14} />
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Промокод"
          value={input}
          onChange={(e) => { setInput(e.target.value); setMessage(null); }}
          onKeyDown={(e) => e.key === 'Enter' && handleApply()}
          className="input-field text-sm flex-1"
        />
        <button
          onClick={handleApply}
          className="px-4 py-2 bg-primary-500 text-white rounded-lg text-sm font-medium hover:bg-primary-600 transition-colors"
        >
          Применить
        </button>
      </div>
      {message && (
        <p className={`text-xs mt-1 ${message.ok ? 'text-secondary-600' : 'text-red-500'}`}>
          {message.text}
        </p>
      )}
    </div>
  );
}
