"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { CheckIcon, CloseIcon, SparkIcon } from "./icons";
import { TOAST_EVENT, type ToastDetail, type ToastTone } from "@/lib/toast";

type ToastItem = ToastDetail & { id: number };

const icons: Record<ToastTone, ReactNode> = {
  success: <CheckIcon width={13} height={13} />,
  error: <CloseIcon width={13} height={13} />,
  info: <SparkIcon width={13} height={13} />,
};

const tones: Record<ToastTone, string> = {
  success: "text-[var(--brand)]",
  error: "text-rose-600",
  info: "text-slate-500",
};

export default function Toaster() {
  const [items, setItems] = useState<ToastItem[]>([]);

  useEffect(() => {
    let counter = 0;
    const onToast = (event: Event) => {
      const detail = (event as CustomEvent<ToastDetail>).detail;
      if (!detail?.message) return;
      const id = ++counter;
      setItems((prev) => [...prev.slice(-2), { ...detail, id }]);
      window.setTimeout(() => {
        setItems((prev) => prev.filter((item) => item.id !== id));
      }, 2600);
    };

    window.addEventListener(TOAST_EVENT, onToast);
    return () => window.removeEventListener(TOAST_EVENT, onToast);
  }, []);

  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex flex-col items-center gap-2 px-4"
    >
      {items.map((item) => (
        <div
          key={item.id}
          className="toast flex items-center gap-2 rounded-lg border border-[var(--line)] bg-white px-3.5 py-2.5 text-[12px] font-medium text-[var(--ink)] shadow-[0_18px_40px_-22px_rgba(16,29,24,0.45)]"
        >
          <span
            className={`grid h-5 w-5 place-items-center rounded-full bg-[var(--paper)] ${tones[item.tone]}`}
          >
            {icons[item.tone]}
          </span>
          {item.message}
        </div>
      ))}
    </div>
  );
}
