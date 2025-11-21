import React from 'react';
import { CartItemType } from '../types';
import { Trash2, Plus, Minus } from 'lucide-react';

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (id: number, delta: number) => void;
  onRemove: (id: number) => void;
}

export const CartItem: React.FC<CartItemProps> = ({ item, onUpdateQuantity, onRemove }) => {
  return (
    <div className="flex gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-sm animate-in slide-in-from-right-5 fade-in duration-300">
      <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg border border-gray-200">
        <img 
          src={item.image} 
          alt={item.name} 
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between">
        <div className="flex justify-between">
          <h4 className="font-medium text-gray-900 line-clamp-1">{item.name}</h4>
          <p className="font-semibold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
        </div>
        <p className="text-sm text-gray-500">${item.price.toFixed(2)} each</p>

        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1">
            <button 
              onClick={() => onUpdateQuantity(item.id, -1)}
              className="p-1 hover:bg-white hover:shadow-sm rounded-md transition-all text-gray-600 disabled:opacity-50"
              disabled={item.quantity <= 1}
              aria-label="Decrease quantity"
            >
              <Minus size={14} />
            </button>
            <span className="text-sm font-semibold w-4 text-center">{item.quantity}</span>
            <button 
              onClick={() => onUpdateQuantity(item.id, 1)}
              className="p-1 hover:bg-white hover:shadow-sm rounded-md transition-all text-gray-600"
              aria-label="Increase quantity"
            >
              <Plus size={14} />
            </button>
          </div>

          <button 
            onClick={() => onRemove(item.id)}
            className="text-red-500 p-2 hover:bg-red-50 rounded-lg transition-colors text-sm font-medium flex items-center gap-1"
            aria-label="Remove item"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
