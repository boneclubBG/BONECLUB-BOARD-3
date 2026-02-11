import React from 'react';
import Sidebar from '@/components/navigation/Sidebar';

export default function Layout({ children, currentPageName }) {
  return (
    <>
      <style>{`
        :root {
          --color-sidebar: rgba(15, 23, 42, 0.8);
          --color-teal-900: rgba(15, 23, 42, 0.9);
          --color-teal-800: rgba(30, 41, 59, 0.8);
          --color-teal-700: rgba(51, 65, 85, 0.6);
          --color-teal-600: #2a8a8a;
          --color-teal-500: #33a1a1;
          --color-orange-900: #5c2600;
          --color-orange-800: #8c3d00;
          --color-orange-700: #c45500;
          --color-orange-600: #e85d04;
          --color-orange-500: #f97316;
          --color-orange-400: #fb923c;
          --color-bone-900: #5c5649;
          --color-bone-800: #7a7366;
          --color-bone-700: #999080;
          --color-bone-600: #b0a793;
          --color-bone-500: #c7bea6;
          --color-bone-400: #d4ccb8;
          --color-bone-300: #e1dacb;
          --color-bone-200: #ebe6db;
          --color-bone-100: #f5f2eb;
          --color-tobacco-900: #1a0f00;
          --color-tobacco-800: #3d2408;
          --color-tobacco-700: #5c3a10;
          --color-tobacco-600: #7a5018;
          --color-tobacco-500: #996620;
          --color-tobacco-400: #b87c28;
        }

        .bg-sidebar {
          background-color: var(--color-sidebar);
        }

        .bg-main {
          background-color: #09090b;
        }
        
        .text-bone-100 { color: var(--color-bone-100); }
        .text-bone-200 { color: var(--color-bone-200); }
        .text-bone-300 { color: var(--color-bone-300); }
        .text-bone-400 { color: var(--color-bone-400); }
        .text-bone-500 { color: var(--color-bone-500); }
        
        .text-orange-400 { color: var(--color-orange-400); }
        .text-orange-500 { color: var(--color-orange-500); }
        .text-orange-600 { color: var(--color-orange-600); }
        
        .bg-orange-500 { background-color: var(--color-orange-500); }
        .bg-orange-600 { background-color: var(--color-orange-600); }
        .hover\\:bg-orange-600:hover { background-color: var(--color-orange-600); }
        
        .bg-teal-800 { background-color: var(--color-teal-800); }
        .bg-teal-700 { background-color: var(--color-teal-700); }
        
        .border-teal-700 { border-color: var(--color-teal-700); }
        
        .bg-orange-500\\/20 { background-color: rgba(249, 115, 22, 0.2); }
        
        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 0 15px rgba(255, 255, 255, 0.45);
          }
          50% {
            box-shadow: 0 0 25px rgba(255, 255, 255, 0.65);
          }
        }

        @keyframes icon-rotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(20deg); }
        }

        .animate-icon-rotate {
          animation: icon-rotate 0.3s ease-out forwards;
        }
        
        .animate-pulse-glow {
          animation: pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
      
      <div className="min-h-screen bg-main">
        <Sidebar currentPage={currentPageName} />

        {/*
          The sidebar is fixed-position and should NOT affect centering.
          Keep the main flow full-width so the board container can be centred in the browser viewport,
          while the expanded sub-nav overlays the board.
        */}
        <main className="min-h-screen flex">
          <div className="w-full min-h-screen flex items-center justify-center p-6 lg:p-10">
            {children}
          </div>
        </main>
      </div>
    </>
  );
}