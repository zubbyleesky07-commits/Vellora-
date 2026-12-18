export type ScreenId = 'home' | 'create' | 'live' | 'wallet';

export type RegionMode = 'nigeria' | 'global';

export interface GiftItem {
  id: string;
  name: string;
  coins: number;
  usdValue: number;
  ngnValue: number;
  symbol: string;
  accent: string;
}

export interface VideoPost {
  id: string;
  feedTab: 'Following' | 'For You' | 'Live';
  handle: string;
  displayName: string;
  country: string;
  caption: string;
  music: string;
  image: string;
  avatar: string;
  likes: number;
  comments: { id: string; user: string; text: string; time: string }[];
  giftsReceived: number;
  saves: number;
  shares: number;
}

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  duration: string;
  bpm: number;
}

export interface CameraFilter {
  id: string;
  name: string;
  cssFilter: string;
  tintOverlay: string;
}

export interface CoinPack {
  id: string;
  coins: number;
  bonus: number;
  usdPrice: string;
  ngnPrice: string;
  popular?: boolean;
}

export interface WalletTransaction {
  id: string;
  type: 'gift_in' | 'coin_buy' | 'withdraw' | 'gift_out';
  title: string;
  subtitle: string;
  coinsDelta: number;
  moneyLabel: string;
  date: string;
}

export const VELLORA_ASSETS = {
  logo: '/src/assets/images/vellora_brand_logo_1797452536146.jpg',
  homeVideo: '/src/assets/images/vellora_home_creator_video_1797452533205.jpg',
  createPreview: '/src/assets/images/vellora_create_clean_photo_1797614687352.jpg',
  liveStream: '/src/assets/images/vellora_live_clean_photo_1797614687382.jpg',
  avatarAmara: '/src/assets/images/vellora_avatar_amara_1797452535266.jpg',
  avatarKofi: '/src/assets/images/vellora_avatar_kofi_1797452535898.jpg',
};

export const VELLORA_GIFTS: GiftItem[] = [
  { id: 'rose', name: 'Rose', coins: 10, usdValue: 0.15, ngnValue: 230, symbol: '🌹', accent: '#FB7185' },
  { id: 'heart', name: 'Heart', coins: 50, usdValue: 0.75, ngnValue: 1150, symbol: '💛', accent: '#FACC15' },
  { id: 'diamond', name: 'Diamond', coins: 200, usdValue: 3.0, ngnValue: 4650, symbol: '💎', accent: '#60A5FA' },
  { id: 'crown', name: 'Crown', coins: 500, usdValue: 7.5, ngnValue: 11600, symbol: '👑', accent: '#FACC15' },
  { id: 'car', name: 'Sport Car', coins: 1500, usdValue: 22.5, ngnValue: 34800, symbol: '🏎️', accent: '#FDE047' },
  { id: 'rocket', name: 'Rocket', coins: 5000, usdValue: 75.0, ngnValue: 116000, symbol: '🚀', accent: '#C084FC' },
];

export const INITIAL_FEED_VIDEOS: VideoPost[] = [
  {
    id: 'vid-1',
    feedTab: 'For You',
    handle: '@amara.vibes',
    displayName: 'Amara Okafor',
    country: 'Lagos · Global',
    caption: 'Golden hour choreography on the Lagos rooftop. Drop a yellow heart if you feel the rhythm! #VelloraDance #Afrobeats',
    music: 'Afro Sunsets · Amara Official Mix',
    image: VELLORA_ASSETS.homeVideo,
    avatar: VELLORA_ASSETS.avatarAmara,
    likes: 48200,
    giftsReceived: 3420,
    saves: 5190,
    shares: 1840,
    comments: [
      { id: 'c1', user: '@tunde_beats', text: 'The purple sky + yellow jacket combo is unreal!', time: '2m' },
      { id: 'c2', user: '@chloe.ldn', text: 'Watching from London, sending a Crown!', time: '5m' },
      { id: 'c3', user: '@kofi.studio', text: 'Need to collab on the next beat.', time: '11m' },
    ],
  },
  {
    id: 'vid-2',
    feedTab: 'Following',
    handle: '@kofi.studio',
    displayName: 'Kofi Mensah',
    country: 'Accra · Studio',
    caption: 'Recording raw vocals in the purple room — testing the new Vellora Sing-Over audio studio. #CreatorStudio #VelloraMusic',
    music: 'Midnight Accra · Kofi Mensah',
    image: VELLORA_ASSETS.createPreview,
    avatar: VELLORA_ASSETS.avatarKofi,
    likes: 19400,
    giftsReceived: 1280,
    saves: 2340,
    shares: 610,
    comments: [
      { id: 'c4', user: '@amara.vibes', text: 'Vocal tone is so crisp!', time: '4m' },
      { id: 'c5', user: '@nina_nyc', text: 'Drop the full track tonight!', time: '16m' },
    ],
  },
  {
    id: 'vid-3',
    feedTab: 'Live',
    handle: '@dj.maya',
    displayName: 'Maya Daniels',
    country: 'Toronto · Live',
    caption: 'Live Afrobeats & Amapiano sunset mix — tap Live to join the room and request tracks!',
    music: 'Live DJ Set · Vellora Stage',
    image: VELLORA_ASSETS.liveStream,
    avatar: VELLORA_ASSETS.avatarAmara,
    likes: 64100,
    giftsReceived: 8950,
    saves: 3120,
    shares: 2450,
    comments: [
      { id: 'c6', user: '@sammy.k', text: 'Best live set on Vellora right now.', time: '1m' },
    ],
  },
];

export const MUSIC_TRACKS: MusicTrack[] = [
  { id: 'm1', title: 'Lagos Nights (Instrumental)', artist: 'Vellora SoundLab', duration: '0:30', bpm: 112 },
  { id: 'm2', title: 'Golden Hour Bounce', artist: 'Kofi Mensah', duration: '0:45', bpm: 118 },
  { id: 'm3', title: 'Purple Velvet Groove', artist: 'DJ Maya', duration: '0:60', bpm: 106 },
  { id: 'm4', title: 'Global Groove Anthem', artist: 'Amara & Friends', duration: '0:30', bpm: 124 },
];

export const CAMERA_FILTERS: CameraFilter[] = [
  { id: 'natural', name: 'Natural', cssFilter: 'contrast(1.02) saturate(1.04)', tintOverlay: 'transparent' },
  { id: 'plum', name: 'Royal Plum', cssFilter: 'contrast(1.1) saturate(1.18) hue-rotate(-8deg)', tintOverlay: 'rgba(107, 33, 168, 0.18)' },
  { id: 'golden', name: 'Golden Hour', cssFilter: 'contrast(1.08) saturate(1.22) sepia(0.18)', tintOverlay: 'rgba(250, 204, 21, 0.14)' },
  { id: 'velvet', name: 'Velvet Dusk', cssFilter: 'brightness(0.95) contrast(1.18) saturate(1.12)', tintOverlay: 'rgba(46, 16, 101, 0.24)' },
];

export const COIN_PACKS: CoinPack[] = [
  { id: 'pack-100', coins: 100, bonus: 0, usdPrice: '$1.49', ngnPrice: '₦2,300' },
  { id: 'pack-500', coins: 500, bonus: 35, usdPrice: '$6.99', ngnPrice: '₦10,800', popular: true },
  { id: 'pack-1200', coins: 1200, bonus: 120, usdPrice: '$15.99', ngnPrice: '₦24,500' },
  { id: 'pack-5000', coins: 5000, bonus: 650, usdPrice: '$64.99', ngnPrice: '₦99,500' },
];

export const PAYMENT_RAILS: Record<RegionMode, { id: string; label: string; detail: string }[]> = {
  nigeria: [
    { id: 'paystack', label: 'Paystack', detail: 'Instant Naira Card & USSD' },
    { id: 'flutterwave', label: 'Flutterwave', detail: 'NGN Wallet & Mobile Money' },
    { id: 'bank', label: 'Bank Transfer', detail: 'Direct NIP Virtual Account' },
  ],
  global: [
    { id: 'stripe', label: 'Stripe', detail: 'Visa, Mastercard, Amex worldwide' },
    { id: 'paypal', label: 'PayPal', detail: 'Global PayPal Balance & Cards' },
    { id: 'applepay', label: 'Apple / Google Pay', detail: '1-Tap Express Checkout' },
  ],
};

export const INITIAL_TRANSACTIONS: WalletTransaction[] = [
  {
    id: 'tx-1',
    type: 'gift_in',
    title: 'Crown Gift from @chloe.ldn',
    subtitle: 'Live Stream · London, UK',
    coinsDelta: 500,
    moneyLabel: '+$7.50',
    date: 'Today · 14:22',
  },
  {
    id: 'tx-2',
    type: 'coin_buy',
    title: '500 Coins Pack (+35 Bonus)',
    subtitle: 'Paystack · Card ending 4821',
    coinsDelta: 535,
    moneyLabel: '₦10,800',
    date: 'Today · 11:05',
  },
  {
    id: 'tx-3',
    type: 'gift_in',
    title: 'Sport Car from @tunde_ng',
    subtitle: 'Home Video · Lagos, NG',
    coinsDelta: 1500,
    moneyLabel: '+$22.50',
    date: 'Yesterday · 20:48',
  },
  {
    id: 'tx-4',
    type: 'withdraw',
    title: 'Bank Withdrawal',
    subtitle: 'GTBank ·••• 7714 · Completed',
    coinsDelta: 0,
    moneyLabel: '-$120.00',
    date: 'Dec 14 · 09:15',
  },
];

export const SCREEN_SPECS: Record<
  ScreenId,
  {
    index: string;
    title: string;
    subtitle: string;
    meta: string;
    highlights: string[];
  }
> = {
  home: {
    index: '01',
    title: 'Home Feed',
    subtitle: 'Full-screen vertical discovery with instant Coin gifting',
    meta: '390 × 844 px · Vertical Video · Bottom Thumb Bar',
    highlights: [
      'Top switcher for Following, For You, and Live with live Coin balance trigger',
      'Right action rail: Creator Follow, Like, Comments, Yellow Gift Button, Save, Share',
      '5-tab thumb navigation anchored by the oversized yellow + Create button',
      'Zero-credit Coin gifting drawer (Rose, Heart, Diamond, Crown, Sport Car, Rocket)',
    ],
  },
  create: {
    index: '02',
    title: 'Create Video Studio',
    subtitle: 'In-app camera, Sing-Over music picker, filters, and gallery upload',
    meta: '390 × 844 px · Camera Studio · Live Filters & Audio',
    highlights: [
      'Top Sound selector with Sing-Over microphone toggle and global beat library',
      'Right studio rail for Speed (0.5x–3x), Countdown Timer, Beauty, Filters, and Text/Stickers',
      'Dual-mode capture: Yellow-ringed Record shutter + Gallery / Files upload button',
      'Direct Post preview step that publishes your new clip into the live Home feed',
    ],
  },
  live: {
    index: '03',
    title: 'Live Streaming View',
    subtitle: 'Real-time broadcast stage with interactive chat and coin gifts',
    meta: '390 × 844 px · Live Broadcast · Host & Viewer Modes',
    highlights: [
      'Host identity header with live viewer count, LIVE indicator, and instant Follow CTA',
      'Real-time Coin earnings tracker and top gifter spotlight for creator retention',
      'Scrim-protected live chat stream with working message composer',
      'Interactive Yellow Gift box triggering animated gift celebration banners',
    ],
  },
  wallet: {
    index: '04',
    title: 'Wallet & Coins',
    subtitle: 'Dual-rail global coin purchases and creator cash withdrawals',
    meta: '390 × 844 px · Coins Only · Nigeria + Global Rails',
    highlights: [
      'Pure Coins economy (no credit system): unified Coin balance + Gift earnings ledger',
      'Region switcher toggling Nigeria (Paystack, Flutterwave, Bank) & Global (Stripe, PayPal)',
      'Instant Buy Coins sheet that updates your live balance across all 4 app screens',
      'One-tap Withdraw to Bank modal and filterable gift & payout history',
    ],
  },
};
