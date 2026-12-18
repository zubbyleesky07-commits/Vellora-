import React, { useState } from 'react';
import { Compass, Home, MessageCircle, Plus, User, Wifi, Battery } from 'lucide-react';
import { ScreenId } from '../../data/velloraData';

interface PhoneFrameProps {
  children: React.ReactNode;
  active?: boolean;
  compact?: boolean;
  onSelectFrame?: () => void;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  children,
  active = false,
  compact = false,
  onSelectFrame,
}) => {
  return (
    <div
      onClick={onSelectFrame}
      className={`relative mx-auto select-none transition-transform duration-200 ${
        compact ? 'w-[304px] h-[640px]' : 'w-[356px] h-[736px]'
      } rounded-[44px] p-[9px] bg-[#1E1038] border ${
        active
          ? 'border-[#FACC15] shadow-[0_24px_70px_-15px_rgba(250,204,21,0.28)]'
          : 'border-[#4C2889]/60 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.7)]'
      }`}
    >
      {/* Inner screen surface */}
      <div className="relative w-full h-full rounded-[35px] overflow-hidden bg-[#150829] text-white flex flex-col">
        {/* Top iOS-style status bar */}
        <div className="relative z-30 flex items-center justify-between px-6 pt-3 pb-1.5 text-[11px] font-semibold tracking-tight text-white/95 pointer-events-none">
          <span className="font-mono-num">9:41</span>
          {/* Dynamic island */}
          <div className="w-[82px] h-[22px] rounded-full bg-[#090312] border border-white/10" />
          <div className="flex items-center gap-1.5">
            <Wifi className="w-3.5 h-3.5" />
            <Battery className="w-4 h-4 fill-white/90" />
          </div>
        </div>

        {/* Screen body */}
        <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden">
          {children}
        </div>

        {/* Home indicator bar */}
        <div className="relative z-30 flex justify-center py-1.5 bg-[#120624]/90 pointer-events-none">
          <div className="w-28 h-1 rounded-full bg-white/30" />
        </div>
      </div>
    </div>
  );
};

interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  fallbackLabel?: string;
}

export const MediaImage: React.FC<MediaImageProps> = ({
  src,
  alt,
  className = '',
  style,
  fallbackLabel = 'Vellora Media',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#2B1055] via-[#1B0938] to-[#3B176E] text-white/80 p-4 text-center ${className}`}
        style={style}
      >
        <div className="w-10 h-10 rounded-xl bg-[#FACC15]/20 border border-[#FACC15]/40 flex items-center justify-center text-[#FACC15] font-bold text-sm mb-2">
          V
        </div>
        <span className="text-xs font-medium text-white/70">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      style={style}
    />
  );
};

export const CoinIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" />
    <circle cx="12" cy="12" r="7" stroke="#FEF08A" strokeWidth="1.2" strokeDasharray="2 1.5" />
    <path
      d="M9.2 8.8L12 15.2L14.8 8.8"
      stroke="#1A0B2E"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

interface BottomNavProps {
  activeTab: 'home' | 'discover' | 'create' | 'inbox' | 'profile';
  onNavigateScreen: (screen: ScreenId) => void;
  onSubNotice?: (label: string) => void;
}

export const VelloraBottomBar: React.FC<BottomNavProps> = ({
  activeTab,
  onNavigateScreen,
  onSubNotice,
}) => {
  return (
    <div className="relative z-30 h-[56px] px-2 bg-[#140729]/95 backdrop-blur-md border-t border-purple-400/15 grid grid-cols-5 items-center shrink-0">
      <button
        type="button"
        onClick={() => onNavigateScreen('home')}
        className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] transition-colors ${
          activeTab === 'home' ? 'text-[#FACC15]' : 'text-purple-200/70 hover:text-white'
        }`}
      >
        <Home className="w-[18px] h-[18px]" />
        <span className="text-[10px] font-semibold tracking-tight whitespace-nowrap">Home</span>
      </button>

      <button
        type="button"
        onClick={() => {
          if (onSubNotice) onSubNotice('Discover: Global Trends');
          else onNavigateScreen('live');
        }}
        className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] transition-colors ${
          activeTab === 'discover' ? 'text-[#FACC15]' : 'text-purple-200/70 hover:text-white'
        }`}
      >
        <Compass className="w-[18px] h-[18px]" />
        <span className="text-[10px] font-medium tracking-tight whitespace-nowrap">Discover</span>
      </button>

      {/* Big Yellow + Create Button */}
      <div className="flex items-center justify-center">
        <button
          type="button"
          onClick={() => onNavigateScreen('create')}
          aria-label="Create Video"
          className="w-[46px] h-[34px] rounded-xl bg-[#FACC15] hover:bg-[#FDE047] active:scale-95 text-[#1A0B2E] flex items-center justify-center shadow-[0_6px_18px_rgba(250,204,21,0.4)] transition-all"
        >
          <Plus className="w-5 h-5 stroke-[2.8]" />
        </button>
      </div>

      <button
        type="button"
        onClick={() => {
          if (onSubNotice) onSubNotice('Inbox: 3 New Creator Messages');
          else onNavigateScreen('live');
        }}
        className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[44px] transition-colors ${
          activeTab === 'inbox' ? 'text-[#FACC15]' : 'text-purple-200/70 hover:text-white'
        }`}
      >
        <MessageCircle className="w-[18px] h-[18px]" />
        <span className="text-[10px] font-medium tracking-tight whitespace-nowrap">Inbox</span>
      </button>

      <button
        type="button"
        onClick={() => onNavigateScreen('wallet')}
        className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] transition-colors ${
          activeTab === 'profile' ? 'text-[#FACC15]' : 'text-purple-200/70 hover:text-white'
        }`}
      >
        <User className="w-[18px] h-[18px]" />
        <span className="text-[10px] font-medium tracking-tight whitespace-nowrap">Wallet</span>
      </button>
    </div>
  );
};
