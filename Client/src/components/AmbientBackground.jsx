import { useEffect, useRef } from 'react';

/**
 * Animated background blobs that drift slowly.
 * Used on both the login screen and the portal.
 */
export default function AmbientBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-cream" aria-hidden="true">
      <div
        className="blob-1 absolute w-[36vw] h-[36vw] top-[-10%] left-[-8%] rounded-full opacity-55 blur-[90px]"
        style={{
          background: 'radial-gradient(circle, var(--color-light-blue), transparent 72%)',
        }}
      />
      <div
        className="blob-2 absolute w-[30vw] h-[30vw] bottom-[-8%] right-[-6%] rounded-full opacity-40 blur-[90px]"
        style={{
          background: 'radial-gradient(circle, var(--color-light-blue), transparent 72%)',
        }}
      />
    </div>
  );
}
