
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
            <h1 className="text-xl font-bold tracking-tight">SkyGuide 航迷指南</h1>
          </div>
          <nav className="hidden md:flex space-x-6 text-sm font-medium">
            <a href="#" className="hover:text-blue-400 transition-colors">機型探索</a>
            <a href="#" className="hover:text-blue-400 transition-colors">辨識技巧</a>
            <a href="#" className="hover:text-blue-400 transition-colors">關於我們</a>
          </nav>
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-slate-100 border-t border-slate-200 py-8 mt-12">
        <div className="container mx-auto px-4 text-center text-slate-500 text-sm">
          <p>© 2024 SkyGuide. 探索藍天的奧祕。</p>
          <p className="mt-2 text-xs">資料由 AI 生成，僅供教育參考，實際規格請以製造商公佈為準。</p>
        </div>
      </footer>
    </div>
  );
};
