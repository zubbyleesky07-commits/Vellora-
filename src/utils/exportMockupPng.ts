import {
  SCREEN_SPECS,
  ScreenId,
  VELLORA_ASSETS,
  VELLORA_GIFTS,
} from '../data/velloraData';

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
  trimYRatio = 0
) {
  const usableTop = img.height * trimYRatio;
  const usableH = img.height * (1 - trimYRatio * 2);
  const imgRatio = img.width / usableH;
  const boxRatio = w / h;
  let sx = 0;
  let sy = usableTop;
  let sw = img.width;
  let sh = usableH;

  if (imgRatio > boxRatio) {
    sw = usableH * boxRatio;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / boxRatio;
    sy = usableTop + (usableH - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

async function drawPhoneScreen(
  ctx: CanvasRenderingContext2D,
  screenId: ScreenId,
  x: number,
  y: number,
  w: number,
  h: number,
  coinBalance: number,
  giftEarningsUsd: number
) {
  // Outer phone chassis
  ctx.save();
  roundRect(ctx, x, y, w, h, 36);
  ctx.fillStyle = '#1E1038';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#6B21A8';
  ctx.stroke();

  // Inner screen
  const pad = 8;
  const sx = x + pad;
  const sy = y + pad;
  const sw = w - pad * 2;
  const sh = h - pad * 2;

  roundRect(ctx, sx, sy, sw, sh, 28);
  ctx.clip();

  ctx.fillStyle = '#150829';
  ctx.fillRect(sx, sy, sw, sh);

  if (screenId === 'home') {
    const img = await loadImage(VELLORA_ASSETS.homeVideo);
    if (img) drawCoverImage(ctx, img, sx, sy, sw, sh - 54);
    const grad = ctx.createLinearGradient(0, sy + sh - 220, 0, sy + sh - 54);
    grad.addColorStop(0, 'rgba(18,5,34,0)');
    grad.addColorStop(1, 'rgba(18,5,34,0.94)');
    ctx.fillStyle = grad;
    ctx.fillRect(sx, sy + sh - 220, sw, 166);

    // Top bar
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 12px sans-serif';
    ctx.fillText('Following', sx + 16, sy + 42);
    ctx.fillStyle = '#FACC15';
    ctx.fillText('For You', sx + 82, sy + 42);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText('Live', sx + 138, sy + 42);

    // Coin pill
    roundRect(ctx, sx + sw - 86, sy + 27, 72, 22, 11);
    ctx.fillStyle = 'rgba(36,16,69,0.9)';
    ctx.fill();
    ctx.fillStyle = '#FACC15';
    ctx.font = '700 11px monospace';
    ctx.fillText(`${coinBalance.toLocaleString()}`, sx + sw - 64, sy + 42);

    // Bottom info
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 13px sans-serif';
    ctx.fillText('@amara.vibes', sx + 16, sy + sh - 106);
    ctx.fillStyle = 'rgba(255,255,255,0.88)';
    ctx.font = '400 11px sans-serif';
    ctx.fillText('Golden hour choreography in Lagos', sx + 16, sy + sh - 88);
    ctx.fillStyle = '#FACC15';
    ctx.font = '600 10.5px sans-serif';
    ctx.fillText('Afro Sunsets · Original Mix', sx + 16, sy + sh - 70);

    // Gift button on right
    ctx.beginPath();
    ctx.arc(sx + sw - 28, sy + sh - 124, 18, 0, Math.PI * 2);
    ctx.fillStyle = '#FACC15';
    ctx.fill();
    ctx.fillStyle = '#1A0B2E';
    ctx.font = '700 10px sans-serif';
    ctx.fillText('GIFT', sx + sw - 40, sy + sh - 120);

    // Bottom nav bar
    ctx.fillStyle = '#140729';
    ctx.fillRect(sx, sy + sh - 54, sw, 54);
    roundRect(ctx, sx + sw / 2 - 22, sy + sh - 44, 44, 30, 10);
    ctx.fillStyle = '#FACC15';
    ctx.fill();
    ctx.fillStyle = '#1A0B2E';
    ctx.font = '700 20px sans-serif';
    ctx.fillText('+', sx + sw / 2 - 6, sy + sh - 22);
  } else if (screenId === 'create') {
    const img = await loadImage(VELLORA_ASSETS.createPreview);
    if (img) drawCoverImage(ctx, img, sx, sy, sw, sh);
    const grad = ctx.createLinearGradient(0, sy + sh - 170, 0, sy + sh);
    grad.addColorStop(0, 'rgba(18,5,34,0)');
    grad.addColorStop(1, 'rgba(18,5,34,0.92)');
    ctx.fillStyle = grad;
    ctx.fillRect(sx, sy + sh - 170, sw, 170);

    // Top Add Sound
    roundRect(ctx, sx + sw / 2 - 72, sy + 28, 144, 26, 13);
    ctx.fillStyle = 'rgba(36,16,70,0.92)';
    ctx.fill();
    ctx.fillStyle = '#FACC15';
    ctx.font = '600 11px sans-serif';
    ctx.fillText('Lagos Nights · Sing Over', sx + sw / 2 - 58, sy + 45);

    // Studio Rail labels
    const tools = ['1x', 'Timer', 'Beauty', 'Filters', 'Text', 'Sing'];
    tools.forEach((t, i) => {
      ctx.beginPath();
      ctx.arc(sx + sw - 26, sy + 94 + i * 44, 15, 0, Math.PI * 2);
      ctx.fillStyle = t === 'Beauty' ? '#FACC15' : 'rgba(29,11,59,0.85)';
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '600 9px sans-serif';
      ctx.fillText(t, sx + sw - 38, sy + 118 + i * 44);
    });

    // Record button
    ctx.beginPath();
    ctx.arc(sx + sw / 2, sy + sh - 54, 28, 0, Math.PI * 2);
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#FACC15';
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(sx + sw / 2, sy + sh - 54, 21, 0, Math.PI * 2);
    ctx.fillStyle = '#FACC15';
    ctx.fill();

    // Gallery button
    roundRect(ctx, sx + 22, sy + sh - 72, 36, 36, 10);
    ctx.fillStyle = '#29124E';
    ctx.fill();
    ctx.fillStyle = '#FACC15';
    ctx.font = '600 9px sans-serif';
    ctx.fillText('Gallery', sx + 24, sy + sh - 24);
  } else if (screenId === 'live') {
    const img = await loadImage(VELLORA_ASSETS.liveStream);
    if (img) drawCoverImage(ctx, img, sx, sy, sw, sh, 0.16);
    const topGrad = ctx.createLinearGradient(0, sy, 0, sy + 100);
    topGrad.addColorStop(0, 'rgba(19,5,37,0.92)');
    topGrad.addColorStop(1, 'rgba(19,5,37,0)');
    ctx.fillStyle = topGrad;
    ctx.fillRect(sx, sy, sw, 100);

    const botGrad = ctx.createLinearGradient(0, sy + sh - 230, 0, sy + sh);
    botGrad.addColorStop(0, 'rgba(18,5,34,0)');
    botGrad.addColorStop(1, 'rgba(18,5,34,0.96)');
    ctx.fillStyle = botGrad;
    ctx.fillRect(sx, sy + sh - 230, sw, 230);

    // Host pill
    roundRect(ctx, sx + 14, sy + 28, 146, 30, 15);
    ctx.fillStyle = 'rgba(35,14,68,0.92)';
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 11px sans-serif';
    ctx.fillText('@dj.maya · 14.2K', sx + 26, sy + 47);

    // LIVE badge
    roundRect(ctx, sx + sw - 64, sy + 30, 50, 24, 12);
    ctx.fillStyle = '#FACC15';
    ctx.fill();
    ctx.fillStyle = '#1A0B2E';
    ctx.font = '800 10px sans-serif';
    ctx.fillText('LIVE', sx + sw - 50, sy + 46);

    // Gift banner
    roundRect(ctx, sx + 14, sy + sh - 156, 200, 38, 14);
    ctx.fillStyle = 'rgba(59,24,107,0.95)';
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 10.5px sans-serif';
    ctx.fillText('@kofi.studio sent Crown', sx + 24, sy + sh - 139);
    ctx.fillStyle = '#FACC15';
    ctx.font = '700 9.5px monospace';
    ctx.fillText('+500 Coins to Host', sx + 24, sy + sh - 125);

    // Bottom comment & gift button
    roundRect(ctx, sx + 14, sy + sh - 54, sw - 76, 32, 16);
    ctx.fillStyle = 'rgba(36,16,70,0.92)';
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.font = '400 11px sans-serif';
    ctx.fillText('Comment live...', sx + 28, sy + sh - 34);

    ctx.beginPath();
    ctx.arc(sx + sw - 34, sy + sh - 38, 17, 0, Math.PI * 2);
    ctx.fillStyle = '#FACC15';
    ctx.fill();
  } else {
    // Wallet
    ctx.fillStyle = '#190A33';
    ctx.fillRect(sx, sy, sw, 68);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 14px sans-serif';
    ctx.fillText('Vellora Wallet', sx + 16, sy + 44);
    ctx.fillStyle = '#FACC15';
    ctx.font = '700 10px sans-serif';
    ctx.fillText('Nigeria + Global', sx + sw - 96, sy + 44);

    // Hero card
    roundRect(ctx, sx + 14, sy + 80, sw - 28, 146, 22);
    ctx.fillStyle = '#2F135E';
    ctx.fill();
    ctx.fillStyle = 'rgba(233,213,255,0.8)';
    ctx.font = '500 11px sans-serif';
    ctx.fillText('Coin Balance', sx + 28, sy + 106);
    ctx.fillStyle = '#FACC15';
    ctx.font = '800 24px monospace';
    ctx.fillText(`${coinBalance.toLocaleString()}`, sx + 28, sy + 136);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 13px monospace';
    ctx.fillText(`Gift Earnings: $${giftEarningsUsd.toFixed(2)}`, sx + 28, sy + 160);

    // Buy & Withdraw
    roundRect(ctx, sx + 28, sy + 178, (sw - 68) / 2, 34, 10);
    ctx.fillStyle = '#FACC15';
    ctx.fill();
    ctx.fillStyle = '#1A0B2E';
    ctx.font = '700 11px sans-serif';
    ctx.fillText('Buy Coins', sx + 48, sy + 199);

    roundRect(ctx, sx + 38 + (sw - 68) / 2, sy + 178, (sw - 68) / 2, 34, 10);
    ctx.fillStyle = '#1A0B2E';
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 11px sans-serif';
    ctx.fillText('Withdraw', sx + 58 + (sw - 68) / 2, sy + 199);

    // Payment rails bar
    roundRect(ctx, sx + 14, sy + 240, sw - 28, 48, 14);
    ctx.fillStyle = '#210E42';
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 10.5px sans-serif';
    ctx.fillText('Paystack · Flutterwave · Stripe · PayPal', sx + 26, sy + 262);
    ctx.fillStyle = '#FACC15';
    ctx.font = '500 9.5px sans-serif';
    ctx.fillText('Zero credit system · Coins only', sx + 26, sy + 277);

    // History rows
    const rows = [
      ['Crown from @chloe.ldn', '+500 Coins'],
      ['500 Coins via Paystack', '₦10,800'],
      ['Sport Car from @tunde_ng', '+1,500 Coins'],
      ['Bank Payout · GTBank', '-$120.00'],
    ];
    rows.forEach((r, idx) => {
      const ry = sy + 306 + idx * 48;
      roundRect(ctx, sx + 14, ry, sw - 28, 40, 12);
      ctx.fillStyle = '#1F0D3E';
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '600 10.5px sans-serif';
      ctx.fillText(r[0], sx + 26, ry + 24);
      ctx.fillStyle = '#FACC15';
      ctx.font = '700 10.5px monospace';
      ctx.fillText(r[1], sx + sw - 94, ry + 24);
    });
  }

  // Status bar text overlay
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 10px monospace';
  ctx.fillText('9:41', sx + 18, sy + 18);
  roundRect(ctx, sx + sw / 2 - 34, sy + 7, 68, 16, 8);
  ctx.fillStyle = '#090312';
  ctx.fill();

  ctx.restore();
}

export async function exportVelloraBoardPng(
  screens: ScreenId[],
  coinBalance: number,
  giftEarningsUsd: number,
  filename: string
): Promise<void> {
  const isSingle = screens.length === 1;
  const width = isSingle ? 760 : 1600;
  const height = isSingle ? 980 : 920;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Deep royal plum canvas background
  ctx.fillStyle = '#0D0618';
  ctx.fillRect(0, 0, width, height);

  // Header branding
  const logoImg = await loadImage(VELLORA_ASSETS.logo);
  if (logoImg) {
    ctx.save();
    roundRect(ctx, 48, 36, 48, 48, 12);
    ctx.clip();
    ctx.drawImage(logoImg, 48, 36, 48, 48);
    ctx.restore();
  }

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 28px sans-serif';
  ctx.fillText('VELLORA', 112, 62);
  ctx.fillStyle = '#FACC15';
  ctx.font = '600 14px sans-serif';
  ctx.fillText(
    isSingle
      ? `${SCREEN_SPECS[screens[0]].title} · Mobile UI Mockup`
      : 'Global Social Video App · Purple & Yellow UI Mockups',
    112,
    84
  );

  // Gift tier strip in top-right on board view
  if (!isSingle) {
    ctx.save();
    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(233,213,255,0.75)';
    ctx.font = '600 13px sans-serif';
    const giftSummary = VELLORA_GIFTS.map((g) => `${g.name} ${g.coins}`).join('  ·  ');
    ctx.fillText(`Coins Gifts: ${giftSummary}`, width - 48, 68);
    ctx.restore();
  }

  const phoneW = isSingle ? 340 : 320;
  const phoneH = isSingle ? 690 : 650;
  const gap = 56;
  const totalW = screens.length * phoneW + (screens.length - 1) * gap;
  const startX = (width - totalW) / 2;
  const startY = 128;

  for (let i = 0; i < screens.length; i++) {
    const id = screens[i];
    const px = startX + i * (phoneW + gap);
    await drawPhoneScreen(ctx, id, px, startY, phoneW, phoneH, coinBalance, giftEarningsUsd);

    const spec = SCREEN_SPECS[id];
    ctx.fillStyle = '#FACC15';
    ctx.font = '700 13px monospace';
    ctx.fillText(spec.index, px + 4, startY + phoneH + 34);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 18px sans-serif';
    ctx.fillText(spec.title, px + 32, startY + phoneH + 34);
    ctx.fillStyle = 'rgba(216,180,254,0.8)';
    ctx.font = '400 12.5px sans-serif';
    ctx.fillText(spec.subtitle.slice(0, 44), px + 4, startY + phoneH + 56);
  }

  const url = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
