
import React from 'react';
import { FigureStyle } from '../types';
import { STYLE_OPTIONS } from '../constants';

interface StyleSelectorProps {
  selectedStyle: FigureStyle | null;
  onStyleSelect: (style: FigureStyle) => void;
}

const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedStyle, onStyleSelect }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
      {STYLE_OPTIONS.map((option) => (
        <button
          key={option.id}
          onClick={() => onStyleSelect(option.id)}
          className={`p-4 rounded-lg text-left transition-all duration-300 transform hover:-translate-y-1 ${
            selectedStyle === option.id
              ? 'bg-cyan-500/20 border-2 border-cyan-400 shadow-lg'
              : 'bg-gray-700/50 border-2 border-gray-600 hover:border-gray-500'
          }`}
        >
          <h3 className="font-bold text-white">{option.name}</h3>
          <p className="text-xs text-gray-400 mt-1">{option.description}</p>
        </button>
      ))}
    </div>
  );
};

export default StyleSelector;
