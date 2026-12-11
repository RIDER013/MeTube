import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Plus, BarChart2, Settings as SettingsIcon, ArrowLeft, Users, Eye } from 'lucide-react';

interface CreatorStudioProps {
  onOpenUpload: () => void;
  setCurrentTab: (tab: string) => void;
}

export const CreatorStudio: React.FC<CreatorStudioProps> = ({ onOpenUpload, setCurrentTab }) => {
  const { currentUser } = useAuth();
  const [activeView, setActiveView] = useState<'profile' | 'analytics' | 'settings'>('profile');
  const [avatarError, setAvatarError] = useState(false);

  const handleToggleTab = (tab: 'analytics' | 'settings') => {
    setActiveView((prev) => (prev === tab ? 'profile' : tab));
  };

  return (
    <div className="flex-1 bg-[#0f0f0f] text-white flex flex-col pb-20 md:pb-6 overflow-y-auto custom-scrollbar">
      <div className="px-3 sm:px-6 pt-3 pb-6 max-w-5xl mx-auto w-full flex-1 flex flex-col">
        {activeView === 'profile' && (
          <div className="w-full flex flex-col items-center animate-fadeIn">
            {/* Username at the very top center */}
            <h2 className="text-base sm:text-lg font-bold text-white tracking-wide text-center mb-1">
              {currentUser.username}
            </h2>

            {/* Organic Glowing Root-Wire Canvas (Profile -> Trunk -> Right-side Subscribers & Views -> Bottom Roots) */}
            <div className="relative w-full max-w-[430px] aspect-[400/580] select-none">
              {/* Realistic Glowing Tree-Root SVG Layer */}
              <svg
                viewBox="0 0 400 580"
                className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
                aria-hidden="true"
              >
                <defs>
                  {/* Wide Soft Atmospheric Glow */}
                  <filter id="root-outer-glow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="8" result="blur1" />
                    <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur2" />
                    <feMerge>
                      <feMergeNode in="blur1" />
                      <feMergeNode in="blur2" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>

                  {/* Tight Incandescent Vein Core Glow */}
                  <filter id="root-core-glow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="2.2" result="coreBlur" />
                    <feMerge>
                      <feMergeNode in="coreBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>

                  {/* Organic Root Bark / Luminous Body Gradient */}
                  <linearGradient id="root-bark-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#ff4d4d" />
                    <stop offset="22%" stopColor="#dc2626" />
                    <stop offset="55%" stopColor="#b91c1c" />
                    <stop offset="85%" stopColor="#991b1b" />
                    <stop offset="100%" stopColor="#450a0a" stopOpacity="0.2" />
                  </linearGradient>

                  {/* Branch Gradient (Trunk -> Card Socket) */}
                  <linearGradient id="branch-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#b91c1c" />
                    <stop offset="55%" stopColor="#ef4444" />
                    <stop offset="100%" stopColor="#ff7a66" />
                  </linearGradient>

                  {/* Hot Energy Filament Gradient */}
                  <linearGradient id="vein-filament-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#fff5f0" />
                    <stop offset="35%" stopColor="#ff9480" />
                    <stop offset="75%" stopColor="#ff4747" />
                    <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
                  </linearGradient>

                  {/* Ambient Radial Halo behind Profile */}
                  <radialGradient id="profile-aura" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#ef4444" stopOpacity="0.42" />
                    <stop offset="55%" stopColor="#b91c1c" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#0f0f0f" stopOpacity="0" />
                  </radialGradient>

                  {/* Radial Glow where Branches Connect into Cards */}
                  <radialGradient id="socket-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#ff8a75" stopOpacity="0.85" />
                    <stop offset="45%" stopColor="#ef4444" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Ambient Red Glow Behind Profile */}
                <circle cx="200" cy="84" r="78" fill="url(#profile-aura)" className="animate-root-breath" />

                {/* Connection Socket Ambient Glows on Left Edge of Subscribers & Views */}
                <circle cx="164" cy="266" r="24" fill="url(#socket-glow)" className="animate-root-breath" />
                <circle cx="164" cy="408" r="24" fill="url(#socket-glow)" className="animate-root-breath" />

                {/* === LAYER 1: THICK VARIABLE-WIDTH ORGANIC ROOT STRUCTURE (OUTER GLOW) === */}
                <g filter="url(#root-outer-glow)">
                  {/* Organic Variable-Thickness Root Collar Wrapping Around Profile (Thick knots & thin stretches) */}
                  <path
                    d="M 200 36
                       C 219 36, 237 43, 246 57
                       C 254 70, 254 90, 246 107
                       C 238 122, 222 133, 206 138
                       C 198 140, 190 139, 182 135
                       C 163 128, 151 114, 147 95
                       C 143 76, 149 55, 165 44
                       C 175 37, 188 36, 200 36 Z
                       M 200 40
                       C 188 40, 177 44, 169 52
                       C 158 63, 155 78, 157 93
                       C 160 109, 171 121, 186 126
                       C 195 129, 205 129, 214 125
                       C 228 119, 238 107, 242 93
                       C 245 79, 243 66, 236 56
                       C 228 45, 214 40, 200 40 Z"
                    fill="url(#root-bark-grad)"
                    fillRule="evenodd"
                  />

                  {/* Main Descending Root-Trunk (Variable Width Tapered Organic Silhouette from Profile to Bottom) */}
                  <path
                    d="M 190 130
                       C 184 150, 152 166, 122 188
                       C 94 209, 76 234, 77 268
                       C 78 308, 92 338, 84 378
                       C 77 415, 76 448, 87 488
                       C 95 516, 86 544, 79 572
                       L 83 572
                       C 92 545, 102 517, 94 486
                       C 84 449, 86 418, 93 381
                       C 101 340, 88 307, 88 269
                       C 88 238, 105 215, 132 196
                       C 163 174, 198 158, 207 132 Z"
                    fill="url(#root-bark-grad)"
                  />

                  {/* Branch 1: Organic Flared Root-Fork to Right Side -> Subscribers (y=266) */}
                  <path
                    d="M 84 244
                       C 96 258, 122 268, 166 263
                       L 166 269
                       C 122 276, 94 270, 82 276 Z"
                    fill="url(#branch-grad)"
                  />

                  {/* Branch 2: Organic Flared Root-Fork to Right Side -> Views (y=408) */}
                  <path
                    d="M 85 386
                       C 97 400, 124 410, 166 405
                       L 166 411
                       C 124 418, 95 412, 82 418 Z"
                    fill="url(#branch-grad)"
                  />
                </g>

                {/* === LAYER 2: INTERTWINED SECONDARY ROOT STRANDS & FINE TREE-ROOT TENDRILS === */}
                <g fill="none" strokeLinecap="round" filter="url(#root-core-glow)">
                  {/* Twisted Outer Root Strands Hugging the Profile Circle (Somewhere Thin, Somewhere Thick) */}
                  <path
                    d="M 152 68 C 142 54, 156 32, 184 30 C 212 28, 240 38, 250 62 C 258 82, 248 112, 224 129 C 206 141, 186 148, 166 164"
                    stroke="#ef4444"
                    strokeWidth="3.2"
                    opacity="0.9"
                  />
                  <path
                    d="M 244 76 C 256 92, 246 120, 222 134 C 204 144, 192 146, 178 158"
                    stroke="#dc2626"
                    strokeWidth="4.4"
                    opacity="0.85"
                  />
                  <path
                    d="M 164 124 C 146 112, 140 88, 148 64 C 154 46, 170 36, 192 34"
                    stroke="#f87171"
                    strokeWidth="2.1"
                    opacity="0.85"
                  />
                  {/* Delicate Organic Micro-Rootlets Curling Off Profile Collar */}
                  <path
                    d="M 150 78 C 138 74, 134 62, 139 51"
                    stroke="#ef4444"
                    strokeWidth="1.4"
                    opacity="0.7"
                  />
                  <path
                    d="M 248 64 C 258 58, 263 48, 258 39"
                    stroke="#f87171"
                    strokeWidth="1.3"
                    opacity="0.65"
                  />
                  <path
                    d="M 238 114 C 249 120, 253 130, 246 138"
                    stroke="#dc2626"
                    strokeWidth="1.5"
                    opacity="0.65"
                  />
                  <path
                    d="M 158 118 C 144 126, 138 136, 142 146"
                    stroke="#ef4444"
                    strokeWidth="1.4"
                    opacity="0.65"
                  />

                  {/* Braided Secondary Root Weaving Down Around the Main Trunk */}
                  <path
                    d="M 176 130 C 162 156, 128 168, 108 196 C 84 228, 70 258, 86 296 C 98 326, 104 358, 82 396 C 68 422, 74 456, 94 494 C 106 518, 102 544, 112 566"
                    stroke="#ef4444"
                    strokeWidth="2.4"
                    opacity="0.85"
                  />
                  <path
                    d="M 218 128 C 204 158, 174 172, 146 196 C 118 220, 96 236, 90 258"
                    stroke="#f87171"
                    strokeWidth="2.2"
                    opacity="0.8"
                  />

                  {/* Fine Organic Side Rootlets Sprouting Off the Main Trunk */}
                  <path
                    d="M 116 202 C 98 206, 86 200, 74 190"
                    stroke="#dc2626"
                    strokeWidth="1.5"
                    opacity="0.65"
                  />
                  <path
                    d="M 79 306 C 64 316, 56 328, 52 344"
                    stroke="#ef4444"
                    strokeWidth="1.4"
                    opacity="0.6"
                  />
                  <path
                    d="M 82 444 C 66 456, 58 470, 54 488"
                    stroke="#dc2626"
                    strokeWidth="1.5"
                    opacity="0.6"
                  />
                  <path
                    d="M 92 508 C 110 518, 120 532, 126 550"
                    stroke="#dc2626"
                    strokeWidth="1.4"
                    opacity="0.5"
                  />
                  <path
                    d="M 86 534 C 72 546, 64 558, 58 572"
                    stroke="#b91c1c"
                    strokeWidth="1.3"
                    opacity="0.45"
                  />

                  {/* Secondary Wrapping Tendrils Clasping Subscribers Branch (Branch 1) */}
                  <path
                    d="M 86 254 C 106 274, 134 278, 168 258"
                    stroke="#ff7a66"
                    strokeWidth="1.6"
                    opacity="0.85"
                  />
                  <path
                    d="M 94 274 C 118 282, 142 280, 172 276"
                    stroke="#dc2626"
                    strokeWidth="1.5"
                    opacity="0.75"
                  />
                  {/* Micro-root clasp gripping top-left & bottom-left of Subscribers box */}
                  <path
                    d="M 156 264 C 164 252, 174 244, 188 242"
                    stroke="#ff8a75"
                    strokeWidth="1.3"
                    opacity="0.75"
                  />
                  <path
                    d="M 156 268 C 164 280, 174 288, 188 290"
                    stroke="#ef4444"
                    strokeWidth="1.3"
                    opacity="0.7"
                  />

                  {/* Secondary Wrapping Tendrils Clasping Views Branch (Branch 2) */}
                  <path
                    d="M 86 396 C 106 416, 134 420, 168 400"
                    stroke="#ff7a66"
                    strokeWidth="1.6"
                    opacity="0.85"
                  />
                  <path
                    d="M 94 416 C 118 424, 142 422, 172 418"
                    stroke="#dc2626"
                    strokeWidth="1.5"
                    opacity="0.75"
                  />
                  {/* Micro-root clasp gripping top-left & bottom-left of Views box */}
                  <path
                    d="M 156 406 C 164 394, 174 386, 188 384"
                    stroke="#ff8a75"
                    strokeWidth="1.3"
                    opacity="0.75"
                  />
                  <path
                    d="M 156 410 C 164 422, 174 430, 188 432"
                    stroke="#ef4444"
                    strokeWidth="1.3"
                    opacity="0.7"
                  />
                </g>

                {/* === LAYER 3: BRIGHT INCANDESCENT CORE FILAMENTS & LIVE FLOWING ENERGY PULSES === */}
                <g fill="none" strokeLinecap="round" filter="url(#root-core-glow)">
                  {/* Glowing Inner Vein Around Profile Circle */}
                  <path
                    d="M 200 38 C 228 38, 248 58, 247 86 C 246 114, 224 134, 198 134 C 170 134, 150 112, 151 84 C 152 56, 174 38, 200 38"
                    stroke="#ffb4a2"
                    strokeWidth="1.4"
                    opacity="0.85"
                  />
                  <path
                    d="M 200 38 C 228 38, 248 58, 247 86 C 246 114, 224 134, 198 134 C 170 134, 150 112, 151 84 C 152 56, 174 38, 200 38"
                    stroke="#ffffff"
                    strokeWidth="1.6"
                    strokeDasharray="28 212"
                    className="animate-root-flow"
                  />

                  {/* Glowing Inner Vein Along Main Descending Trunk */}
                  <path
                    d="M 198 134 C 190 156, 158 172, 128 194 C 100 214, 82 238, 83 268 C 84 308, 96 340, 88 380 C 81 416, 81 448, 91 488 C 98 516, 89 544, 81 571"
                    stroke="url(#vein-filament-grad)"
                    strokeWidth="1.8"
                    opacity="0.9"
                  />
                  {/* Flowing Light Pulse Down Trunk */}
                  <path
                    d="M 198 134 C 190 156, 158 172, 128 194 C 100 214, 82 238, 83 268 C 84 308, 96 340, 88 380 C 81 416, 81 448, 91 488 C 98 516, 89 544, 81 571"
                    stroke="#fff5f2"
                    strokeWidth="2"
                    strokeDasharray="36 204"
                    className="animate-root-flow"
                  />

                  {/* Glowing Core Vein & Pulse into Subscribers Branch */}
                  <path
                    d="M 84 256 C 98 268, 124 272, 166 266"
                    stroke="#ffc9bd"
                    strokeWidth="1.6"
                    opacity="0.9"
                  />
                  <path
                    d="M 84 256 C 98 268, 124 272, 166 266"
                    stroke="#ffffff"
                    strokeWidth="1.8"
                    strokeDasharray="20 120"
                    className="animate-root-branch"
                  />

                  {/* Glowing Core Vein & Pulse into Views Branch */}
                  <path
                    d="M 85 398 C 99 410, 125 414, 166 408"
                    stroke="#ffc9bd"
                    strokeWidth="1.6"
                    opacity="0.9"
                  />
                  <path
                    d="M 85 398 C 99 410, 125 414, 166 408"
                    stroke="#ffffff"
                    strokeWidth="1.8"
                    strokeDasharray="20 120"
                    className="animate-root-branch"
                  />

                  {/* Luminous Root Junction Nodes */}
                  <circle cx="198" cy="133" r="3.5" fill="#ffd8cc" />
                  <circle cx="84" cy="259" r="3" fill="#ffd8cc" />
                  <circle cx="166" cy="266" r="3.2" fill="#fff1ed" />
                  <circle cx="85" cy="401" r="3" fill="#ffd8cc" />
                  <circle cx="166" cy="408" r="3.2" fill="#fff1ed" />
                </g>
              </svg>

              {/* Circular Profile Image Nestled Inside the Glowing Tree-Root Collar */}
              <div
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-[21.5%] aspect-square rounded-full p-[3px] bg-gradient-to-b from-red-500/70 via-red-900/50 to-red-600/80 shadow-[0_0_24px_rgba(239,68,68,0.45)] z-10"
                style={{ top: '14.48%' }}
              >
                {!avatarError && currentUser.avatar_url ? (
                  <img
                    src={currentUser.avatar_url}
                    alt={currentUser.username}
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarError(true)}
                    className="w-full h-full rounded-full object-cover bg-[#181818]"
                  />
                ) : (
                  <div className="w-full h-full rounded-full bg-[#1a1212] flex items-center justify-center text-xl font-bold text-red-400">
                    {currentUser.username?.[0]?.toUpperCase() || 'R'}
                  </div>
                )}
              </div>

              {/* Connected Node 1 (Right Side): Subscribers */}
              <button
                type="button"
                onClick={() => setActiveView('analytics')}
                style={{ top: '45.86%', left: '41.5%' }}
                className="absolute -translate-y-1/2 w-[55.5%] text-left group z-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-2xl"
              >
                <div className="relative overflow-hidden bg-[#151515]/95 backdrop-blur-md border border-red-500/30 group-hover:border-red-400/70 rounded-2xl px-4 py-3.5 shadow-[0_8px_28px_rgba(0,0,0,0.65),0_0_18px_rgba(239,68,68,0.16)] transition-all duration-200 group-active:scale-[0.98]">
                  {/* Subtle glowing rim where the root connects on left */}
                  <div className="pointer-events-none absolute -left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-red-500/25 blur-md" />
                  <div className="relative flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#b5b5b5]">Subscribers</span>
                    <Users className="w-4 h-4 text-red-400/90 shrink-0" />
                  </div>
                  <p className="relative mt-1.5 text-2xl sm:text-3xl font-bold text-white font-mono tabular-nums tracking-tight">
                    0
                  </p>
                  <p className="relative text-[11px] text-[#888] mt-0.5">Last 90 days</p>
                </div>
              </button>

              {/* Connected Node 2 (Right Side): Views */}
              <button
                type="button"
                onClick={() => setActiveView('analytics')}
                style={{ top: '70.34%', left: '41.5%' }}
                className="absolute -translate-y-1/2 w-[55.5%] text-left group z-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-2xl"
              >
                <div className="relative overflow-hidden bg-[#151515]/95 backdrop-blur-md border border-red-500/30 group-hover:border-red-400/70 rounded-2xl px-4 py-3.5 shadow-[0_8px_28px_rgba(0,0,0,0.65),0_0_18px_rgba(239,68,68,0.16)] transition-all duration-200 group-active:scale-[0.98]">
                  {/* Subtle glowing rim where the root connects on left */}
                  <div className="pointer-events-none absolute -left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-red-500/25 blur-md" />
                  <div className="relative flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#b5b5b5]">Views</span>
                    <Eye className="w-4 h-4 text-red-400/90 shrink-0" />
                  </div>
                  <p className="relative mt-1.5 text-2xl sm:text-3xl font-bold text-white font-mono tabular-nums tracking-tight">
                    0
                  </p>
                  <p className="relative text-[11px] text-[#888] mt-0.5">Last 90 days</p>
                </div>
              </button>
            </div>
          </div>
        )}

        {activeView === 'analytics' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveView('profile')}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-[#181818] hover:bg-[#272727] text-white transition-colors"
                aria-label="Back to Profile"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h2 className="text-lg font-bold text-white">Channel Analytics</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 bg-[#181818] border border-[#272727] rounded-2xl space-y-2">
                <span className="text-xs text-[#aaa]">Total Subscribers (Last 90 days)</span>
                <p className="text-2xl font-bold font-mono tabular-nums text-white">0</p>
              </div>
              <div className="p-5 bg-[#181818] border border-[#272727] rounded-2xl space-y-2">
                <span className="text-xs text-[#aaa]">Total Views (Last 90 days)</span>
                <p className="text-2xl font-bold font-mono tabular-nums text-white">0</p>
              </div>
            </div>
          </div>
        )}

        {activeView === 'settings' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveView('profile')}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-[#181818] hover:bg-[#272727] text-white transition-colors"
                aria-label="Back to Profile"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h2 className="text-lg font-bold text-white">Channel Settings</h2>
            </div>
            <div className="p-5 bg-[#181818] border border-[#272727] rounded-2xl space-y-3">
              <p className="text-xs text-[#aaa]">Manage your channel preferences, notifications, and privacy.</p>
              <button
                type="button"
                onClick={() => setCurrentTab('settings')}
                className="px-4 py-2.5 bg-red-600 hover:bg-red-500 text-white text-xs font-bold rounded-xl transition-colors"
              >
                Open Full Settings
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 3-Item Bottom Ribbon: Plus, Analytics, Settings */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#181818] border-t border-[#272727] grid grid-cols-3 h-16 items-center px-2">
        <button
          type="button"
          onClick={onOpenUpload}
          className="flex flex-col items-center justify-center h-full text-[#aaa] hover:text-white transition-colors"
        >
          <Plus className="w-5 h-5 mb-1 text-red-500" />
          <span className="text-[10px] tracking-tight">Create</span>
        </button>

        <button
          type="button"
          onClick={() => handleToggleTab('analytics')}
          className={`flex flex-col items-center justify-center h-full transition-colors ${
            activeView === 'analytics' ? 'text-red-500 font-bold' : 'text-[#aaa] hover:text-white'
          }`}
        >
          <BarChart2 className="w-5 h-5 mb-1" />
          <span className="text-[10px] tracking-tight">Analytics</span>
        </button>

        <button
          type="button"
          onClick={() => handleToggleTab('settings')}
          className={`flex flex-col items-center justify-center h-full transition-colors ${
            activeView === 'settings' ? 'text-red-500 font-bold' : 'text-[#aaa] hover:text-white'
          }`}
        >
          <SettingsIcon className="w-5 h-5 mb-1" />
          <span className="text-[10px] tracking-tight">Settings</span>
        </button>
      </nav>
    </div>
  );
};
