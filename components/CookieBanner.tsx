'use client';

import { useState, useEffect } from 'react';

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('axlans_cookie_consent');
    if (!consent) {
      // eslint-disable-next-line
      setShow(true);
    }
  }, []);

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#0A0C05] border-t border-[#3D4A25] p-4 lg:p-6 z-50 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="text-sm text-[#A8A490] max-w-4xl text-center sm:text-left">
        We use cookies to elevate your experience on Axlans Store. By continuing to browse our site, you agree to our <a href="/privacy" className="text-[#E8E4D8] underline underline-offset-2">Privacy Policy</a> and cookie usage.
      </div>
      <div className="flex gap-4 w-full sm:w-auto">
        <button 
          onClick={() => setShow(false)}
          className="flex-1 sm:flex-none border border-[#3D4A25] px-6 py-2 text-sm text-[#A8A490] hover:text-[#E8E4D8] hover:border-[#A8A490] transition-colors"
        >
          Decline
        </button>
        <button 
          onClick={() => {
            localStorage.setItem('axlans_cookie_consent', 'true');
            setShow(false);
          }}
          className="flex-1 sm:flex-none btn-primary px-6 py-2 hover:bg-white transition-colors"
        >
          Accept
        </button>
      </div>
    </div>
  );
}
