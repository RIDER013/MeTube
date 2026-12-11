import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Settings as SettingsIcon, User, CheckCircle2, Palette } from 'lucide-react';
import { getDashboardThemeById, INTEREST_CATEGORIES } from '../data/onboardingThemes';

export const Settings: React.FC = () => {
  const { currentUser, updateUser, logout, interests, dashboardThemeId, reopenOnboarding } = useAuth();
  const [username, setUsername] = useState(currentUser.username);
  const [email, setEmail] = useState(currentUser.email);
  const [saved, setSaved] = useState(false);

  const activeTheme = getDashboardThemeById(dashboardThemeId);
  const selectedInterestLabels = INTEREST_CATEGORIES.filter((c) => interests.includes(c.id)).map(
    (c) => c.label
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void updateUser({ username, email });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex-1 p-4 lg:p-8 space-y-6 max-w-4xl bg-[var(--rh-bg)] text-[var(--rh-text)]">
      <div className="flex items-center justify-between gap-3 pb-6 border-b border-[var(--rh-border)]">
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center"
            style={{ backgroundColor: 'var(--rh-accent-soft)', color: 'var(--rh-accent)' }}
          >
            <SettingsIcon className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl lg:text-2xl font-extrabold text-[var(--rh-text)]">
              Account Settings & Preferences
            </h1>
            <p className="text-xs text-[var(--rh-muted)]">
              Manage your profile credentials and dashboard personalization
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => void logout()}
          className="px-4 py-2.5 bg-[var(--rh-surface-2)] hover:opacity-90 border border-[var(--rh-border)] text-xs font-semibold text-[var(--rh-text)] rounded-xl transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
        >
          Sign out
        </button>
      </div>

      {saved && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold rounded-2xl flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>Settings updated successfully!</span>
        </div>
      )}

      {/* Personalization Card: Re-open Interests & Dashboard Theme Picker */}
      <div className="bg-[var(--rh-surface)] border border-[var(--rh-border)] p-6 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5 min-w-0">
          <h3 className="text-sm font-bold text-[var(--rh-text)] flex items-center gap-2">
            <Palette className="w-4 h-4" style={{ color: 'var(--rh-accent)' }} />
            <span>Interests & Dashboard Theme</span>
          </h3>
          <p className="text-xs text-[var(--rh-muted)] truncate">
            Theme: <span className="font-semibold text-[var(--rh-text)]">{activeTheme.name}</span>
            {selectedInterestLabels.length > 0 && (
              <>
                <span aria-hidden="true"> · </span>
                <span>{selectedInterestLabels.join(', ')}</span>
              </>
            )}
          </p>
        </div>

        <button
          type="button"
          onClick={reopenOnboarding}
          className="px-5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-opacity hover:opacity-90"
          style={{ backgroundColor: 'var(--rh-accent)', color: 'var(--rh-accent-text)' }}
        >
          Customize
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-[var(--rh-surface)] border border-[var(--rh-border)] p-6 rounded-3xl space-y-6"
      >
        <h3 className="text-sm font-bold text-[var(--rh-text)] flex items-center gap-2">
          <User className="w-4 h-4" style={{ color: 'var(--rh-accent)' }} />
          <span>Profile Information</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--rh-muted)] mb-1.5">Username</label>
            <input
              type="text"
              value={username}
              maxLength={80}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full h-11 px-4 bg-[var(--rh-bg)] border border-[var(--rh-border)] rounded-xl text-xs text-[var(--rh-text)] focus:outline-none focus:border-[var(--rh-accent)]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[var(--rh-muted)] mb-1.5">Email Address</label>
            <input
              type="email"
              value={email}
              maxLength={254}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-11 px-4 bg-[var(--rh-bg)] border border-[var(--rh-border)] rounded-xl text-xs text-[var(--rh-text)] focus:outline-none focus:border-[var(--rh-accent)]"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-[var(--rh-border)] flex justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 text-xs font-bold rounded-xl transition-opacity hover:opacity-90 cursor-pointer"
            style={{ backgroundColor: 'var(--rh-accent)', color: 'var(--rh-accent-text)' }}
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};
