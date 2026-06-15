"use client";

import { useEffect, useState } from "react";

interface ToastItem {
  id: number;
  message: string;
}

export default function Toaster() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    let counter = 0;
    function onToast(e: Event) {
      const message = (e as CustomEvent<string>).detail;
      const id = ++counter;
      setToasts((t) => [...t, { id, message }]);
      window.setTimeout(() => {
        setToasts((t) => t.filter((x) => x.id !== id));
      }, 2600);
    }
    window.addEventListener("lapolo-toast", onToast);
    return () => window.removeEventListener("lapolo-toast", onToast);
  }, []);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center gap-2"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className="pointer-events-auto rounded-full bg-charcoal px-5 py-2.5 text-sm text-cream shadow-lg ring-1 ring-gold/40 animate-[fadeIn_0.2s_ease-out]"
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}
