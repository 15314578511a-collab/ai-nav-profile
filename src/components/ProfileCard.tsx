'use client';

import React, { useState, useEffect } from 'react';
import { UserProfile } from '@/data/siteData';

interface ProfileCardProps {
  profile: UserProfile;
}

const heroImages = [
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop", // Abstract Fluid
  "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=1000&auto=format&fit=crop", // 3D Render
  "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1000&auto=format&fit=crop", // Abstract AI
];

const ProfileCard: React.FC<ProfileCardProps> = ({ profile }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col md:flex-row gap-10 items-center w-full max-w-5xl mx-auto">
      {/* 左侧：个人资料卡片 */}
      <div className="relative group w-full max-w-[260px] flex flex-col items-center">
        <div className="absolute -inset-1 bg-gradient-to-br from-pink-500 via-purple-500 to-sky-500 rounded-[32px] blur-lg opacity-40 group-hover:opacity-70 transition duration-700"></div>
        <div className="relative backdrop-blur-2xl bg-white/10 border border-white/30 rounded-[32px] shadow-2xl p-3 w-full h-[220px] md:h-[260px] flex flex-col">
          <div className="relative w-full h-full rounded-[28px] overflow-hidden bg-black">
            {profile.avatar === 'css:designer-fluid' ? (
               <div className="w-full h-full relative overflow-hidden bg-[#0f172a]">
                 {/* 基础背景层 */}
                 <div className="absolute inset-0 bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20"></div>
                 
                 {/* 动态流体 Blob 1 - 蓝色 */}
                 <div className="absolute top-0 -left-4 w-48 h-48 bg-purple-400 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob"></div>
                 
                 {/* 动态流体 Blob 2 - 紫色 */}
                 <div className="absolute top-0 -right-4 w-48 h-48 bg-yellow-400 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-2000"></div>
                 
                 {/* 动态流体 Blob 3 - 粉色 */}
                 <div className="absolute -bottom-8 left-10 w-48 h-48 bg-pink-400 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-4000"></div>

                 {/* 玻璃质感前景 */}
                 <div className="absolute inset-0 backdrop-blur-[1px] bg-white/5"></div>
                 
                 {/* 噪点纹理 (模拟) */}
                 <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>
               </div>
            ) : profile.avatar === 'css:cyber-core' ? (
              <div className="w-full h-full relative overflow-hidden bg-gray-900">
                {/* 噪点 */}
                <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>
                
                {/* 网格 */}
                <div 
                  className="absolute inset-0 opacity-10" 
                  style={{
                    backgroundImage: `
                      linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
                    `,
                    backgroundSize: '20px 20px'
                  }}
                ></div>

                {/* 中心光晕 */}
                <div className="absolute inset-0 bg-radial-gradient from-purple-600/40 via-pink-500/10 to-transparent blur-2xl"></div>

                {/* 扫描线 */}
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-b from-cyan-300/50 to-transparent animate-scan"></div>

                {/* 故障核心 */}
                <div className="absolute-center w-24 h-24 animate-glitch">
                  <div className="absolute inset-0 bg-cyan-400 opacity-80" style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}></div>
                  <div className="absolute inset-0 bg-pink-500 opacity-80 animate-glitch-layer" style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}></div>
                  <div className="absolute inset-0 bg-yellow-300 opacity-80 animate-glitch-layer animation-delay-100" style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}></div>
                </div>
              </div>
            ) : profile.avatar.startsWith('css:') ? (
              <div className="w-full h-full relative overflow-hidden">
                <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 animate-spin-slow opacity-80 blur-xl"></div>
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black/50 to-transparent z-10"></div>
                <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 bg-blue-400 rounded-full mix-blend-overlay filter blur-2xl animate-pulse-slow"></div>
                <div className="absolute bottom-1/4 right-1/4 w-1/2 h-1/2 bg-yellow-400 rounded-full mix-blend-overlay filter blur-2xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
              </div>
            ) : (
              <img
                src={profile.avatar}
                alt={profile.name}
                className="w-full h-full object-cover"
              />
            )}
          </div>
        </div>
        <div className="mt-5 text-center space-y-2">
          <h1 className="text-2xl font-semibold text-white tracking-wide">
            {profile.name}
          </h1>
          <p className="text-sm text-white/70 max-w-xs mx-auto">
            {profile.bio}
          </p>
          <div className="flex gap-4 justify-center pt-2">
            {profile.socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 border border-white/10 hover:border-white/30 transition-all duration-300 group/icon"
                title={link.name}
              >
                <span className="text-lg opacity-70 group-hover/icon:opacity-100 group-hover/icon:scale-110 transition-transform">
                  {link.icon === 'github' ? '🐙' : link.icon === 'twitter' ? '🐦' : '🔗'}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* 右侧：动态视觉展示 */}
      <div className="hidden md:block md:w-2/3 h-[320px] relative">
        <div className="absolute inset-0 flex items-center justify-center">
          {/* 背景光效 */}
          <div className="absolute top-1/2 left-1/4 w-48 h-48 bg-blue-500 rounded-full mix-blend-screen filter blur-[80px] opacity-30 animate-pulse"></div>
          <div className="absolute top-1/3 left-1/2 w-64 h-64 bg-purple-500 rounded-full mix-blend-screen filter blur-[80px] opacity-30 animate-pulse delay-700"></div>
          <div className="absolute bottom-1/4 right-1/4 w-56 h-56 bg-pink-500 rounded-full mix-blend-screen filter blur-[80px] opacity-30 animate-pulse delay-1000"></div>
          
          {/* 动态图片展示 */}
          <div className="relative w-full h-full flex items-center justify-center animate-float">
            {heroImages.map((img, index) => (
              <div
                key={img}
                className={`absolute w-full h-full flex items-center justify-center transition-opacity duration-1000 ease-in-out ${
                  index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <img
                  src={img}
                  alt="Hero Visual"
                  className="max-w-full max-h-full object-contain drop-shadow-2xl rounded-2xl"
                  style={{ filter: 'drop-shadow(0 0 30px rgba(139, 92, 246, 0.2))' }}
                />
              </div>
            ))}
          </div>

          {/* 装饰线条 */}
          <div className="absolute inset-0 pointer-events-none opacity-20">
             <svg className="w-full h-full" viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
               <path d="M0 100 C100 50, 300 150, 400 100" stroke="url(#paint0_linear)" strokeWidth="1" strokeLinecap="round"/>
               <defs>
                 <linearGradient id="paint0_linear" x1="0" y1="100" x2="400" y2="100" gradientUnits="userSpaceOnUse">
                   <stop stopColor="#3B82F6" stopOpacity="0"/>
                   <stop offset="0.5" stopColor="#8B5CF6"/>
                   <stop offset="1" stopColor="#EC4899" stopOpacity="0"/>
                 </linearGradient>
               </defs>
             </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
