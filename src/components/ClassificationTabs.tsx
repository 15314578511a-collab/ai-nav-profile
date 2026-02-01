import React from 'react';
import { ToolCategory } from '../data/siteData';

interface ClassificationTabsProps {
  activeCategory: ToolCategory | 'All';
  onSelect: (category: ToolCategory | 'All') => void;
}

const CATEGORIES: { value: ToolCategory | 'All'; label: string }[] = [
  { value: 'All', label: 'ALL TOOLS' },
  { value: 'Text', label: 'TEXT GENERATION' },
  { value: 'Image', label: 'IMAGE CREATION' },
  { value: 'Video', label: 'VIDEO EDITING' },
  { value: 'Efficiency', label: 'EFFICIENCY AIDS' },
];

const ClassificationTabs: React.FC<ClassificationTabsProps> = ({ activeCategory, onSelect }) => {
  return (
    <div className="flex flex-wrap gap-3 mb-8">
      {CATEGORIES.map((category) => (
        <button
          key={category.value}
          onClick={() => onSelect(category.value)}
          className={`
            relative px-6 py-2.5 rounded-full text-sm font-medium tracking-wider transition-all duration-300
            border backdrop-blur-md
            ${
              activeCategory === category.value
                ? 'bg-white/20 border-white/40 text-white shadow-[0_0_15px_rgba(255,255,255,0.3)]'
                : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10 hover:border-white/20 hover:text-white/90'
            }
          `}
        >
          {/* Active indicator dot */}
          {activeCategory === category.value && (
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-white rounded-full shadow-[0_0_5px_rgba(255,255,255,0.8)]"></span>
          )}
          {category.label}
        </button>
      ))}
    </div>
  );
};

export default ClassificationTabs;
