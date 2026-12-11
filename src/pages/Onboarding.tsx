import React, { useState, useMemo } from 'react';
import {
  Gamepad2,
  Cpu,
  Music2,
  Clapperboard,
  Trophy,
  UtensilsCrossed,
  Compass,
  GraduationCap,
  Briefcase,
  Palette,
  Trees,
  Sun,
  LayoutGrid,
  Check,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import {
  INTEREST_CATEGORIES,
  InterestId,
  DashboardTheme,
  getDashboardThemesForInterests,
} from '../data/onboardingThemes';
import { useAuth } from '../context/AuthContext';

const INTEREST_ICONS: Record<InterestId, React.ComponentType<{ className?: string }>> = {
  gaming: Gamepad2,
  technology: Cpu,
  music: Music2,
  entertainment: Clapperboard,
  sport: Trophy,
  food: UtensilsCrossed,
  travel: Compass,
  education: GraduationCap,
  business: Briefcase,
  art: Palette,
  nature: Trees,
  lifestyle: Sun,
  other: LayoutGrid,
};

/**
 * Live mini-preview rendering an authentic visual miniature of each RiderHub dashboard theme
 * reflecting its real color tokens and layout style.
 */
const DashboardMiniPreview: React.FC<{
  theme: DashboardTheme;
  chipLabels: string[];
}> = ({ theme, chipLabels }) => {
  return (
    <div
      className="w-full aspect-[16/10] rounded-2xl overflow-hidden border flex flex-col relative select-none"
      style={{
        backgroundColor: theme.bg,
        borderColor: theme.border,
      }}
    >
      {/* Subtle Theme Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 -right-8 w-28 h-28 rounded-full blur-2xl"
        style={{ backgroundColor: theme.heroGlow }}
      />

      {/* Mini Header */}
      <div
        className="h-6 px-2.5 flex items-center justify-between border-b shrink-0 relative z-10"
        style={{ backgroundColor: theme.surface, borderColor: theme.border }}
      >
        <div className="flex items-center gap-1.5">
          <span
            className="w-3.5 h-3.5 rounded flex items-center justify-center text-[8px] font-black italic"
            style={{ backgroundColor: theme.accent, color: theme.accentText }}
          >
            R
          </span>
          <span className="text-[8px] font-extrabold tracking-tight" style={{ color: theme.text }}>
            RiderHub
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span
            className="w-10 h-2.5 rounded-full"
            style={{ backgroundColor: theme.surfaceElevated }}
          />
          <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: theme.accent }}
          />
        </div>
      </div>

      {/* Mini Body */}
      <div className="flex flex-1 min-h-0 relative z-10">
        {/* Mini Sidebar */}
        <div
          className="w-8 border-r py-2 flex flex-col items-center gap-2 shrink-0"
          style={{ backgroundColor: theme.surface, borderColor: theme.border }}
        >
          <span className="w-4 h-1.5 rounded-full" style={{ backgroundColor: theme.accent }} />
          <span className="w-4 h-1.5 rounded-full opacity-50" style={{ backgroundColor: theme.muted }} />
          <span className="w-4 h-1.5 rounded-full opacity-35" style={{ backgroundColor: theme.muted }} />
          <span className="w-4 h-1.5 rounded-full opacity-35" style={{ backgroundColor: theme.muted }} />
        </div>

        {/* Mini Main Feed Area */}
        <div className="flex-1 p-2 flex flex-col gap-1.5 min-w-0">
          {/* Interest Chips Row */}
          <div className="flex items-center gap-1 overflow-hidden shrink-0">
            <span
              className="px-1.5 py-0.5 rounded text-[6.5px] font-bold whitespace-nowrap"
              style={{ backgroundColor: theme.accent, color: theme.accentText }}
            >
              All
            </span>
            {chipLabels.slice(0, 3).map((label) => (
              <span
                key={label}
                className="px-1.5 py-0.5 rounded text-[6.5px] font-medium whitespace-nowrap truncate"
                style={{ backgroundColor: theme.surfaceElevated, color: theme.text }}
              >
                {label}
              </span>
            ))}
          </div>

          {/* Layout-Specific Feed Representation */}
          {theme.layoutStyle === 'spotlight' && (
            <div className="flex-1 flex flex-col gap-1.5 min-h-0">
              <div
                className="h-[52%] rounded-lg p-2 flex flex-col justify-end border"
                style={{
                  background: `linear-gradient(135deg, ${theme.surfaceElevated} 0%, ${theme.accentSoft} 100%)`,
                  borderColor: theme.border,
                }}
              >
                <div className="w-2/3 h-1.5 rounded-full mb-1" style={{ backgroundColor: theme.text }} />
                <div className="w-1/3 h-1 rounded-full opacity-60" style={{ backgroundColor: theme.muted }} />
              </div>
              <div className="flex-1 grid grid-cols-3 gap-1.5">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="rounded-md border"
                    style={{ backgroundColor: theme.surface, borderColor: theme.border }}
                  />
                ))}
              </div>
            </div>
          )}

          {theme.layoutStyle === 'cinema' && (
            <div className="flex-1 grid grid-cols-2 gap-1.5 min-h-0">
              {[0, 1].map((i) => (
                <div key={i} className="flex flex-col gap-1">
                  <div
                    className="flex-1 rounded-lg border"
                    style={{
                      background:
                        i === 0
                          ? `linear-gradient(135deg, ${theme.surfaceElevated}, ${theme.accentSoft})`
                          : theme.surfaceElevated,
                      borderColor: theme.border,
                    }}
                  />
                  <div className="w-4/5 h-1.5 rounded-full" style={{ backgroundColor: theme.text }} />
                  <div className="w-1/2 h-1 rounded-full opacity-60" style={{ backgroundColor: theme.muted }} />
                </div>
              ))}
            </div>
          )}

          {theme.layoutStyle === 'magazine' && (
            <div className="flex-1 grid grid-cols-3 gap-1.5 min-h-0">
              <div
                className="col-span-2 rounded-lg p-1.5 flex flex-col justify-end border"
                style={{
                  background: `linear-gradient(145deg, ${theme.surfaceElevated}, ${theme.accentSoft})`,
                  borderColor: theme.border,
                }}
              >
                <div className="w-3/4 h-1.5 rounded-full mb-1" style={{ backgroundColor: theme.text }} />
                <div className="w-1/2 h-1 rounded-full opacity-65" style={{ backgroundColor: theme.muted }} />
              </div>
              <div className="flex flex-col gap-1.5">
                <div
                  className="flex-1 rounded-md border"
                  style={{ backgroundColor: theme.surface, borderColor: theme.border }}
                />
                <div
                  className="flex-1 rounded-md border"
                  style={{ backgroundColor: theme.surface, borderColor: theme.border }}
                />
              </div>
            </div>
          )}

          {(theme.layoutStyle === 'grid' || theme.layoutStyle === 'compact') && (
            <div
              className={`flex-1 grid gap-1.5 min-h-0 ${
                theme.layoutStyle === 'compact' ? 'grid-cols-3' : 'grid-cols-2'
              }`}
            >
              {(theme.layoutStyle === 'compact' ? [0, 1, 2, 3, 4, 5] : [0, 1, 2, 3]).map((i) => (
                <div key={i} className="flex flex-col gap-1">
                  <div
                    className="flex-1 rounded-md border"
                    style={{
                      backgroundColor: i === 0 ? theme.accentSoft : theme.surfaceElevated,
                      borderColor: theme.border,
                    }}
                  />
                  <div className="w-3/4 h-1 rounded-full opacity-75" style={{ backgroundColor: theme.text }} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const Onboarding: React.FC = () => {
  const { interests: savedInterests, dashboardThemeId, completeOnboarding } = useAuth();
  const [step, setStep] = useState<'interests' | 'dashboard'>('interests');
  const [selectedInterests, setSelectedInterests] = useState<string[]>(savedInterests);
  const [selectedThemeId, setSelectedThemeId] = useState<string>(dashboardThemeId);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [saving, setSaving] = useState(false);

  const recommendedThemes = useMemo(
    () => getDashboardThemesForInterests(selectedInterests),
    [selectedInterests]
  );

  const selectedLabels = useMemo(
    () =>
      INTEREST_CATEGORIES.filter((c) => selectedInterests.includes(c.id)).map((c) => c.label),
    [selectedInterests]
  );

  const toggleInterest = (id: InterestId) => {
    setSelectedInterests((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleNext = () => {
    if (selectedInterests.length === 0) return;
    const themes = getDashboardThemesForInterests(selectedInterests);
    if (!themes.some((t) => t.id === selectedThemeId)) {
      setSelectedThemeId(themes[0].id);
    }
    setStep('dashboard');
  };

  const handleContinue = async () => {
    setSaving(true);
    try {
      const chosenId = recommendedThemes.some((t) => t.id === selectedThemeId)
        ? selectedThemeId
        : recommendedThemes[0].id;
      await completeOnboarding(selectedInterests, chosenId);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#070812] text-[#f8fafc] flex flex-col relative overflow-x-hidden selection:bg-cyan-400 selection:text-slate-950">
      {/* Dark Neon Esports Arena Atmosphere: Subtle Grid + Directional Stage Glows */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        {/* Precision Arena Micro-Grid */}
        <div
          className="absolute inset-0 opacity-75"
          style={{
            backgroundImage:
              'linear-gradient(rgba(148, 163, 184, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.06) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
            maskImage:
              'radial-gradient(ellipse 85% 75% at 50% 35%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.4) 65%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 85% 75% at 50% 35%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.4) 65%, transparent 100%)',
          }}
        />
        {/* Top-Left Electric Indigo Arena Floodlight */}
        <div
          className="absolute -top-36 -left-24 w-[440px] h-[440px] rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(99, 102, 241, 0.28) 0%, transparent 70%)' }}
        />
        {/* Top-Right Cyan Arena Floodlight */}
        <div
          className="absolute -top-28 -right-24 w-[420px] h-[420px] rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(6, 182, 212, 0.24) 0%, transparent 70%)' }}
        />
        {/* Lower Center Ambient Stage Glow */}
        <div
          className="absolute bottom-[-160px] left-1/2 -translate-x-1/2 w-[560px] h-[300px] rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(79, 70, 229, 0.22) 0%, transparent 72%)' }}
        />
      </div>

      {/* Main Scrollable Stage */}
      <div className="relative z-10 flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-28">
        {step === 'interests' ? (
          <div>
            <header className="text-center mb-7">
              <h1
                className="text-2xl sm:text-3xl font-extrabold tracking-[0.01em] text-[#f8fafc]"
                style={{ textWrap: 'balance' }}
              >
                What do you like?
              </h1>
            </header>

            {/* 13 Visual Category Cards — Multi-Select */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5 sm:gap-4">
              {INTEREST_CATEGORIES.map((category) => {
                const Icon = INTEREST_ICONS[category.id];
                const isSelected = selectedInterests.includes(category.id);
                const showCustomImage = Boolean(category.iconImage && !failedImages[category.id]);

                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => toggleInterest(category.id)}
                    aria-pressed={isSelected}
                    className={`group relative rounded-2xl p-4 min-h-[138px] flex flex-col items-center justify-center gap-3 text-center transition-all duration-150 cursor-pointer border backdrop-blur-md focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      isSelected
                        ? 'bg-[#141a35]/95 border-cyan-400 shadow-[0_0_0_1px_rgba(34,211,238,0.45),0_12px_28px_rgba(6,182,212,0.22)] -translate-y-0.5'
                        : 'bg-[#101426]/80 border-slate-400/15 hover:border-cyan-400/45 hover:bg-[#151a33]/90 shadow-[0_8px_22px_rgba(0,0,0,0.35)]'
                    }`}
                  >
                    {/* Checkmark indicator when selected */}
                    {isSelected && (
                      <span className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-gradient-to-br from-cyan-400 to-indigo-500 text-slate-950 flex items-center justify-center shadow-[0_0_12px_rgba(34,211,238,0.65)]">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                    )}

                    {/* Clean Rounded Icon Badge with Category-Matched Glow Border */}
                    {showCustomImage ? (
                      <div
                        className="w-16 h-16 sm:w-[68px] sm:h-[68px] rounded-2xl flex items-center justify-center relative overflow-hidden transition-transform duration-150 group-hover:scale-105 border-2"
                        style={{
                          backgroundColor: category.imageBg || '#0f1326',
                          borderColor: isSelected ? '#22d3ee' : `${category.accentColor}b3`,
                          boxShadow: isSelected
                            ? `0 0 22px ${category.glowColor}, 0 0 10px rgba(34, 211, 238, 0.35)`
                            : `0 8px 20px ${category.glowColor}`,
                        }}
                      >
                        <img
                          src={category.iconImage}
                          alt={category.label}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [category.id]: true }))
                          }
                          className={
                            category.imageFit === 'cover'
                              ? 'w-full h-full object-cover object-center'
                              : category.imageFit === 'crop-top'
                                ? 'w-full h-full object-cover object-top scale-[1.16] translate-y-1'
                                : 'w-full h-full object-contain p-1.5'
                          }
                        />
                      </div>
                    ) : (
                      <div
                        className="w-16 h-16 sm:w-[68px] sm:h-[68px] rounded-2xl flex items-center justify-center text-white relative overflow-hidden transition-transform duration-150 group-hover:scale-105 border-2"
                        style={{
                          background: `linear-gradient(135deg, ${category.gradientFrom} 0%, ${category.gradientTo} 100%)`,
                          borderColor: isSelected ? '#22d3ee' : 'rgba(255, 255, 255, 0.18)',
                          boxShadow: isSelected
                            ? `0 0 22px ${category.glowColor}, 0 0 10px rgba(34, 211, 238, 0.35)`
                            : `0 8px 18px ${category.glowColor}`,
                        }}
                      >
                        <div
                          aria-hidden="true"
                          className="absolute -top-3 -left-3 w-11 h-11 rounded-full bg-white/20 blur-sm"
                        />
                        <Icon className="w-7 h-7 relative z-10 stroke-[2.1]" />
                      </div>
                    )}

                    <span className="text-[13px] sm:text-sm font-semibold tracking-[0.01em] text-[#f1f5f9] leading-snug">
                      {category.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div>
            {/* Top Bar with Back Arrow + Clean Heading */}
            <header className="relative flex items-center justify-center mb-7">
              <button
                type="button"
                onClick={() => setStep('interests')}
                aria-label="Back to interests"
                className="absolute left-0 min-w-[44px] min-h-[44px] rounded-full bg-[#11152b]/90 border border-slate-400/20 text-slate-100 hover:border-cyan-400/55 hover:text-cyan-300 flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h1
                className="text-2xl sm:text-3xl font-extrabold tracking-[0.01em] text-[#f8fafc] px-12 text-center"
                style={{ textWrap: 'balance' }}
              >
                Choose your dashboard
              </h1>
            </header>

            {/* 5 Tailored Live Dashboard Theme Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {recommendedThemes.map((theme) => {
                const isSelected = selectedThemeId === theme.id;

                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => setSelectedThemeId(theme.id)}
                    aria-pressed={isSelected}
                    className={`group relative rounded-3xl p-3.5 text-left transition-all duration-150 cursor-pointer border backdrop-blur-md focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      isSelected
                        ? 'bg-[#141a35]/95 border-cyan-400 shadow-[0_0_0_1px_rgba(34,211,238,0.45),0_14px_34px_rgba(6,182,212,0.22)] -translate-y-0.5'
                        : 'bg-[#101426]/80 border-slate-400/15 hover:border-cyan-400/45 hover:bg-[#151a33]/90 shadow-[0_8px_24px_rgba(0,0,0,0.35)]'
                    }`}
                  >
                    <DashboardMiniPreview
                      theme={theme}
                      chipLabels={selectedLabels.length > 0 ? selectedLabels : ['Gaming', 'Tech', 'Music']}
                    />

                    <div className="mt-3 px-1 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="w-3.5 h-3.5 rounded-full shrink-0 border border-white/25"
                          style={{ backgroundColor: theme.accent }}
                        />
                        <span className="text-sm font-bold tracking-[0.01em] text-[#f8fafc] truncate">
                          {theme.name}
                        </span>
                      </div>

                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isSelected
                            ? 'bg-gradient-to-br from-cyan-400 to-indigo-500 text-slate-950 shadow-[0_0_10px_rgba(34,211,238,0.6)]'
                            : 'bg-slate-800/80 border border-slate-600/40 text-transparent'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Fixed Clean Bottom Action Bar (<15% Mobile Viewport Height) */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-gradient-to-t from-[#070812] via-[#070812]/95 to-transparent pt-4 pb-4 px-5">
        <div className="w-full max-w-sm mx-auto">
          {step === 'interests' ? (
            <button
              type="button"
              onClick={handleNext}
              disabled={selectedInterests.length === 0}
              className="w-full min-h-[50px] bg-gradient-to-r from-[#4f46e5] via-[#2563eb] to-[#06b6d4] hover:brightness-110 active:scale-[0.98] disabled:opacity-35 disabled:cursor-not-allowed text-white rounded-full px-6 py-3 text-[15px] font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-[0_10px_28px_rgba(6,182,212,0.32)] transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              <span className="whitespace-nowrap">
                {selectedInterests.length > 0 ? `Next (${selectedInterests.length})` : 'Next'}
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void handleContinue()}
              disabled={saving}
              className="w-full min-h-[50px] bg-gradient-to-r from-[#4f46e5] via-[#2563eb] to-[#06b6d4] hover:brightness-110 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed text-white rounded-full px-6 py-3 text-[15px] font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-[0_10px_28px_rgba(6,182,212,0.32)] transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              <span className="whitespace-nowrap">
                {saving ? 'Preparing...' : 'Continue'}
              </span>
              {!saving && <ArrowRight className="w-4 h-4 shrink-0" />}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
