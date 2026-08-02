import { useState, useEffect, useRef, useCallback } from 'react';

export function useToast() {
  const [message, setMessage] = useState('');
  const [visible, setVisible] = useState(false);
  const timerRef = useRef(null);

  const showToast = useCallback((msg) => {
    clearTimeout(timerRef.current);
    setMessage(msg);
    setVisible(true);
    timerRef.current = setTimeout(() => setVisible(false), 2600);
  }, []);

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  return { message, visible, showToast };
}

export default function Toast({ message, visible }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed left-1/2 bottom-8 -translate-x-1/2 bg-navy border border-navy-deep text-cream py-[13px] px-[22px] rounded-[10px] text-[13.5px] tracking-tight shadow-[0_14px_30px_rgba(15,42,71,0.25)] z-[100] max-w-[90vw] text-center pointer-events-none transition-all duration-[250ms] ease ${
        visible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-5'
      }`}
    >
      {message}
    </div>
  );
}
