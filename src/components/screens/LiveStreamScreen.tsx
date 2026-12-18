import React, { useState } from 'react';
import {
  Check,
  Crown,
  Eye,
  Gift,
  Heart,
  Radio,
  Send,
  Share2,
  X,
} from 'lucide-react';
import {
  GiftItem,
  ScreenId,
  VELLORA_ASSETS,
  VELLORA_GIFTS,
} from '../../data/velloraData';
import { CoinIcon, MediaImage } from './PhoneFrame';

interface LiveStreamScreenProps {
  coinBalance: number;
  onSendGift: (gift: GiftItem, recipientHandle: string) => boolean;
  onNavigateScreen: (screen: ScreenId) => void;
  externalGiftSheetOpen?: boolean;
  onToggleExternalGiftSheet?: (open: boolean) => void;
}

interface LiveComment {
  id: string;
  user: string;
  text: string;
  giftSymbol?: string;
}

const INITIAL_LIVE_COMMENTS: LiveComment[] = [
  { id: 'lc-1', user: '@tunde_ng', text: 'Lagos locked in! Drop that Amapiano transition' },
  { id: 'lc-2', user: '@chloe.ldn', text: 'Audio is super crisp from London!' },
  { id: 'lc-3', user: '@kofi.studio', text: 'Sent a Crown — keep going Maya!', giftSymbol: '👑' },
];

export const LiveStreamScreen: React.FC<LiveStreamScreenProps> = ({
  coinBalance,
  onSendGift,
  onNavigateScreen,
  externalGiftSheetOpen,
  onToggleExternalGiftSheet,
}) => {
  const [hostMode, setHostMode] = useState<'viewer' | 'host'>('viewer');
  const [followingHost, setFollowingHost] = useState(false);
  const [hostCoinsEarned, setHostCoinsEarned] = useState(18450);
  const [viewerCount, setViewerCount] = useState(14200);
  const [comments, setComments] = useState<LiveComment[]>(INITIAL_LIVE_COMMENTS);
  const [chatInput, setChatInput] = useState('');
  const [internalGiftOpen, setInternalGiftOpen] = useState(false);
  const [giftBanner, setGiftBanner] = useState<{
    sender: string;
    gift: GiftItem;
  } | null>({
    sender: '@kofi.studio',
    gift: VELLORA_GIFTS[3],
  });

  const giftSheetOpen = externalGiftSheetOpen ?? internalGiftOpen;
  const setGiftSheetOpen = (v: boolean) => {
    setInternalGiftOpen(v);
    onToggleExternalGiftSheet?.(v);
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;
    setComments((prev) => [
      ...prev.slice(-4),
      { id: `lc-${Date.now()}`, user: hostMode === 'host' ? '@dj.maya (Host)' : '@you', text: trimmed },
    ]);
    setChatInput('');
  };

  const handleSendLiveGift = (gift: GiftItem) => {
    const ok = onSendGift(gift, '@dj.maya');
    if (!ok) {
      setComments((prev) => [
        ...prev.slice(-4),
        { id: `lc-${Date.now()}`, user: 'Vellora', text: 'Not enough Coins — tap Wallet to top up!' },
      ]);
      return;
    }
    setHostCoinsEarned((c) => c + gift.coins);
    setGiftBanner({ sender: '@you', gift });
    setComments((prev) => [
      ...prev.slice(-4),
      {
        id: `lc-${Date.now()}`,
        user: '@you',
        text: `sent ${gift.name} (+${gift.coins} Coins)`,
        giftSymbol: gift.symbol,
      },
    ]);
    setGiftSheetOpen(false);
  };

  return (
    <div className="relative flex-1 flex flex-col bg-[#150829] overflow-hidden">
      {/* Full-bleed live video frame */}
      <MediaImage
        src={VELLORA_ASSETS.liveStream}
        alt="Vellora Live DJ Stream"
        fallbackLabel="Vellora Live Stage"
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.52]"
      />

      {/* Strong measured purple scrims to guarantee clean readability over video */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#130525]/95 via-[#130525]/65 to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-60 bg-gradient-to-t from-[#120522] via-[#120522]/85 to-transparent pointer-events-none" />

      {/* Top Host Bar */}
      <div className="relative z-20 px-3 pt-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0 bg-[#230E44]/90 backdrop-blur-md border border-purple-300/20 rounded-full pl-1 pr-2 py-1">
          <div className="w-7 h-7 rounded-full overflow-hidden border border-[#FACC15] shrink-0">
            <MediaImage
              src={VELLORA_ASSETS.avatarAmara}
              alt="DJ Maya"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <div className="text-[11px] font-bold text-white truncate">@dj.maya</div>
            <div className="flex items-center gap-1 text-[9.5px] text-purple-200/80 font-mono-num">
              <Eye className="w-2.5 h-2.5 text-[#FACC15]" />
              <span>{(viewerCount / 1000).toFixed(1)}K</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setFollowingHost((f) => !f)}
            className={`ml-1 px-2 py-0.5 rounded-full text-[10px] font-bold whitespace-nowrap transition-colors ${
              followingHost
                ? 'bg-purple-600 text-white'
                : 'bg-[#FACC15] text-[#1A0B2E]'
            }`}
          >
            {followingHost ? (
              <span className="inline-flex items-center gap-0.5">
                <Check className="w-2.5 h-2.5" /> Following
              </span>
            ) : (
              'Follow'
            )}
          </button>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-[#FACC15] text-[#1A0B2E] text-[10px] font-extrabold">
            <Radio className="w-3 h-3" />
            <span>LIVE</span>
          </div>
          <button
            type="button"
            onClick={() => onNavigateScreen('home')}
            aria-label="Exit live stream"
            className="w-7 h-7 rounded-full bg-[#230E44]/90 border border-white/15 flex items-center justify-center text-white/85 hover:text-[#FACC15]"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Host Earnings & Mode Switch Row */}
      <div className="relative z-20 px-3 pt-2 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onNavigateScreen('wallet')}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#1C0A38]/85 border border-[#FACC15]/35 text-[10.5px]"
        >
          <CoinIcon className="w-3.5 h-3.5" />
          <span className="font-mono-num font-bold text-[#FACC15]">
            {hostCoinsEarned.toLocaleString()}
          </span>
          <span className="text-purple-200/80">earned</span>
        </button>

        <div className="flex items-center p-0.5 rounded-full bg-[#1C0A38]/90 border border-purple-300/20 text-[10px]">
          <button
            type="button"
            onClick={() => setHostMode('viewer')}
            className={`px-2 py-0.5 rounded-full font-semibold transition-colors ${
              hostMode === 'viewer' ? 'bg-[#FACC15] text-[#1A0B2E]' : 'text-purple-200/75'
            }`}
          >
            Watch
          </button>
          <button
            type="button"
            onClick={() => setHostMode('host')}
            className={`px-2 py-0.5 rounded-full font-semibold transition-colors ${
              hostMode === 'host' ? 'bg-[#FACC15] text-[#1A0B2E]' : 'text-purple-200/75'
            }`}
          >
            Go Live
          </button>
        </div>
      </div>

      {/* Top Gifter / Animated Gift Celebration Banner */}
      <div className="relative z-20 px-3 mt-auto mb-2.5 space-y-2">
        {giftBanner && (
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-gradient-to-r from-[#3B186B]/95 to-[#240D46]/95 border border-[#FACC15]/60 shadow-lg">
            <span className="text-lg">{giftBanner.gift.symbol}</span>
            <div className="text-left">
              <div className="text-[10.5px] font-bold text-white">
                {giftBanner.sender} sent {giftBanner.gift.name}
              </div>
              <div className="flex items-center gap-1 text-[9.5px] font-mono-num text-[#FACC15] font-semibold">
                <Crown className="w-2.5 h-2.5" />
                <span>+{giftBanner.gift.coins.toLocaleString()} Coins to Host</span>
              </div>
            </div>
          </div>
        )}

        {/* Live Chat Stream */}
        <div className="space-y-1.5 max-h-[126px] overflow-y-auto phone-scroll pr-6">
          {comments.map((c) => (
            <div
              key={c.id}
              className="inline-block max-w-[92%] px-2.5 py-1 rounded-xl bg-[#1A0A33]/80 backdrop-blur-sm border border-purple-300/10 text-[11px] leading-snug"
            >
              <span className="font-bold text-[#FACC15] mr-1.5">{c.user}</span>
              <span className="text-white/95">{c.text}</span>
              {c.giftSymbol && <span className="ml-1">{c.giftSymbol}</span>}
            </div>
          ))}
        </div>

        {/* Live Bottom Interaction Row */}
        <div className="flex items-center gap-2 pt-1">
          <form onSubmit={handleSendChat} className="flex-1 flex items-center gap-1.5">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder={hostMode === 'host' ? 'Message your room...' : 'Comment live...'}
              className="w-full bg-[#241046]/90 text-white placeholder:text-purple-200/55 text-[11px] px-3 py-2 rounded-full border border-purple-300/20 focus:outline-none focus:border-[#FACC15]"
            />
            <button
              type="submit"
              aria-label="Send live comment"
              className="w-8 h-8 rounded-full bg-[#2E1459] hover:bg-[#3E1B78] text-[#FACC15] flex items-center justify-center shrink-0 border border-purple-300/20"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          {/* Yellow Gift CTA */}
          <button
            type="button"
            onClick={() => setGiftSheetOpen(true)}
            aria-label="Send live gift"
            className="w-10 h-10 rounded-full bg-[#FACC15] hover:bg-[#FDE047] text-[#1A0B2E] flex items-center justify-center shadow-[0_6px_18px_rgba(250,204,21,0.45)] shrink-0 active:scale-95 transition-transform"
          >
            <Gift className="w-5 h-5 stroke-[2.2]" />
          </button>

          <button
            type="button"
            onClick={() => setViewerCount((v) => v + 120)}
            aria-label="Send live heart"
            className="w-9 h-9 rounded-full bg-[#241046]/90 border border-purple-300/20 text-[#FACC15] flex items-center justify-center shrink-0 active:scale-110 transition-transform"
          >
            <Heart className="w-4 h-4 fill-[#FACC15]" />
          </button>

          <button
            type="button"
            onClick={() =>
              setComments((prev) => [
                ...prev.slice(-4),
                { id: `lc-${Date.now()}`, user: 'Vellora', text: 'Live stream invite link copied!' },
              ])
            }
            aria-label="Share live"
            className="w-9 h-9 rounded-full bg-[#241046]/90 border border-purple-300/20 text-white flex items-center justify-center shrink-0"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Live Gift Drawer */}
      {giftSheetOpen && (
        <div className="absolute inset-x-0 bottom-0 z-30 bg-[#1B0B36]/98 backdrop-blur-lg border-t border-[#FACC15]/35 rounded-t-3xl p-3.5">
          <div className="flex items-center justify-between mb-2.5">
            <div>
              <h4 className="text-[12.5px] font-bold text-white">Send Live Gift to @dj.maya</h4>
              <p className="text-[10px] text-purple-200/75">
                Instant Coin boost · Creator earns cash in Wallet
              </p>
            </div>
            <button
              type="button"
              onClick={() => setGiftSheetOpen(false)}
              className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-white/80"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2 mb-3">
            {VELLORA_GIFTS.map((gift) => (
              <button
                key={gift.id}
                type="button"
                onClick={() => handleSendLiveGift(gift)}
                className="flex flex-col items-center py-2 px-1.5 rounded-2xl bg-[#29124E] hover:bg-[#381A6B] border border-purple-300/15 hover:border-[#FACC15] transition-all active:scale-95"
              >
                <span className="text-xl mb-0.5">{gift.symbol}</span>
                <span className="text-[11px] font-semibold text-white">{gift.name}</span>
                <span className="flex items-center gap-1 font-mono-num text-[10px] font-bold text-[#FACC15]">
                  <CoinIcon className="w-2.5 h-2.5" />
                  {gift.coins.toLocaleString()}
                </span>
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/10">
            <div className="flex items-center gap-1.5 text-[11px]">
              <CoinIcon className="w-3.5 h-3.5" />
              <span className="font-mono-num font-bold text-[#FACC15]">
                {coinBalance.toLocaleString()}
              </span>
              <span className="text-purple-200/70">Coins</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setGiftSheetOpen(false);
                onNavigateScreen('wallet');
              }}
              className="px-3 py-1.5 rounded-xl bg-[#FACC15] text-[#1A0B2E] text-[11px] font-bold"
            >
              Top Up Coins
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
