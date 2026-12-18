import React, { useEffect, useState } from 'react';
import {
  Check,
  Clock,
  FolderOpen,
  Gauge,
  Mic,
  Music2,
  RefreshCw,
  Sliders,
  Sparkles,
  Sticker,
  Type,
  X,
} from 'lucide-react';
import {
  CAMERA_FILTERS,
  MUSIC_TRACKS,
  ScreenId,
  VELLORA_ASSETS,
} from '../../data/velloraData';
import { MediaImage } from './PhoneFrame';

interface CreateVideoScreenProps {
  onNavigateScreen: (screen: ScreenId) => void;
  onPublishVideo: (caption: string, musicTitle: string) => void;
}

export const CreateVideoScreen: React.FC<CreateVideoScreenProps> = ({
  onNavigateScreen,
  onPublishVideo,
}) => {
  const [selectedSound, setSelectedSound] = useState(MUSIC_TRACKS[0]);
  const [singOverMic, setSingOverMic] = useState(true);
  const [speed, setSpeed] = useState<'0.5x' | '1x' | '2x' | '3x'>('1x');
  const [timer, setTimer] = useState<'Off' | '3s' | '10s'>('Off');
  const [beautyOn, setBeautyOn] = useState(true);
  const [activeFilter, setActiveFilter] = useState(CAMERA_FILTERS[1]);
  const [stickerText, setStickerText] = useState<string | null>('Lagos Studio');
  const [isRecording, setIsRecording] = useState(false);
  const [progress, setProgress] = useState(32);
  const [sheet, setSheet] = useState<'none' | 'music' | 'filters' | 'gallery' | 'post'>('none');
  const [postCaption, setPostCaption] = useState(
    'New acoustic session on Vellora! Singing over Lagos Nights #VelloraCreate'
  );
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!isRecording) return;
    const id = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          setIsRecording(false);
          setSheet('post');
          return 100;
        }
        return p + 4;
      });
    }, 180);
    return () => clearInterval(id);
  }, [isRecording]);

  const showNotice = (msg: string) => {
    setStatusNotice(msg);
    setTimeout(() => setStatusNotice((prev) => (prev === msg ? null : prev)), 2200);
  };

  const cycleSpeed = () => {
    const order: ('0.5x' | '1x' | '2x' | '3x')[] = ['0.5x', '1x', '2x', '3x'];
    const next = order[(order.indexOf(speed) + 1) % order.length];
    setSpeed(next);
    showNotice(`Speed set to ${next}`);
  };

  const cycleTimer = () => {
    const order: ('Off' | '3s' | '10s')[] = ['Off', '3s', '10s'];
    const next = order[(order.indexOf(timer) + 1) % order.length];
    setTimer(next);
    showNotice(`Timer: ${next}`);
  };

  return (
    <div className="relative flex-1 flex flex-col bg-[#140728] overflow-hidden">
      {/* Recording Progress Bar */}
      <div className="relative z-30 px-3 pt-1.5 pb-1 bg-transparent">
        <div className="w-full h-1.5 rounded-full bg-white/15 overflow-hidden">
          <div
            className="h-full bg-[#FACC15] transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Camera Viewfinder */}
      <div className="relative flex-1 mx-1.5 mb-1.5 rounded-[26px] overflow-hidden bg-[#1D0B3B]">
        <MediaImage
          src={VELLORA_ASSETS.createPreview}
          alt="Vellora Create Camera Viewfinder"
          fallbackLabel="Create Studio Camera"
          className="w-full h-full object-cover transition-all duration-300"
          style={{
            filter: `${activeFilter.cssFilter} ${beautyOn ? 'brightness(1.05)' : ''}`,
          }}
        />

        {/* Color tint overlay from active filter */}
        <div
          className="absolute inset-0 pointer-events-none transition-colors duration-300"
          style={{ backgroundColor: activeFilter.tintOverlay }}
        />

        {/* Top & bottom readability scrims */}
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#130624]/80 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#130624]/90 via-[#130624]/45 to-transparent pointer-events-none" />

        {/* Top Controls: Close + Add Sound + Flip */}
        <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onNavigateScreen('home')}
            className="w-8 h-8 rounded-full bg-[#1C0B38]/80 backdrop-blur-sm flex items-center justify-center text-white hover:text-[#FACC15]"
            aria-label="Close Create"
          >
            <X className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setSheet(sheet === 'music' ? 'none' : 'music')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#241046]/90 border border-[#FACC15]/40 text-white hover:border-[#FACC15] max-w-[175px]"
          >
            <Music2 className="w-3.5 h-3.5 text-[#FACC15] shrink-0" />
            <span className="text-[11px] font-semibold truncate">{selectedSound.title}</span>
          </button>

          <button
            type="button"
            onClick={() => showNotice('Switched camera lens')}
            className="w-8 h-8 rounded-full bg-[#1C0B38]/80 backdrop-blur-sm flex items-center justify-center text-white hover:text-[#FACC15]"
            aria-label="Flip camera"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

        {/* Interactive Overlay Text / Sticker */}
        {stickerText && (
          <div className="absolute top-16 left-4 z-10 pointer-events-none">
            <div className="px-3 py-1 rounded-xl bg-[#FACC15] text-[#1A0B2E] text-[11px] font-extrabold tracking-tight shadow-lg">
              {stickerText}
            </div>
          </div>
        )}

        {/* Toast notice */}
        {statusNotice && (
          <div className="absolute top-14 left-0 right-0 z-30 flex justify-center pointer-events-none">
            <span className="px-3 py-1 rounded-xl bg-[#271047]/95 border border-[#FACC15]/50 text-[10.5px] font-semibold text-[#FACC15]">
              {statusNotice}
            </span>
          </div>
        )}

        {/* Right Studio Rail */}
        <div className="absolute right-2.5 top-16 z-20 flex flex-col items-center gap-2.5">
          <button
            type="button"
            onClick={cycleSpeed}
            className="flex flex-col items-center gap-0.5 text-white hover:text-[#FACC15]"
          >
            <div className="w-9 h-9 rounded-full bg-[#1D0B3B]/80 backdrop-blur-sm border border-purple-300/20 flex items-center justify-center">
              <Gauge className="w-4 h-4 text-[#FACC15]" />
            </div>
            <span className="text-[9.5px] font-semibold">{speed}</span>
          </button>

          <button
            type="button"
            onClick={cycleTimer}
            className="flex flex-col items-center gap-0.5 text-white hover:text-[#FACC15]"
          >
            <div className="w-9 h-9 rounded-full bg-[#1D0B3B]/80 backdrop-blur-sm border border-purple-300/20 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
            <span className="text-[9.5px] font-semibold">{timer === 'Off' ? 'Timer' : timer}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setBeautyOn((b) => !b);
              showNotice(beautyOn ? 'Beauty filter off' : 'Beauty glow active');
            }}
            className="flex flex-col items-center gap-0.5 text-white"
          >
            <div
              className={`w-9 h-9 rounded-full backdrop-blur-sm border flex items-center justify-center ${
                beautyOn
                  ? 'bg-[#FACC15] text-[#1A0B2E] border-[#FACC15]'
                  : 'bg-[#1D0B3B]/80 text-white border-purple-300/20'
              }`}
            >
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="text-[9.5px] font-semibold">Beauty</span>
          </button>

          <button
            type="button"
            onClick={() => setSheet(sheet === 'filters' ? 'none' : 'filters')}
            className="flex flex-col items-center gap-0.5 text-white hover:text-[#FACC15]"
          >
            <div className="w-9 h-9 rounded-full bg-[#1D0B3B]/80 backdrop-blur-sm border border-purple-300/20 flex items-center justify-center">
              <Sliders className="w-4 h-4" />
            </div>
            <span className="text-[9.5px] font-semibold">Filters</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setStickerText((prev) =>
                prev === 'Lagos Studio' ? 'VELLORA LIVE' : prev ? null : 'Lagos Studio'
              )
            }
            className="flex flex-col items-center gap-0.5 text-white hover:text-[#FACC15]"
          >
            <div className="w-9 h-9 rounded-full bg-[#1D0B3B]/80 backdrop-blur-sm border border-purple-300/20 flex items-center justify-center">
              <Type className="w-4 h-4" />
            </div>
            <span className="text-[9.5px] font-semibold">Text</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSingOverMic((m) => !m);
              showNotice(singOverMic ? 'Mic muted' : 'Sing-over mic active');
            }}
            className="flex flex-col items-center gap-0.5 text-white"
          >
            <div
              className={`w-9 h-9 rounded-full backdrop-blur-sm border flex items-center justify-center ${
                singOverMic
                  ? 'bg-purple-600 text-white border-[#FACC15]/60'
                  : 'bg-[#1D0B3B]/80 text-white/60 border-purple-300/20'
              }`}
            >
              <Mic className="w-4 h-4" />
            </div>
            <span className="text-[9.5px] font-semibold">Sing</span>
          </button>
        </div>

        {/* Bottom Camera Controls */}
        <div className="absolute inset-x-0 bottom-3 z-20 px-4 flex flex-col items-center gap-2.5">
          {/* Duration selector */}
          <div className="flex items-center gap-4 text-[10.5px] font-semibold text-white/75">
            <span>15s</span>
            <span className="text-[#FACC15] border-b-2 border-[#FACC15] pb-0.5">60s</span>
            <span>3m</span>
            <button
              type="button"
              onClick={() => onNavigateScreen('live')}
              className="hover:text-[#FACC15]"
            >
              Live
            </button>
          </div>

          <div className="w-full flex items-center justify-between px-2">
            {/* Gallery Upload */}
            <button
              type="button"
              onClick={() => setSheet(sheet === 'gallery' ? 'none' : 'gallery')}
              className="flex flex-col items-center gap-1 text-white hover:text-[#FACC15]"
            >
              <div className="w-10 h-10 rounded-xl bg-[#29124E]/90 border border-purple-300/30 flex items-center justify-center">
                <FolderOpen className="w-4 h-4 text-[#FACC15]" />
              </div>
              <span className="text-[9.5px] font-semibold">Gallery</span>
            </button>

            {/* Big Yellow Record Button */}
            <button
              type="button"
              onClick={() => {
                if (isRecording) {
                  setIsRecording(false);
                } else {
                  if (progress >= 100) setProgress(0);
                  setIsRecording(true);
                }
              }}
              aria-label="Record video"
              className="w-[66px] h-[66px] rounded-full border-4 border-[#FACC15] p-1 flex items-center justify-center bg-[#150829]/40 transition-transform active:scale-95"
            >
              <div
                className={`transition-all duration-200 ${
                  isRecording
                    ? 'w-6 h-6 rounded-md bg-[#FACC15]'
                    : 'w-full h-full rounded-full bg-[#FACC15]'
                }`}
              />
            </button>

            {/* Post / Effects */}
            <button
              type="button"
              onClick={() => setSheet('post')}
              className="flex flex-col items-center gap-1 text-white"
            >
              <div className="w-10 h-10 rounded-xl bg-[#FACC15] text-[#1A0B2E] flex items-center justify-center font-bold shadow-md">
                <Check className="w-5 h-5 stroke-[2.6]" />
              </div>
              <span className="text-[9.5px] font-bold text-[#FACC15]">Next</span>
            </button>
          </div>
        </div>

        {/* Sub-Sheets inside Create Viewfinder */}
        {sheet === 'music' && (
          <div className="absolute inset-x-0 bottom-0 z-30 bg-[#1B0B36]/98 border-t border-[#FACC15]/30 rounded-t-3xl p-3.5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[12px] font-bold text-white">Choose Music · Sing Over</span>
              <button type="button" onClick={() => setSheet('none')} className="text-white/70">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-1.5 max-h-44 overflow-y-auto phone-scroll">
              {MUSIC_TRACKS.map((track) => {
                const active = track.id === selectedSound.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => {
                      setSelectedSound(track);
                      setSheet('none');
                      showNotice(`Sound: ${track.title}`);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left transition-colors ${
                      active
                        ? 'bg-[#FACC15] text-[#1A0B2E]'
                        : 'bg-[#29124E] text-white hover:bg-[#361866]'
                    }`}
                  >
                    <div>
                      <div className="text-[11.5px] font-bold">{track.title}</div>
                      <div className={`text-[10px] ${active ? 'text-[#1A0B2E]/75' : 'text-purple-200/70'}`}>
                        {track.artist} · {track.bpm} BPM
                      </div>
                    </div>
                    <span className="font-mono-num text-[10px] font-semibold">{track.duration}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {sheet === 'filters' && (
          <div className="absolute inset-x-0 bottom-0 z-30 bg-[#1B0B36]/98 border-t border-[#FACC15]/30 rounded-t-3xl p-3.5">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[12px] font-bold text-white">Studio Filters & Effects</span>
              <button type="button" onClick={() => setSheet('none')} className="text-white/70">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {CAMERA_FILTERS.map((f) => {
                const active = f.id === activeFilter.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      setActiveFilter(f);
                      showNotice(`Filter: ${f.name}`);
                    }}
                    className={`p-2 rounded-xl border text-center transition-all ${
                      active
                        ? 'border-[#FACC15] bg-[#FACC15]/15 text-[#FACC15]'
                        : 'border-purple-400/20 bg-[#29124E] text-white/80'
                    }`}
                  >
                    <Sticker className="w-4 h-4 mx-auto mb-1" />
                    <span className="block text-[10px] font-semibold truncate">{f.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {sheet === 'gallery' && (
          <div className="absolute inset-x-0 bottom-0 z-30 bg-[#1B0B36]/98 border-t border-[#FACC15]/30 rounded-t-3xl p-3.5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[12px] font-bold text-white">Upload from Gallery / Files</span>
              <button type="button" onClick={() => setSheet('none')} className="text-white/70">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2 mb-2">
              {[VELLORA_ASSETS.homeVideo, VELLORA_ASSETS.createPreview, VELLORA_ASSETS.liveStream].map(
                (src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => {
                      setSheet('post');
                      showNotice(`Imported clip #${idx + 1}`);
                    }}
                    className="aspect-[3/4] rounded-xl overflow-hidden border border-purple-300/25 hover:border-[#FACC15]"
                  >
                    <MediaImage src={src} alt={`Clip ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                )
              )}
            </div>
          </div>
        )}

        {sheet === 'post' && (
          <div className="absolute inset-x-0 bottom-0 z-30 bg-[#1B0B36]/98 border-t border-[#FACC15]/40 rounded-t-3xl p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[12.5px] font-bold text-white">Post to Vellora Feed</span>
              <button type="button" onClick={() => setSheet('none')} className="text-white/70">
                <X className="w-4 h-4" />
              </button>
            </div>
            <textarea
              rows={2}
              value={postCaption}
              onChange={(e) => setPostCaption(e.target.value)}
              className="w-full rounded-xl bg-[#29124E] border border-purple-300/20 p-2.5 text-[11.5px] text-white focus:outline-none focus:border-[#FACC15]"
            />
            <div className="flex items-center justify-between text-[10.5px] text-purple-200/80">
              <span>Sound: {selectedSound.title}</span>
              <span>Filter: {activeFilter.name}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                onPublishVideo(postCaption, selectedSound.title);
                setSheet('none');
              }}
              className="w-full py-2.5 rounded-xl bg-[#FACC15] hover:bg-[#FDE047] text-[#1A0B2E] font-bold text-[12px]"
            >
              Publish Video to Feed
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
