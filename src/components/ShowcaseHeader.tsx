import React from 'react';
import { ScreenId } from '../data/velloraData';

interface ShowcaseHeaderProps {
  activeView: 'board' | 'inspector';
  activeScreen: ScreenId;
  onSelectOverview: () => void;
  onSelectScreen: (screen: ScreenId) => void;
  onDownloadBoard: () => void;
  isExporting: boolean;
}

export const ShowcaseHeader: React.FC<ShowcaseHeaderProps> = ({
  activeView,
  activeScreen,
  onSelectOverview,
  onSelectScreen,
  onDownloadBoard,
  isExporting,
}) => {
  const navItems: { id: 'overview' | ScreenId; label: string }[] = [
    { id: 'overview', label: 'All Screens' },
    { id: 'home', label: 'Home Feed' },
    { id: 'create', label: 'Create Video' },
    { id: 'live', label: 'Live Stream' },
    { id: 'wallet', label: 'Wallet' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-purple-300/10 bg-[#0D0618]/92 backdrop-blur-md">
      <div className="max-w-[1440px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onSelectOverview();
          }}
          className="font-display text-xl font-extrabold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          VELLORA
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-purple-200/75">
          {navItems.map((item) => {
            const isActive =
              item.id === 'overview'
                ? activeView === 'board'
                : activeView === 'inspector' && activeScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  item.id === 'overview' ? onSelectOverview() : onSelectScreen(item.id)
                }
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#FACC15]'
                    : 'text-purple-200/75 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-1 h-[2px] rounded-full bg-[#FACC15]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onDownloadBoard}
            disabled={isExporting}
            className="px-4 py-2 rounded-lg bg-[#FACC15] hover:bg-[#FDE047] active:scale-[0.98] disabled:opacity-60 text-[#1A0B2E] text-xs font-bold transition-all whitespace-nowrap shrink-0"
          >
            {isExporting ? 'Rendering PNG...' : 'Download Mockup PNG'}
          </button>
        </div>
      </div>
    </header>
  );
};
