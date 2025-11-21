import React from 'react';
import { Product } from '../types';
import { Plus } from 'lucide-react';

interface ProductListProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
}

export const ProductList: React.FC<ProductListProps> = ({ products, onAddToCart }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4 sm:p-6 pb-24">
      {products.map((product) => (
        <div 
          key={product.id} 
          className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col"
        >
          <div className="relative h-48 w-full overflow-hidden">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-semibold uppercase tracking-wider text-gray-700">
              {product.category}
            </div>
          </div>
          
          <div className="p-5 flex flex-col flex-grow">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-lg text-gray-900 leading-tight">{product.name}</h3>
              <span className="font-bold text-indigo-600">${product.price.toFixed(2)}</span>
            </div>
            <p className="text-gray-500 text-sm mb-6 line-clamp-2 flex-grow">{product.description}</p>
            
            <button
              onClick={() => onAddToCart(product)}
              className="w-full mt-auto flex items-center justify-center gap-2 py-3 rounded-xl bg-gray-50 text-gray-900 font-medium hover:bg-indigo-600 hover:text-white transition-colors duration-200 active:scale-[0.98]"
            >
              <Plus size={18} />
              Add to Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
