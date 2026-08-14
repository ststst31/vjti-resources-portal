import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GoogleLogin } from '@react-oauth/google';
import AmbientBackground from '../components/AmbientBackground';
import vjtiLogo from '../assets/vjti-logo.png';

export default function LoginPage() {
  const { user, login, authError } = useAuth();

  // Already authenticated → go to portal
  if (user) return <Navigate to="/" replace />;

  return (
    <>
      <AmbientBackground />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 text-center">
        {/* Login Card */}
        <div className="max-w-95 w-full px-6 sm:px-8 py-8 sm:py-10 rounded-[14px] border border-navy-soft bg-light-blue-tint backdrop-blur-md shadow-[0_18px_40px_rgba(15,42,71,0.12)]">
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

          {/* Google Sign-In Button (popup, no redirect needed) */}
          <div className="flex justify-center">
            <GoogleLogin
              onSuccess={login}
              onError={() => {}}
              useOneTap={false}
              theme="outline"
              size="large"
              text="signin_with"
              shape="rectangular"
            />
          </div>

          {/* Error Message */}
          {authError && (
            <p className="mt-3.5 text-[12.5px] text-error min-h-4">
              {authError}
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
