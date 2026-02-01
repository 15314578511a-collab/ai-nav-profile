import React from 'react';
import { Tool } from '@/data/siteData';

interface ToolGridProps {
  tools: Tool[];
}

const ToolGrid: React.FC<ToolGridProps> = ({ tools }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {tools.map((tool) => (
        <a
          key={tool.name}
          href={tool.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative block h-full"
        >
          {/* 悬停光晕 */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl opacity-0 group-hover:opacity-30 blur transition duration-500"></div>
          
          <div className="relative h-full backdrop-blur-md bg-white/5 border border-white/10 hover:bg-white/10 p-5 rounded-xl transition-all duration-300 flex flex-col items-start gap-4 hover:-translate-y-1">
            <div className="flex items-center justify-between w-full">
              <span className="text-3xl filter drop-shadow-lg">{tool.icon || '🛠️'}</span>
              <div className="opacity-0 group-hover:opacity-100 transition-opacity text-white/50 text-xs border border-white/20 rounded-full px-2 py-0.5">
                Visit
              </div>
            </div>
            
            <div>
              <h3 className="font-bold text-lg text-white mb-1 tracking-wide group-hover:text-blue-300 transition-colors">
                {tool.name}
              </h3>
              <p className="text-gray-400 text-xs leading-relaxed line-clamp-2">
                {tool.description}
              </p>
            </div>
            
            {/* 底部 Tags，只显示前两个 */}
            <div className="flex gap-2 mt-auto pt-2">
              {tool.tags.slice(0, 2).map((tag) => (
                <span 
                  key={tag}
                  className="px-1.5 py-0.5 bg-white/5 text-gray-400 text-[10px] rounded border border-white/5"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </a>
      ))}
    </div>
  );
};

export default ToolGrid;
