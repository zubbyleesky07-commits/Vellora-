import { useState } from 'react';
import {
  Camera,
  CheckCircle2,
  Coins,
  Download,
  Eye,
  Film,
  Gift,
  Globe2,
  Maximize2,
  Radio,
  Sparkles,
  Wallet,
} from 'lucide-react';
import { ShowcaseHeader } from './components/ShowcaseHeader';
import { CreateVideoScreen } from './components/screens/CreateVideoScreen';
import { HomeFeedScreen } from './components/screens/HomeFeedScreen';
import { LiveStreamScreen } from './components/screens/LiveStreamScreen';
import { CoinIcon, MediaImage, PhoneFrame } from './components/screens/PhoneFrame';
import { WalletScreen } from './components/screens/WalletScreen';
import {
  GiftItem,
  INITIAL_FEED_VIDEOS,
  INITIAL_TRANSACTIONS,
  RegionMode,
  SCREEN_SPECS,
  ScreenId,
  VELLORA_ASSETS,
  VELLORA_GIFTS,
  VideoPost,
  WalletTransaction,
} from './data/velloraData';
import { exportVelloraBoardPng } from './utils/exportMockupPng';

const SCREEN_ORDER: ScreenId[] = ['home', 'create', 'live', 'wallet'];

export default function App() {
  const [viewMode, setViewMode] = useState<'board' | 'inspector'>('board');
  const [activeScreen, setActiveScreen] = useState<ScreenId>('home');
  const [coinBalance, setCoinBalance] = useState<number>(2450);
  const [giftEarningsUsd, setGiftEarningsUsd] = useState<number>(482.5);
  const [region, setRegion] = useState<RegionMode>('nigeria');
  const [videos, setVideos] = useState<VideoPost[]>(INITIAL_FEED_VIDEOS);
  const [transactions, setTransactions] = useState<WalletTransaction[]>(INITIAL_TRANSACTIONS);
  const [isExporting, setIsExporting] = useState(false);
  const [studioNotice, setStudioNotice] = useState<string | null>(null);

  // Inspector remote triggers
  const [homeGiftDrawerOpen, setHomeGiftDrawerOpen] = useState(false);
  const [liveGiftSheetOpen, setLiveGiftSheetOpen] = useState(false);
  const [walletPanel, setWalletPanel] = useState<'none' | 'buy' | 'withdraw'>('none');

  const notifyStudio = (msg: string) => {
    setStudioNotice(msg);
    setTimeout(() => {
      setStudioNotice((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const handleSendGift = (gift: GiftItem, recipientHandle: string): boolean => {
    if (coinBalance < gift.coins) {
      return false;
    }
    setCoinBalance((c) => c - gift.coins);
    const tx: WalletTransaction = {
      id: `tx-${Date.now()}`,
      type: 'gift_out',
      title: `Sent ${gift.name} to ${recipientHandle}`,
      subtitle: 'Coins Gift · Instant Creator Credit',
      coinsDelta: -gift.coins,
      moneyLabel: region === 'nigeria' ? `₦${gift.ngnValue.toLocaleString()}` : `$${gift.usdValue.toFixed(2)}`,
      date: 'Just now',
    };
    setTransactions((prev) => [tx, ...prev]);
    notifyStudio(`Sent ${gift.name} (-${gift.coins} Coins) to ${recipientHandle}`);
    return true;
  };

  const handleBuyCoins = (coins: number, priceLabel: string, railLabel: string) => {
    setCoinBalance((c) => c + coins);
    const tx: WalletTransaction = {
      id: `tx-${Date.now()}`,
      type: 'coin_buy',
      title: `Purchased ${coins.toLocaleString()} Coins`,
      subtitle: `${railLabel} · Instant Top-Up`,
      coinsDelta: coins,
      moneyLabel: priceLabel,
      date: 'Just now',
    };
    setTransactions((prev) => [tx, ...prev]);
    notifyStudio(`Wallet topped up with +${coins.toLocaleString()} Coins via ${railLabel}`);
  };

  const handleWithdraw = (amountUsd: number, bankName: string) => {
    setGiftEarningsUsd((e) => Math.max(0, Number((e - amountUsd).toFixed(2))));
    const tx: WalletTransaction = {
      id: `tx-${Date.now()}`,
      type: 'withdraw',
      title: 'Bank Withdrawal',
      subtitle: `${bankName} · Processing`,
      coinsDelta: 0,
      moneyLabel: `-$${amountUsd.toFixed(2)}`,
      date: 'Just now',
    };
    setTransactions((prev) => [tx, ...prev]);
    notifyStudio(`Withdrawal of $${amountUsd.toFixed(2)} initiated to ${bankName}`);
  };

  const handlePublishVideo = (caption: string, musicTitle: string) => {
    const newPost: VideoPost = {
      id: `vid-${Date.now()}`,
      feedTab: 'For You',
      handle: '@you.vellora',
      displayName: 'Your Studio Clip',
      country: region === 'nigeria' ? 'Lagos · New' : 'Global · New',
      caption: caption || 'Fresh clip created in Vellora Studio!',
      music: `${musicTitle} · Sing-Over Studio`,
      image: VELLORA_ASSETS.createPreview,
      avatar: VELLORA_ASSETS.avatarKofi,
      likes: 124,
      giftsReceived: 0,
      saves: 14,
      shares: 6,
      comments: [],
    };
    setVideos((prev) => [newPost, ...prev]);
    setActiveScreen('home');
    notifyStudio('Clip published to Home Feed!');
  };

  const handleNavigateInsidePhone = (screen: ScreenId) => {
    setActiveScreen(screen);
  };

  const handleDownloadScreens = async (screens: ScreenId[], filename: string) => {
    setIsExporting(true);
    try {
      await exportVelloraBoardPng(screens, coinBalance, giftEarningsUsd, filename);
      notifyStudio(`Saved ${filename}`);
    } finally {
      setIsExporting(false);
    }
  };

  const renderScreenContent = (screenId: ScreenId) => {
    switch (screenId) {
      case 'home':
        return (
          <HomeFeedScreen
            videos={videos}
            coinBalance={coinBalance}
            onSendGift={handleSendGift}
            onNavigateScreen={handleNavigateInsidePhone}
            externalGiftDrawerOpen={viewMode === 'inspector' ? homeGiftDrawerOpen : undefined}
            onToggleExternalGiftDrawer={
              viewMode === 'inspector' ? setHomeGiftDrawerOpen : undefined
            }
          />
        );
      case 'create':
        return (
          <CreateVideoScreen
            onNavigateScreen={handleNavigateInsidePhone}
            onPublishVideo={handlePublishVideo}
          />
        );
      case 'live':
        return (
          <LiveStreamScreen
            coinBalance={coinBalance}
            onSendGift={handleSendGift}
            onNavigateScreen={handleNavigateInsidePhone}
            externalGiftSheetOpen={viewMode === 'inspector' ? liveGiftSheetOpen : undefined}
            onToggleExternalGiftSheet={
              viewMode === 'inspector' ? setLiveGiftSheetOpen : undefined
            }
          />
        );
      case 'wallet':
        return (
          <WalletScreen
            coinBalance={coinBalance}
            giftEarningsUsd={giftEarningsUsd}
            region={region}
            onChangeRegion={setRegion}
            transactions={transactions}
            onBuyCoins={handleBuyCoins}
            onWithdraw={handleWithdraw}
            onNavigateScreen={handleNavigateInsidePhone}
            externalPanel={viewMode === 'inspector' ? walletPanel : undefined}
            onChangeExternalPanel={viewMode === 'inspector' ? setWalletPanel : undefined}
          />
        );
    }
  };

  const activeSpec = SCREEN_SPECS[activeScreen];

  return (
    <div id="top" className="min-h-screen bg-[#0D0618] text-[#F8F5FF] flex flex-col">
      <ShowcaseHeader
        activeView={viewMode}
        activeScreen={activeScreen}
        onSelectOverview={() => setViewMode('board')}
        onSelectScreen={(screen) => {
          setActiveScreen(screen);
          setViewMode('inspector');
        }}
        onDownloadBoard={() =>
          handleDownloadScreens(SCREEN_ORDER, 'vellora-ui-mockups-4-screens.png')
        }
        isExporting={isExporting}
      />

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-6 py-8 space-y-12">
        {/* Studio Hero & Toolbar */}
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-purple-300/10">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2 text-xs text-purple-200/75">
              <span>Vellora Mobile UI System</span>
              <span aria-hidden="true">·</span>
              <span>Royal Purple & Sunlit Yellow</span>
              <span aria-hidden="true">·</span>
              <span>Nigeria & Global</span>
            </div>
            <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-extrabold tracking-tight text-white leading-[1.1] text-balance">
              Interactive UI mockups for the Vellora global video platform
            </h1>
            <p className="text-[15px] text-purple-200/80 leading-relaxed">
              Explore and test all four core mobile screens directly in the browser—send Coin gifts,
              switch camera filters, post live chat comments, and toggle Nigeria or global payment rails.
            </p>
          </div>

          {/* Interactive View Switcher & Shared Coin Counter */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#190C2E] border border-purple-300/15">
              <CoinIcon className="w-4 h-4" />
              <span className="text-xs text-purple-200/80">Live Balance:</span>
              <span className="font-mono-num text-sm font-bold text-[#FACC15]">
                {coinBalance.toLocaleString()}
              </span>
            </div>

            <div className="flex items-center p-1 rounded-xl bg-[#190C2E] border border-purple-300/15">
              <button
                type="button"
                onClick={() => setViewMode('board')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'board'
                    ? 'bg-[#FACC15] text-[#1A0B2E]'
                    : 'text-purple-200/75 hover:text-white'
                }`}
              >
                4-Screen Board
              </button>
              <button
                type="button"
                onClick={() => setViewMode('inspector')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'inspector'
                    ? 'bg-[#FACC15] text-[#1A0B2E]'
                    : 'text-purple-200/75 hover:text-white'
                }`}
              >
                Focused Inspector
              </button>
            </div>
          </div>
        </section>

        {/* Studio Toast Notification */}
        {studioNotice && (
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#241046] border border-[#FACC15]/50 text-sm font-medium text-[#FACC15] w-fit">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{studioNotice}</span>
          </div>
        )}

        {/* MODE A: 4-Screen Side-by-Side Board */}
        {viewMode === 'board' ? (
          <section aria-label="Four Vellora mobile UI mockups" className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 items-start">
              {SCREEN_ORDER.map((id) => {
                const spec = SCREEN_SPECS[id];
                const isSelected = activeScreen === id;
                return (
                  <div key={id} className="flex flex-col items-center space-y-4">
                    <PhoneFrame
                      compact
                      active={isSelected}
                      onSelectFrame={() => setActiveScreen(id)}
                    >
                      {renderScreenContent(id)}
                    </PhoneFrame>

                    <div className="w-[304px] space-y-2 px-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <h2 className="font-display text-base font-bold text-white">
                          <span className="font-mono-num text-[#FACC15] mr-2">{spec.index}.</span>
                          {spec.title}
                        </h2>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              setActiveScreen(id);
                              setViewMode('inspector');
                            }}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#FACC15] hover:underline whitespace-nowrap"
                          >
                            <Maximize2 className="w-3 h-3" />
                            <span>Inspect</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleDownloadScreens([id], `vellora-${id}-mockup.png`)
                            }
                            className="inline-flex items-center gap-1 text-xs font-medium text-purple-200/75 hover:text-white whitespace-nowrap"
                          >
                            <Download className="w-3 h-3" />
                            <span>PNG</span>
                          </button>
                        </div>
                      </div>
                      <p className="text-xs text-purple-200/75 leading-relaxed">{spec.subtitle}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ) : (
          /* MODE B: Focused Screen Inspector */
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Large Interactive Phone */}
            <div className="lg:col-span-5 flex flex-col items-center space-y-4">
              <PhoneFrame active>{renderScreenContent(activeScreen)}</PhoneFrame>
              <div className="flex items-center gap-2">
                {SCREEN_ORDER.map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActiveScreen(id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                      activeScreen === id
                        ? 'bg-[#FACC15] text-[#1A0B2E]'
                        : 'bg-[#190C2E] text-purple-200/75 hover:text-white border border-purple-300/15'
                    }`}
                  >
                    {SCREEN_SPECS[id].title}
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Interactive Screen Spec & State Controls */}
            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-2xl bg-[#160B28] border border-purple-300/15 p-6 space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-xs font-mono-num text-[#FACC15]">
                      Screen {activeSpec.index} · {activeSpec.meta}
                    </div>
                    <h2 className="font-display text-2xl font-bold text-white">
                      {activeSpec.title}
                    </h2>
                    <p className="text-sm text-purple-200/80">{activeSpec.subtitle}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleDownloadScreens([activeScreen], `vellora-${activeScreen}-mockup.png`)
                    }
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#FACC15] hover:bg-[#FDE047] text-[#1A0B2E] text-xs font-bold whitespace-nowrap shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Save {activeSpec.title} PNG</span>
                  </button>
                </div>

                {/* Key Screen Behaviors */}
                <div className="space-y-2.5 pt-2 border-t border-purple-300/10">
                  <h3 className="text-sm font-semibold text-white">Screen Architecture</h3>
                  <ul className="space-y-2">
                    {activeSpec.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-purple-100/85">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#FACC15] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Quick Interactive State Triggers */}
                <div className="space-y-3 pt-4 border-t border-purple-300/10">
                  <h3 className="text-sm font-semibold text-white">Interactive Mockup Controls</h3>

                  {activeScreen === 'home' && (
                    <div className="flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() => setHomeGiftDrawerOpen((o) => !o)}
                        className="px-3.5 py-2 rounded-lg bg-[#FACC15] text-[#1A0B2E] text-xs font-bold whitespace-nowrap"
                      >
                        {homeGiftDrawerOpen ? 'Close Gift Tray' : 'Open Gift Tray'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSendGift(VELLORA_GIFTS[3], '@amara.vibes')}
                        className="px-3.5 py-2 rounded-lg bg-[#241046] hover:bg-[#31165E] border border-purple-300/20 text-white text-xs font-semibold whitespace-nowrap"
                      >
                        Test Send Crown (500 Coins)
                      </button>
                    </div>
                  )}

                  {activeScreen === 'create' && (
                    <div className="flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() => handlePublishVideo('Fresh acoustic drop from Vellora Studio!', 'Golden Hour Bounce')}
                        className="px-3.5 py-2 rounded-lg bg-[#FACC15] text-[#1A0B2E] text-xs font-bold whitespace-nowrap"
                      >
                        Simulate Publish to Home Feed
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveScreen('home')}
                        className="px-3.5 py-2 rounded-lg bg-[#241046] hover:bg-[#31165E] border border-purple-300/20 text-white text-xs font-semibold whitespace-nowrap"
                      >
                        Jump to Home Feed
                      </button>
                    </div>
                  )}

                  {activeScreen === 'live' && (
                    <div className="flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() => setLiveGiftSheetOpen((o) => !o)}
                        className="px-3.5 py-2 rounded-lg bg-[#FACC15] text-[#1A0B2E] text-xs font-bold whitespace-nowrap"
                      >
                        {liveGiftSheetOpen ? 'Close Live Gift Sheet' : 'Open Live Gift Sheet'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSendGift(VELLORA_GIFTS[5], '@dj.maya')}
                        className="px-3.5 py-2 rounded-lg bg-[#241046] hover:bg-[#31165E] border border-purple-300/20 text-white text-xs font-semibold whitespace-nowrap"
                      >
                        Test Send Rocket (5,000 Coins)
                      </button>
                    </div>
                  )}

                  {activeScreen === 'wallet' && (
                    <div className="flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() => setRegion(region === 'nigeria' ? 'global' : 'nigeria')}
                        className="px-3.5 py-2 rounded-lg bg-[#FACC15] text-[#1A0B2E] text-xs font-bold whitespace-nowrap"
                      >
                        Switch to {region === 'nigeria' ? 'Global (Stripe / PayPal)' : 'Nigeria (Paystack / Flutterwave)'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setWalletPanel(walletPanel === 'buy' ? 'none' : 'buy')}
                        className="px-3.5 py-2 rounded-lg bg-[#241046] hover:bg-[#31165E] border border-purple-300/20 text-white text-xs font-semibold whitespace-nowrap"
                      >
                        {walletPanel === 'buy' ? 'Close Buy Coins' : 'Open Buy Coins'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setWalletPanel(walletPanel === 'withdraw' ? 'none' : 'withdraw')}
                        className="px-3.5 py-2 rounded-lg bg-[#241046] hover:bg-[#31165E] border border-purple-300/20 text-white text-xs font-semibold whitespace-nowrap"
                      >
                        {walletPanel === 'withdraw' ? 'Close Withdraw' : 'Open Withdraw Sheet'}
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Screen Quick-Jump Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { id: 'home' as const, icon: Film, label: 'Home Feed' },
                  { id: 'create' as const, icon: Camera, label: 'Create Studio' },
                  { id: 'live' as const, icon: Radio, label: 'Live View' },
                  { id: 'wallet' as const, icon: Wallet, label: 'Wallet & Coins' },
                ].map((item) => {
                  const Icon = item.icon;
                  const active = activeScreen === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveScreen(item.id)}
                      className={`p-3.5 rounded-xl border text-left transition-colors ${
                        active
                          ? 'bg-[#241046] border-[#FACC15] text-white'
                          : 'bg-[#160B28] border-purple-300/15 text-purple-200/75 hover:text-white'
                      }`}
                    >
                      <Icon className={`w-4 h-4 mb-2 ${active ? 'text-[#FACC15]' : ''}`} />
                      <div className="text-xs font-bold">{item.label}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Brand Identity, Color System, Gifts & Global Payments Reference */}
        <section className="pt-10 border-t border-purple-300/10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 1. Vellora Purple + Yellow Brand Mark */}
          <div className="rounded-2xl bg-[#160B28] border border-purple-300/15 p-6 flex flex-col justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-2xl overflow-hidden border border-[#FACC15]/40 shrink-0">
                <MediaImage
                  src={VELLORA_ASSETS.logo}
                  alt="Vellora Purple and Yellow Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-1">
                <h3 className="font-display text-lg font-bold text-white">Vellora Brand Identity</h3>
                <p className="text-xs text-purple-200/75 leading-relaxed">
                  Royal purple surfaces paired with sunlit yellow action geometry—built for instant
                  thumb recognition worldwide.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5 pt-2">
              <div className="space-y-1.5">
                <div className="h-10 rounded-lg bg-[#150829] border border-purple-300/20" />
                <div className="font-mono-num text-[11px] font-semibold text-white">#150829</div>
                <div className="text-[10px] text-purple-200/70">Canvas Purple</div>
              </div>
              <div className="space-y-1.5">
                <div className="h-10 rounded-lg bg-[#2B1055] border border-purple-300/20" />
                <div className="font-mono-num text-[11px] font-semibold text-white">#2B1055</div>
                <div className="text-[10px] text-purple-200/70">Card Surface</div>
              </div>
              <div className="space-y-1.5">
                <div className="h-10 rounded-lg bg-[#FACC15]" />
                <div className="font-mono-num text-[11px] font-semibold text-[#FACC15]">#FACC15</div>
                <div className="text-[10px] text-purple-200/70">Sunlit Yellow</div>
              </div>
            </div>
          </div>

          {/* 2. Coins Gift Catalog */}
          <div className="rounded-2xl bg-[#160B28] border border-purple-300/15 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-white">Gift Economy (Coins Only)</h3>
              <Gift className="w-4 h-4 text-[#FACC15]" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {VELLORA_GIFTS.map((g) => (
                <div
                  key={g.id}
                  className="p-2.5 rounded-xl bg-[#200E3D] border border-purple-300/10 flex flex-col items-center text-center"
                >
                  <span className="text-lg">{g.symbol}</span>
                  <span className="text-[11px] font-semibold text-white mt-0.5">{g.name}</span>
                  <span className="font-mono-num text-[10px] font-bold text-[#FACC15]">
                    {g.coins.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Global + Nigeria Payment Rails */}
          <div className="rounded-2xl bg-[#160B28] border border-purple-300/15 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-white">Global & Local Checkout</h3>
              <Globe2 className="w-4 h-4 text-[#FACC15]" />
            </div>
            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-[#200E3D] border border-purple-300/10 space-y-1">
                <div className="flex items-center justify-between font-bold text-white">
                  <span>Nigeria (NGN)</span>
                  <Coins className="w-3.5 h-3.5 text-[#FACC15]" />
                </div>
                <p className="text-purple-200/75">
                  Paystack · Flutterwave · Direct Bank Transfer · Instant Naira payouts
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#200E3D] border border-purple-300/10 space-y-1">
                <div className="flex items-center justify-between font-bold text-white">
                  <span>Global (USD / EUR / GBP)</span>
                  <Sparkles className="w-3.5 h-3.5 text-[#FACC15]" />
                </div>
                <p className="text-purple-200/75">
                  Stripe · PayPal · Apple Pay & Google Pay · Worldwide bank withdrawals
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-purple-300/10 py-5 px-6 text-xs text-purple-200/60">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>VELLORA · Global Social Video UI Mockup Studio</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setViewMode(viewMode === 'board' ? 'inspector' : 'board')}
              className="hover:text-[#FACC15] transition-colors"
            >
              <Eye className="w-3.5 h-3.5 inline mr-1" />
              Switch to {viewMode === 'board' ? 'Focused Inspector' : '4-Screen Board'}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
