import React, { useState } from 'react';
import {
  Bookmark,
  Check,
  Gift,
  Heart,
  MessageSquare,
  Music2,
  Pause,
  Play,
  Plus,
  Send,
  Share2,
  X,
} from 'lucide-react';
import {
  GiftItem,
  ScreenId,
  VELLORA_GIFTS,
  VideoPost,
} from '../../data/velloraData';
import { CoinIcon, MediaImage, VelloraBottomBar } from './PhoneFrame';

interface HomeFeedScreenProps {
  videos: VideoPost[];
  coinBalance: number;
  onSendGift: (gift: GiftItem, recipientHandle: string) => boolean;
  onNavigateScreen: (screen: ScreenId) => void;
  externalGiftDrawerOpen?: boolean;
  onToggleExternalGiftDrawer?: (open: boolean) => void;
}

export const HomeFeedScreen: React.FC<HomeFeedScreenProps> = ({
  videos,
  coinBalance,
  onSendGift,
  onNavigateScreen,
  externalGiftDrawerOpen,
  onToggleExternalGiftDrawer,
}) => {
  const [activeTab, setActiveTab] = useState<'Following' | 'For You' | 'Live'>('For You');
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({ 'vid-1': true });
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const [followedHandles, setFollowedHandles] = useState<Record<string, boolean>>({});
  const [isPlaying, setIsPlaying] = useState(true);
  const [internalGiftOpen, setInternalGiftOpen] = useState(false);
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [localComments, setLocalComments] = useState<Record<string, VideoPost['comments']>>({});
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const giftOpen = externalGiftDrawerOpen ?? internalGiftOpen;
  const setGiftOpen = (v: boolean) => {
    setInternalGiftOpen(v);
    onToggleExternalGiftDrawer?.(v);
  };

  const currentVideo =
    videos.find((v) => v.feedTab === activeTab) || videos[0];

  const isLiked = !!likedIds[currentVideo.id];
  const isSaved = !!savedIds[currentVideo.id];
  const isFollowed = !!followedHandles[currentVideo.handle];
  const displayLikes = currentVideo.likes + (isLiked ? 1 : 0);
  const commentsList = localComments[currentVideo.id] ?? currentVideo.comments;

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const handleGiftClick = (gift: GiftItem) => {
    const ok = onSendGift(gift, currentVideo.handle);
    if (ok) {
      showToast(`Sent ${gift.symbol} ${gift.name} (-${gift.coins} Coins)`);
      setGiftOpen(false);
    } else {
      showToast('Low Coins! Tap Wallet to top up');
    }
  };

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newComment.trim();
    if (!trimmed) return;
    const added = {
      id: `local-${Date.now()}`,
      user: '@you',
      text: trimmed,
      time: 'Just now',
    };
    setLocalComments((prev) => ({
      ...prev,
      [currentVideo.id]: [added, ...(prev[currentVideo.id] ?? currentVideo.comments)],
    }));
    setNewComment('');
  };

  const formatCompact = (n: number) => {
    if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
    return String(n);
  };

  return (
    <div className="relative flex-1 flex flex-col bg-[#150829] overflow-hidden">
      {/* Full-bleed vertical video canvas */}
      <div
        className="relative flex-1 overflow-hidden cursor-pointer"
        onClick={() => setIsPlaying((p) => !p)}
      >
        <MediaImage
          src={currentVideo.image}
          alt={currentVideo.caption}
          fallbackLabel={currentVideo.displayName}
          className={`w-full h-full object-cover object-center transition-transform duration-500 ${
            currentVideo.feedTab === 'Live'
              ? isPlaying
                ? 'scale-[1.52]'
                : 'scale-[1.55] brightness-75'
              : isPlaying
                ? 'scale-100'
                : 'scale-[1.02] brightness-75'
          }`}
        />

        {/* Top gradient scrim */}
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#130624]/85 via-[#130624]/35 to-transparent pointer-events-none" />

        {/* Bottom gradient scrim */}
        <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#120522] via-[#120522]/70 to-transparent pointer-events-none" />

        {/* Paused play indicator */}
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-14 h-14 rounded-full bg-[#1A0B2E]/75 border border-[#FACC15]/50 backdrop-blur-sm flex items-center justify-center text-[#FACC15]">
              <Play className="w-6 h-6 fill-[#FACC15] ml-0.5" />
            </div>
          </div>
        )}

        {/* Top Feed Navigation: Following · For You · Live + Coin Balance */}
        <div
          className="absolute top-2 left-0 right-0 z-20 px-3 flex items-center justify-between gap-2"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-3">
            {(['Following', 'For You', 'Live'] as const).map((tab) => {
              const selected = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    if (tab === 'Live') {
                      setActiveTab('Live');
                    } else {
                      setActiveTab(tab);
                    }
                  }}
                  className={`relative py-1 text-[12px] font-semibold whitespace-nowrap transition-colors ${
                    selected ? 'text-[#FACC15]' : 'text-white/75 hover:text-white'
                  }`}
                >
                  {tab}
                  {selected && (
                    <span className="absolute left-1/2 -translate-x-1/2 -bottom-0.5 w-5 h-[2.5px] rounded-full bg-[#FACC15]" />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onNavigateScreen('wallet')}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#241045]/90 border border-[#FACC15]/40 hover:border-[#FACC15] transition-colors shrink-0"
          >
            <CoinIcon className="w-3.5 h-3.5" />
            <span className="font-mono-num text-[11px] font-bold text-[#FACC15]">
              {coinBalance.toLocaleString()}
            </span>
          </button>
        </div>

        {/* Floating gift / action toast */}
        {toastMsg && (
          <div className="absolute top-14 left-3 right-3 z-30 flex justify-center pointer-events-none">
            <div className="animate-gift-toast px-3 py-1.5 rounded-xl bg-[#271047]/95 border border-[#FACC15]/60 text-[11px] font-semibold text-[#FACC15] shadow-lg">
              {toastMsg}
            </div>
          </div>
        )}

        {/* Right Side Action Rail */}
        <div
          className="absolute right-2.5 bottom-4 z-20 flex flex-col items-center gap-3"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Creator Avatar + Follow */}
          <div className="relative mb-1">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#FACC15] bg-[#2D1259]">
              <MediaImage
                src={currentVideo.avatar}
                alt={currentVideo.displayName}
                className="w-full h-full object-cover"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                setFollowedHandles((prev) => ({
                  ...prev,
                  [currentVideo.handle]: !prev[currentVideo.handle],
                }));
                showToast(isFollowed ? `Unfollowed ${currentVideo.handle}` : `Following ${currentVideo.handle}`);
              }}
              aria-label="Follow creator"
              className={`absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full flex items-center justify-center border border-[#150829] transition-colors ${
                isFollowed ? 'bg-purple-600 text-white' : 'bg-[#FACC15] text-[#1A0B2E]'
              }`}
            >
              {isFollowed ? <Check className="w-3 h-3 stroke-[3]" /> : <Plus className="w-3 h-3 stroke-[3]" />}
            </button>
          </div>

          {/* Like Heart */}
          <button
            type="button"
            onClick={() =>
              setLikedIds((prev) => ({ ...prev, [currentVideo.id]: !prev[currentVideo.id] }))
            }
            className="flex flex-col items-center gap-0.5 min-w-[40px]"
          >
            <div className="w-9 h-9 rounded-full bg-[#1C0B38]/65 backdrop-blur-sm flex items-center justify-center">
              <Heart
                className={`w-5 h-5 transition-transform active:scale-125 ${
                  isLiked ? 'fill-[#FACC15] text-[#FACC15]' : 'text-white'
                }`}
              />
            </div>
            <span className="font-mono-num text-[10px] font-semibold text-white/95">
              {formatCompact(displayLikes)}
            </span>
          </button>

          {/* Comment */}
          <button
            type="button"
            onClick={() => {
              setGiftOpen(false);
              setCommentsOpen(true);
            }}
            className="flex flex-col items-center gap-0.5 min-w-[40px]"
          >
            <div className="w-9 h-9 rounded-full bg-[#1C0B38]/65 backdrop-blur-sm flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-white" />
            </div>
            <span className="font-mono-num text-[10px] font-semibold text-white/95">
              {commentsList.length}
            </span>
          </button>

          {/* Yellow Gift CTA */}
          <button
            type="button"
            onClick={() => {
              setCommentsOpen(false);
              setGiftOpen(true);
            }}
            className="flex flex-col items-center gap-0.5 min-w-[40px]"
          >
            <div className="w-10 h-10 rounded-full bg-[#FACC15] hover:bg-[#FDE047] text-[#1A0B2E] flex items-center justify-center shadow-[0_6px_16px_rgba(250,204,21,0.45)] transition-transform active:scale-95">
              <Gift className="w-5 h-5 stroke-[2.2]" />
            </div>
            <span className="text-[10px] font-bold text-[#FACC15]">Gift</span>
          </button>

          {/* Save */}
          <button
            type="button"
            onClick={() => {
              setSavedIds((prev) => ({ ...prev, [currentVideo.id]: !prev[currentVideo.id] }));
              showToast(isSaved ? 'Removed from Saved' : 'Saved to Profile');
            }}
            className="flex flex-col items-center gap-0.5 min-w-[40px]"
          >
            <div className="w-9 h-9 rounded-full bg-[#1C0B38]/65 backdrop-blur-sm flex items-center justify-center">
              <Bookmark
                className={`w-[18px] h-[18px] ${
                  isSaved ? 'fill-[#FACC15] text-[#FACC15]' : 'text-white'
                }`}
              />
            </div>
            <span className="font-mono-num text-[10px] font-semibold text-white/90">
              {formatCompact(currentVideo.saves + (isSaved ? 1 : 0))}
            </span>
          </button>

          {/* Share */}
          <button
            type="button"
            onClick={() => showToast('Link copied for global share')}
            className="flex flex-col items-center gap-0.5 min-w-[40px]"
          >
            <div className="w-9 h-9 rounded-full bg-[#1C0B38]/65 backdrop-blur-sm flex items-center justify-center">
              <Share2 className="w-[18px] h-[18px] text-white" />
            </div>
            <span className="font-mono-num text-[10px] font-semibold text-white/90">
              {formatCompact(currentVideo.shares)}
            </span>
          </button>
        </div>

        {/* Bottom Left Video Details */}
        <div
          className="absolute left-3 right-16 bottom-4 z-20 text-left space-y-1.5"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-2">
            <span className="text-[13px] font-bold text-white tracking-tight">
              {currentVideo.handle}
            </span>
            <span className="text-[10px] text-[#FACC15] font-medium">
              · {currentVideo.country}
            </span>
          </div>

          <p className="text-[11.5px] leading-snug text-white/90 line-clamp-2">
            {currentVideo.caption}
          </p>

          <div className="flex items-center gap-1.5 pt-0.5 text-[11px] text-purple-100/90">
            <Music2 className="w-3.5 h-3.5 text-[#FACC15] shrink-0" />
            <span className="truncate font-medium">{currentVideo.music}</span>
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="ml-auto text-white/60 hover:text-white"
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            </button>
          </div>
        </div>

        {/* Gift Tray Bottom Sheet */}
        {giftOpen && (
          <div
            className="absolute inset-x-0 bottom-0 z-30 bg-[#1B0B36]/98 backdrop-blur-lg border-t border-[#FACC15]/30 rounded-t-3xl p-3.5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-2.5">
              <div>
                <h4 className="text-[13px] font-bold text-white">
                  Send Gift to {currentVideo.handle}
                </h4>
                <p className="text-[10.5px] text-purple-200/75">
                  Coins only · Creator earns directly in Wallet
                </p>
              </div>
              <button
                type="button"
                onClick={() => setGiftOpen(false)}
                className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-white/80 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 mb-3">
              {VELLORA_GIFTS.map((gift) => (
                <button
                  key={gift.id}
                  type="button"
                  onClick={() => handleGiftClick(gift)}
                  className="flex flex-col items-center justify-center py-2 px-1.5 rounded-2xl bg-[#29124E] hover:bg-[#361866] border border-purple-300/15 hover:border-[#FACC15]/70 transition-all active:scale-95"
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
              <div className="flex items-center gap-1.5 text-[11px] text-purple-100">
                <CoinIcon className="w-3.5 h-3.5" />
                <span className="font-mono-num font-bold text-[#FACC15]">
                  {coinBalance.toLocaleString()}
                </span>
                <span className="text-purple-200/70">available</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setGiftOpen(false);
                  onNavigateScreen('wallet');
                }}
                className="px-3 py-1.5 rounded-xl bg-[#FACC15] text-[#1A0B2E] text-[11px] font-bold whitespace-nowrap"
              >
                Buy Coins
              </button>
            </div>
          </div>
        )}

        {/* Comments Bottom Sheet */}
        {commentsOpen && (
          <div
            className="absolute inset-x-0 bottom-0 z-30 h-[58%] bg-[#1B0B36]/98 backdrop-blur-lg border-t border-purple-400/25 rounded-t-3xl p-3.5 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <span className="text-[12px] font-bold text-white">
                {commentsList.length} Comments
              </span>
              <button
                type="button"
                onClick={() => setCommentsOpen(false)}
                className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-white/80"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto phone-scroll py-2 space-y-2.5">
              {commentsList.map((c) => (
                <div key={c.id} className="text-left">
                  <div className="flex items-center gap-2 text-[10.5px]">
                    <span className="font-bold text-[#FACC15]">{c.user}</span>
                    <span className="text-purple-300/60">{c.time}</span>
                  </div>
                  <p className="text-[11.5px] text-white/90 leading-snug">{c.text}</p>
                </div>
              ))}
            </div>

            <form onSubmit={handlePostComment} className="flex items-center gap-2 pt-2 border-t border-white/10">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add a comment..."
                className="flex-1 bg-[#29124E] text-white placeholder:text-purple-300/50 text-[11.5px] px-3 py-2 rounded-xl border border-purple-300/15 focus:outline-none focus:border-[#FACC15]"
              />
              <button
                type="submit"
                className="w-8 h-8 rounded-xl bg-[#FACC15] text-[#1A0B2E] flex items-center justify-center shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Bottom 5-Item Navigation */}
      <VelloraBottomBar
        activeTab="home"
        onNavigateScreen={onNavigateScreen}
        onSubNotice={(msg) => showToast(msg)}
      />
    </div>
  );
};
