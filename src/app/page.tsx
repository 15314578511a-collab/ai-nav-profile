'use client';

import { useState, useMemo } from 'react';
import { userProfile, toolsList, achievements, projects, ToolCategory } from '@/data/siteData';
import ProfileCard from '@/components/ProfileCard';
import ToolGrid from '@/components/ToolGrid';
import ClassificationTabs from '@/components/ClassificationTabs';

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<ToolCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const inspirationItems = [
    {
      id: 1,
      title: 'Neon Skyline',
      image:
        'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 2,
      title: 'Cyber Street',
      image:
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 3,
      title: 'Dreamscape',
      image:
        'https://images.unsplash.com/photo-1500534314211-0a24cd03f2c0?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 4,
      title: 'Aurora City',
      image:
        'https://images.unsplash.com/photo-1526481280695-3c687fd543c0?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 5,
      title: 'Synthwave Night',
      image:
        'https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=600&q=80',
    },
  ];

  // 过滤工具
  const filteredTools = useMemo(() => {
    return toolsList.filter(tool => {
      const matchesCategory = activeCategory === 'All' || tool.category === activeCategory;
      const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          tool.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <main className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 overflow-hidden relative">
      {/* 背景装饰光晕 */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-6xl mx-auto space-y-12">
        {/* Profile Section */}
        <section>
          <ProfileCard profile={userProfile} />
        </section>

        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xs uppercase tracking-[0.25em] text-white/40">
                Achievements
              </span>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {achievements.map((item) => (
              <div
                key={item.id}
                className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/5 backdrop-blur-xl shadow-lg px-5 py-4 flex flex-col gap-1"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-purple-500/10 opacity-60 pointer-events-none"></div>
                <div className="relative flex items-baseline gap-1">
                  <span className="text-2xl font-semibold text-white">{item.value}</span>
                  {item.unit && (
                    <span className="text-xs text-white/50 uppercase tracking-widest">
                      {item.unit}
                    </span>
                  )}
                </div>
                <div className="relative">
                  <p className="text-sm text-white/80">{item.title}</p>
                  <p className="text-xs text-white/50 mt-1">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-[0.25em] text-white/40">
              Featured Works
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <a
                href={project.linkUrl}
                key={project.id}
                className="group relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden hover:bg-white/10 transition-all duration-500"
              >
                {/* Image Section */}
                <div className="relative h-48 w-full overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10"></div>
                  <img
                    src={project.coverUrl}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute top-4 left-4 z-20">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-medium tracking-wider uppercase border ${
                      project.type === 'Product' 
                        ? 'bg-blue-500/20 border-blue-400/30 text-blue-200' 
                        : 'bg-purple-500/20 border-purple-400/30 text-purple-200'
                    } backdrop-blur-md`}>
                      {project.type}
                    </span>
                  </div>
                </div>
                
                {/* Content Section */}
                <div className="p-6 relative">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-semibold text-white group-hover:text-blue-300 transition-colors">
                      {project.title}
                    </h3>
                    {project.stats && (
                      <span className="text-xs font-mono text-white/50 bg-white/5 px-2 py-1 rounded border border-white/5">
                        {project.stats}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-white/60 leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <div className="flex items-center gap-2 text-xs font-medium text-white/40 uppercase tracking-widest group-hover:text-white/80 transition-colors">
                    <span>View Project</span>
                    <svg className="w-3 h-3 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </a>
            ))}
          </div>
          
          {/* 添加作品引导 */}
          <div className="flex justify-center mt-4">
             <div className="group relative">
                <button className="flex items-center gap-2 px-6 py-2 rounded-full bg-white/5 border border-white/10 text-white/40 text-xs hover:bg-white/10 hover:text-white/70 transition-all cursor-help">
                  <span className="text-lg">+</span>
                  <span>如何添加新作品？</span>
                </button>
                
                {/* Tooltip */}
                <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-3 w-64 p-4 rounded-xl bg-gray-900/90 border border-white/10 backdrop-blur-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 text-center">
                   <p className="text-xs text-white/70 leading-relaxed">
                     本项目为静态站点。请在 <code className="text-blue-300 bg-white/10 px-1 py-0.5 rounded">src/data/siteData.ts</code> 文件中修改 <code className="text-purple-300">projects</code> 列表即可添加内容。
                   </p>
                   <div className="absolute left-1/2 -translate-x-1/2 top-full w-3 h-3 bg-gray-900/90 border-r border-b border-white/10 transform rotate-45 -mt-1.5"></div>
                </div>
             </div>
          </div>
        </section>

        {/* Tools Section */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
             {/* Classification Tabs */}
             <ClassificationTabs activeCategory={activeCategory} onSelect={setActiveCategory} />

            {/* Search Box */}
            <div className="relative w-full md:w-64">
              <input
                type="text"
                placeholder="Search tools..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-full px-5 py-2.5 pl-11 text-sm text-white placeholder-white/40 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-all backdrop-blur-sm"
              />
              <svg 
                className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40"
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          <div className="min-h-[360px]">
            <ToolGrid tools={filteredTools} />
            {filteredTools.length === 0 && (
              <div className="text-center text-white/40 py-20 flex flex-col items-center">
                <span className="text-4xl mb-4">🔍</span>
                <p>No tools found matching your criteria.</p>
              </div>
            )}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xs uppercase tracking-[0.25em] text-white/40">
                Inspiration Lab
              </span>
            </div>
          </div>
          <div className="relative">
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {inspirationItems.map((item) => (
                <div
                  key={item.id}
                  className="min-w-[180px] max-w-[220px] rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-md shadow-lg flex-shrink-0"
                >
                  <div className="h-28 w-full overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="px-3 py-2">
                    <p className="text-xs text-white/80 truncate">{item.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center pt-2">
            <button className="px-10 py-2 rounded-full text-xs tracking-[0.2em] uppercase bg-white/10 border border-white/20 text-white/80 hover:bg-white/15 hover:border-white/40 transition-all backdrop-blur-md">
              Randomize
            </button>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center text-white/20 text-xs py-8 border-t border-white/5 mt-12">
          <p>© {new Date().getFullYear()} {userProfile.name}. All rights reserved.</p>
        </footer>
      </div>
    </main>
  );
}
