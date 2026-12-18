import React, { useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Globe2,
  Plus,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  COIN_PACKS,
  PAYMENT_RAILS,
  RegionMode,
  ScreenId,
  WalletTransaction,
} from '../../data/velloraData';
import { CoinIcon, VelloraBottomBar } from './PhoneFrame';

interface WalletScreenProps {
  coinBalance: number;
  giftEarningsUsd: number;
  region: RegionMode;
  onChangeRegion: (region: RegionMode) => void;
  transactions: WalletTransaction[];
  onBuyCoins: (coins: number, priceLabel: string, railLabel: string) => void;
  onWithdraw: (amountUsd: number, bankName: string) => void;
  onNavigateScreen: (screen: ScreenId) => void;
  externalPanel?: 'none' | 'buy' | 'withdraw';
  onChangeExternalPanel?: (panel: 'none' | 'buy' | 'withdraw') => void;
}

export const WalletScreen: React.FC<WalletScreenProps> = ({
  coinBalance,
  giftEarningsUsd,
  region,
  onChangeRegion,
  transactions,
  onBuyCoins,
  onWithdraw,
  onNavigateScreen,
  externalPanel,
  onChangeExternalPanel,
}) => {
  const [internalPanel, setInternalPanel] = useState<'none' | 'buy' | 'withdraw'>('none');
  const [selectedPackId, setSelectedPackId] = useState(COIN_PACKS[1].id);
  const [selectedRailId, setSelectedRailId] = useState(PAYMENT_RAILS[region][0].id);
  const [txFilter, setTxFilter] = useState<'all' | 'gift_in' | 'coin_buy' | 'withdraw'>('all');
  const [withdrawBank, setWithdrawBank] = useState(region === 'nigeria' ? 'GTBank ·••• 7714' : 'Wise USD ·••• 3910');
  const [withdrawAmount, setWithdrawAmount] = useState('100');
  const [feedbackBanner, setFeedbackBanner] = useState<string | null>(null);

  const activePanel = externalPanel ?? internalPanel;
  const setActivePanel = (p: 'none' | 'buy' | 'withdraw') => {
    setInternalPanel(p);
    onChangeExternalPanel?.(p);
  };

  const rails = PAYMENT_RAILS[region];
  const currentRail = rails.find((r) => r.id === selectedRailId) ?? rails[0];
  const selectedPack = COIN_PACKS.find((p) => p.id === selectedPackId) ?? COIN_PACKS[1];

  const earningsDisplay =
    region === 'nigeria'
      ? `₦${Math.round(giftEarningsUsd * 1550).toLocaleString()}`
      : `$${giftEarningsUsd.toFixed(2)}`;

  const totalEarnedDisplay =
    region === 'nigeria'
      ? `₦${Math.round((giftEarningsUsd + 320) * 1550).toLocaleString()}`
      : `$${(giftEarningsUsd + 320).toFixed(2)}`;

  const filteredTx = transactions.filter((t) =>
    txFilter === 'all' ? true : t.type === txFilter
  );

  const triggerFeedback = (msg: string) => {
    setFeedbackBanner(msg);
    setTimeout(() => setFeedbackBanner((prev) => (prev === msg ? null : prev)), 2600);
  };

  return (
    <div className="relative flex-1 flex flex-col bg-[#150829] overflow-hidden">
      {/* Wallet Top Bar */}
      <div className="px-3.5 pt-2 pb-2.5 flex items-center justify-between gap-2 border-b border-purple-400/15 bg-[#190A33]">
        <div>
          <h3 className="text-[14px] font-bold text-white leading-tight">Vellora Wallet</h3>
          <span className="text-[10px] text-purple-200/70">Coins only · Instant creator payouts</span>
        </div>

        {/* Region Toggle: Nigeria vs Global */}
        <div className="flex items-center p-0.5 rounded-full bg-[#26114B] border border-purple-300/20 text-[10px]">
          <button
            type="button"
            onClick={() => {
              onChangeRegion('nigeria');
              setSelectedRailId(PAYMENT_RAILS.nigeria[0].id);
              setWithdrawBank('GTBank ·••• 7714');
            }}
            className={`px-2 py-1 rounded-full font-semibold transition-colors whitespace-nowrap ${
              region === 'nigeria' ? 'bg-[#FACC15] text-[#1A0B2E]' : 'text-purple-200/80'
            }`}
          >
            Nigeria ₦
          </button>
          <button
            type="button"
            onClick={() => {
              onChangeRegion('global');
              setSelectedRailId(PAYMENT_RAILS.global[0].id);
              setWithdrawBank('Wise USD ·••• 3910');
            }}
            className={`px-2 py-1 rounded-full font-semibold transition-colors whitespace-nowrap ${
              region === 'global' ? 'bg-[#FACC15] text-[#1A0B2E]' : 'text-purple-200/80'
            }`}
          >
            Global $
          </button>
        </div>
      </div>

      {/* Scrollable Wallet Body */}
      <div className="flex-1 overflow-y-auto phone-scroll p-3 space-y-3">
        {feedbackBanner && (
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#2B1254] border border-[#FACC15]/60 text-[11px] font-semibold text-[#FACC15]">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{feedbackBanner}</span>
          </div>
        )}

        {/* Hero Balance Card */}
        <div className="rounded-3xl p-3.5 bg-gradient-to-br from-[#341566] via-[#270F4E] to-[#1C0A38] border border-[#FACC15]/30 shadow-lg">
          <div className="flex items-start justify-between gap-2 mb-3">
            <div>
              <div className="text-[10.5px] font-medium text-purple-200/80">Coin Balance</div>
              <div className="flex items-center gap-2 mt-0.5">
                <CoinIcon className="w-6 h-6 shrink-0" />
                <span className="font-mono-num text-[24px] font-extrabold text-[#FACC15] leading-none">
                  {coinBalance.toLocaleString()}
                </span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-[10px] text-purple-200/75">Gift Earnings</div>
              <div className="font-mono-num text-[15px] font-bold text-white mt-0.5">
                {earningsDisplay}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10.5px] text-purple-200/80 pb-3 mb-3 border-b border-white/10">
            <span>Total Money Earned</span>
            <span className="font-mono-num font-bold text-white">{totalEarnedDisplay}</span>
          </div>

          {/* Primary Actions */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setActivePanel('buy')}
              className="py-2 px-3 rounded-xl bg-[#FACC15] hover:bg-[#FDE047] text-[#1A0B2E] font-bold text-[11.5px] flex items-center justify-center gap-1.5 shadow-md active:scale-[0.98] transition-transform"
            >
              <Plus className="w-3.5 h-3.5 stroke-[2.6]" />
              <span>Buy Coins</span>
            </button>
            <button
              type="button"
              onClick={() => setActivePanel('withdraw')}
              className="py-2 px-3 rounded-xl bg-[#1A0B2E]/80 hover:bg-[#1A0B2E] border border-[#FACC15]/40 text-white font-semibold text-[11.5px] flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform"
            >
              <Building2 className="w-3.5 h-3.5 text-[#FACC15]" />
              <span>Withdraw</span>
            </button>
          </div>
        </div>

        {/* Supported Payment Rails Summary */}
        <div className="rounded-2xl p-2.5 bg-[#200D40] border border-purple-300/15 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Globe2 className="w-4 h-4 text-[#FACC15] shrink-0" />
            <div className="min-w-0">
              <div className="text-[11px] font-bold text-white truncate">
                {region === 'nigeria'
                  ? 'Paystack · Flutterwave · Bank Transfer'
                  : 'Stripe · PayPal · Apple / Google Pay'}
              </div>
              <div className="text-[9.5px] text-purple-200/70">
                {region === 'nigeria' ? 'Local NGN checkout active' : 'Global multi-currency rails'}
              </div>
            </div>
          </div>
          <ShieldCheck className="w-4 h-4 text-[#FACC15] shrink-0" />
        </div>

        {/* Gift & Payment History */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[12px] font-bold text-white">Gift & Payment History</span>
            <div className="flex items-center gap-1 text-[9.5px]">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'gift_in', label: 'Gifts' },
                  { id: 'coin_buy', label: 'Coins' },
                  { id: 'withdraw', label: 'Payouts' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setTxFilter(tab.id)}
                  className={`px-2 py-0.5 rounded-md font-semibold transition-colors ${
                    txFilter === tab.id
                      ? 'bg-[#FACC15] text-[#1A0B2E]'
                      : 'text-purple-200/70 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            {filteredTx.map((tx) => {
              const isIncoming = tx.type === 'gift_in' || tx.type === 'coin_buy';
              return (
                <div
                  key={tx.id}
                  className="flex items-center justify-between gap-2 p-2.5 rounded-2xl bg-[#1F0D3E] border border-purple-300/10"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                        tx.type === 'withdraw'
                          ? 'bg-purple-500/20 text-purple-200'
                          : 'bg-[#FACC15]/15 text-[#FACC15]'
                      }`}
                    >
                      {isIncoming ? (
                        <ArrowDownLeft className="w-4 h-4" />
                      ) : (
                        <ArrowUpRight className="w-4 h-4" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold text-white truncate">{tx.title}</div>
                      <div className="text-[9.5px] text-purple-200/65 truncate">{tx.subtitle}</div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div
                      className={`font-mono-num text-[11px] font-bold ${
                        tx.coinsDelta > 0 ? 'text-[#FACC15]' : 'text-white'
                      }`}
                    >
                      {tx.coinsDelta !== 0
                        ? `${tx.coinsDelta > 0 ? '+' : ''}${tx.coinsDelta} Coins`
                        : tx.moneyLabel}
                    </div>
                    <div className="font-mono-num text-[9.5px] text-purple-200/60">
                      {tx.coinsDelta !== 0 ? tx.moneyLabel : tx.date}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Buy Coins Modal Sheet */}
      {activePanel === 'buy' && (
        <div className="absolute inset-x-0 bottom-0 z-30 bg-[#1B0B36]/98 backdrop-blur-lg border-t border-[#FACC15]/40 rounded-t-3xl p-3.5 space-y-2.5">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-[12.5px] font-bold text-white">Buy Vellora Coins</h4>
              <p className="text-[10px] text-purple-200/75">
                {region === 'nigeria' ? 'Paystack · Flutterwave · Bank' : 'Stripe · PayPal · Express'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActivePanel('none')}
              className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-white/80"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {COIN_PACKS.map((pack) => {
              const selected = pack.id === selectedPack.id;
              const price = region === 'nigeria' ? pack.ngnPrice : pack.usdPrice;
              return (
                <button
                  key={pack.id}
                  type="button"
                  onClick={() => setSelectedPackId(pack.id)}
                  className={`p-2 rounded-2xl border text-left transition-all ${
                    selected
                      ? 'border-[#FACC15] bg-[#FACC15]/15'
                      : 'border-purple-300/15 bg-[#29124E]'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <CoinIcon className="w-3.5 h-3.5" />
                    <span className="font-mono-num text-[12px] font-bold text-white">
                      {pack.coins.toLocaleString()}
                    </span>
                    {pack.bonus > 0 && (
                      <span className="text-[9px] font-bold text-[#FACC15]">+{pack.bonus}</span>
                    )}
                  </div>
                  <div className="font-mono-num text-[11px] font-bold text-[#FACC15] mt-1">
                    {price}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="space-y-1">
            <div className="text-[10px] font-semibold text-purple-200/75">Payment Method</div>
            <div className="grid grid-cols-3 gap-1.5">
              {rails.map((rail) => {
                const selected = rail.id === currentRail.id;
                return (
                  <button
                    key={rail.id}
                    type="button"
                    onClick={() => setSelectedRailId(rail.id)}
                    className={`py-1.5 px-1.5 rounded-xl border text-[10px] font-bold truncate ${
                      selected
                        ? 'border-[#FACC15] bg-[#FACC15] text-[#1A0B2E]'
                        : 'border-purple-300/20 bg-[#29124E] text-white/85'
                    }`}
                  >
                    {rail.label}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              const price = region === 'nigeria' ? selectedPack.ngnPrice : selectedPack.usdPrice;
              const totalCoins = selectedPack.coins + selectedPack.bonus;
              onBuyCoins(totalCoins, price, currentRail.label);
              setActivePanel('none');
              triggerFeedback(`Added +${totalCoins.toLocaleString()} Coins via ${currentRail.label}`);
            }}
            className="w-full py-2.5 rounded-xl bg-[#FACC15] hover:bg-[#FDE047] text-[#1A0B2E] font-bold text-[12px]"
          >
            Pay {region === 'nigeria' ? selectedPack.ngnPrice : selectedPack.usdPrice} with{' '}
            {currentRail.label}
          </button>
        </div>
      )}

      {/* Withdraw to Bank Modal Sheet */}
      {activePanel === 'withdraw' && (
        <div className="absolute inset-x-0 bottom-0 z-30 bg-[#1B0B36]/98 backdrop-blur-lg border-t border-[#FACC15]/40 rounded-t-3xl p-3.5 space-y-2.5">
          <div className="flex items-center justify-between">
            <h4 className="text-[12.5px] font-bold text-white">Withdraw Gift Earnings</h4>
            <button
              type="button"
              onClick={() => setActivePanel('none')}
              className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-white/80"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2">
            <div>
              <label className="block text-[10px] text-purple-200/75 mb-1">Destination Bank</label>
              <select
                value={withdrawBank}
                onChange={(e) => setWithdrawBank(e.target.value)}
                className="w-full bg-[#29124E] border border-purple-300/20 rounded-xl px-3 py-2 text-[11.5px] text-white focus:outline-none focus:border-[#FACC15]"
              >
                <option value="GTBank ·••• 7714">GTBank ·••• 7714 (NGN)</option>
                <option value="Access Bank ·••• 2041">Access Bank ·••• 2041 (NGN)</option>
                <option value="Wise USD ·••• 3910">Wise USD ·••• 3910 (Global)</option>
                <option value="Chase Checking ·••• 8821">Chase Checking ·••• 8821 (US)</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] text-purple-200/75 mb-1">
                Amount (USD equivalent · Max ${giftEarningsUsd.toFixed(0)})
              </label>
              <input
                type="number"
                min={10}
                max={Math.max(10, Math.floor(giftEarningsUsd))}
                value={withdrawAmount}
                onChange={(e) => setWithdrawAmount(e.target.value)}
                className="w-full bg-[#29124E] border border-purple-300/20 rounded-xl px-3 py-2 font-mono-num text-[12px] text-white focus:outline-none focus:border-[#FACC15]"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              const num = Math.min(giftEarningsUsd, Math.max(10, Number(withdrawAmount) || 50));
              onWithdraw(num, withdrawBank);
              setActivePanel('none');
              triggerFeedback(`Withdrawal of $${num.toFixed(2)} sent to ${withdrawBank}`);
            }}
            className="w-full py-2.5 rounded-xl bg-[#FACC15] hover:bg-[#FDE047] text-[#1A0B2E] font-bold text-[12px]"
          >
            Confirm Bank Payout
          </button>
        </div>
      )}

      {/* Bottom 5-Item Navigation */}
      <VelloraBottomBar
        activeTab="profile"
        onNavigateScreen={onNavigateScreen}
        onSubNotice={(msg) => triggerFeedback(msg)}
      />
    </div>
  );
};
