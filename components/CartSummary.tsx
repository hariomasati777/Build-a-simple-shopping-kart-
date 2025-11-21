import React, { useState } from 'react';
import { CartItemType, ChefTip } from '../types';
import { ArrowRight, Sparkles, Loader2 } from 'lucide-react';
import { getChefSuggestion } from '../services/geminiService';

interface CartSummaryProps {
  cart: CartItemType[];
}

export const CartSummary: React.FC<CartSummaryProps> = ({ cart }) => {
  const [suggestion, setSuggestion] = useState<ChefTip | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleGetInsight = async () => {
    setIsLoading(true);
    setSuggestion(null);
    const tip = await getChefSuggestion(cart);
    setSuggestion(tip);
    setIsLoading(false);
  };

  return (
    <div className="border-t border-gray-100 bg-white p-6 space-y-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
      
      {/* AI Section */}
      {cart.length > 0 && (
        <div className="mb-4">
          {!suggestion && !isLoading && (
            <button
              onClick={handleGetInsight}
              className="w-full py-2 px-4 bg-gradient-to-r from-violet-100 to-indigo-100 text-indigo-700 rounded-lg text-sm font-medium flex items-center justify-center gap-2 hover:from-violet-200 hover:to-indigo-200 transition-colors"
            >
              <Sparkles size={16} className="text-indigo-600" />
              Ask AI Chef for a Tip
            </button>
          )}

          {isLoading && (
            <div className="flex items-center justify-center gap-2 text-sm text-indigo-600 py-2 bg-indigo-50 rounded-lg animate-pulse">
              <Loader2 size={16} className="animate-spin" />
              Consulting the chef...
            </div>
          )}

          {suggestion && (
            <div className="bg-gradient-to-br from-indigo-50 to-white border border-indigo-100 rounded-lg p-3 text-sm animate-in fade-in zoom-in-95 duration-300">
              <div className="flex items-center gap-2 mb-1 text-indigo-800 font-bold">
                <Sparkles size={14} />
                {suggestion.title}
              </div>
              <p className="text-indigo-900/80 leading-relaxed">{suggestion.suggestion}</p>
            </div>
          )}
        </div>
      )}

      {/* Totals */}
      <div className="space-y-2">
        <div className="flex justify-between text-gray-500">
          <span>Subtotal ({count} items)</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-gray-500">
          <span>Tax (8%)</span>
          <span>${(total * 0.08).toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-xl font-bold text-gray-900 pt-2 border-t border-dashed border-gray-200">
          <span>Total</span>
          <span>${(total * 1.08).toFixed(2)}</span>
        </div>
      </div>

      <button 
        disabled={cart.length === 0}
        className="w-full py-4 bg-gray-900 text-white rounded-xl font-bold text-lg hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 shadow-lg shadow-gray-200"
      >
        <span>Checkout</span>
        <ArrowRight size={20} />
      </button>
    </div>
  );
};
