import React from 'react';
import { Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Login: React.FC = () => {
  const { signInWithGoogle, signingIn, authError } = useAuth();

  return (
    <div className="min-h-screen w-full bg-[#fff6f4] text-[#2d1e1e] flex items-center justify-center px-5 py-10 selection:bg-[#f25c78] selection:text-white">
      <main className="w-full max-w-[390px] text-center flex flex-col items-center">
        {/* Top Brand Block positioned naturally slightly higher */}
        <div className="flex flex-col items-center -mt-10 sm:-mt-12">
          {/* Custom Sleek RiderHub App Icon */}
          <div className="relative w-20 h-20 rounded-[24px] bg-gradient-to-br from-[#2a1419] via-[#5c1628] to-[#e04362] p-[1.5px] shadow-[0_16px_34px_rgba(224,67,98,0.30)] mb-3.5">
            <div className="w-full h-full rounded-[22.5px] bg-gradient-to-br from-[#261117] via-[#3f1420] to-[#c92a49] flex items-center justify-center relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute -top-6 -left-6 w-16 h-16 rounded-full bg-white/15 blur-md"
              />
              <svg
                className="w-11 h-11 relative z-10"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                {/* Dynamic Forward-Slanted Rider R with Speed Wing */}
                <path
                  d="M11 36L16.2 12H29.4C34.2 12 37.2 14.8 36.4 19.3C35.8 22.8 33.4 25.1 29.8 25.9L35.4 36H28.8L23.9 26.5H19.4L17.4 36H11ZM20.5 21.5H27.4C29.4 21.5 30.6 20.5 30.9 18.8C31.2 17.2 30.2 16.4 28.2 16.4H21.6L20.5 21.5Z"
                  fill="#ffffff"
                />
                {/* Crisp Crimson-Rose Accent Play Spark */}
                <path d="M35 30.5L41 33.5L35 36.5V30.5Z" fill="#ff94a8" />
              </svg>
            </div>
          </div>

          {/* App Name Below Icon */}
          <p className="text-[18px] font-bold tracking-tight text-[#4a2c2a] mb-3">
            Rider<span className="text-[#e04362]">Hub</span>
          </p>

          {/* Larger Welcome Heading */}
          <h1 className="text-[28px] sm:text-[32px] leading-[1.2] font-extrabold tracking-tight text-[#2b1818] text-balance">
            Welcome to <span className="text-[#e04362]">RIDER</span> Virtual World
</h1><p className="mt-3 text-[15px] leading-relaxed text-white/65 max-w-[300px]">Stream, create, and explore without limits.</p>
        </div>

        {/* Continue with Google Button positioned slightly lower */}
        <div className="w-full mt-16 sm:mt-20">
        <button
          type="button"
          onClick={signInWithGoogle}
          disabled={signingIn}
          className="w-full min-h-[54px] bg-gradient-to-br from-[#f25c78] to-[#e04362] hover:brightness-105 active:scale-[0.97] disabled:opacity-70 disabled:cursor-not-allowed text-white rounded-full px-6 py-3.5 text-[16px] font-semibold flex items-center justify-center gap-3 cursor-pointer shadow-[0_8px_20px_rgba(224,67,98,0.3)] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e04362] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fff6f4]"
style={{ background: 'rgba(255, 255, 255, 0.92)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255, 255, 255, 0.25)', color: '#07080D', boxShadow: '0 10px 30px rgba(255, 255, 255, 0.12)' }}>
          {signingIn ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin text-white shrink-0" />
              <span className="whitespace-nowrap">Signing in with Google...</span>
            </>
          ) : (
            <>
              <span className="bg-white rounded-full w-[26px] h-[26px] flex items-center justify-center shrink-0">
                <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
                  />
                </svg>
              </span>
              <span className="whitespace-nowrap">Continue with Google</span>
            </>
          )}
        </button>

        {authError && (
          <div
            role="alert"
            className="w-full mt-3 px-4 py-2.5 rounded-2xl bg-[#ffe2dc] border border-[#e04362]/30 text-xs text-[#9f1f3a] text-center font-medium"
          >
            {authError}
          </div>
        )}
        </div>
      </main>
    </div>
  );
};
