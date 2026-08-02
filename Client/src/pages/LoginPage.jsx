import { useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AmbientBackground from '../components/AmbientBackground';
import vjtiLogo from '../assets/vjti-logo.png';

export default function LoginPage() {
  const { login } = useAuth();
  const [searchParams] = useSearchParams();
  const error = searchParams.get('error');

  return (
    <>
      <AmbientBackground />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 text-center">
        {/* Login Card */}
        <div className="max-w-[380px] w-full px-8 py-10 rounded-[14px] border border-navy-soft bg-light-blue-tint backdrop-blur-[16px] shadow-[0_18px_40px_rgba(15,42,71,0.12)]">
          {/* Crest */}
          <div className="w-16 h-16 mx-auto mb-5 rounded-xl overflow-hidden border border-navy-soft">
            <img src={vjtiLogo} alt="VJTI logo" className="w-full h-full object-cover" />
          </div>

          {/* Title */}
          <h1 className="font-serif font-semibold text-2xl text-navy mb-2">
            Resource portal
          </h1>

          <p className="text-[13.5px] text-navy-mid leading-relaxed mb-7">
            Sign in with your official VJTI Google account to access branch notes
            and internship resources.
          </p>

          {/* Google Sign-In Button */}
          <button
            id="googleLoginBtn"
            onClick={login}
            className="flex items-center justify-center gap-2.5 w-full py-3 px-[18px] rounded-[10px] border border-navy-soft bg-cream text-navy font-sans font-semibold text-[14.5px] cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_22px_rgba(15,42,71,0.14)]"
          >
            <svg viewBox="0 0 48 48" className="w-[18px] h-[18px]">
              <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.9 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.6 6.1 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.5z"/>
              <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.5 16 18.9 13 24 13c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.6 6.1 29.6 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
              <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.3 35.2 26.8 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.6 39.6 16.2 44 24 44z"/>
              <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.2-4.1 5.6l6.2 5.2C41 35.8 44 30.4 44 24c0-1.3-.1-2.7-.4-3.5z"/>
            </svg>
            Sign in with official VJTI ID
          </button>

          {/* Error Message */}
          {error === 'unauthorized' && (
            <p className="mt-3.5 text-[12.5px] text-error min-h-4">
              Please sign in with your official VJTI ID (ending in vjti.ac.in).
            </p>
          )}

          {/* Note */}
          <p className="mt-6 text-[11.5px] text-navy-mid tracking-wide">
            Access limited to @vjti.ac.in accounts only.
          </p>
        </div>
      </div>
    </>
  );
}
