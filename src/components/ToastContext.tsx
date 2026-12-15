import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { Check, Info, Sparkles, TriangleAlert, X } from 'lucide-react';

export type ToastVariant = 'success' | 'info' | 'warning' | 'accent';

export interface ToastInput {
  title: string;
  description?: string;
  variant?: ToastVariant;
  durationMs?: number;
}

interface ToastRecord extends Required<Pick<ToastInput, 'title' | 'variant' | 'durationMs'>> {
  id: string;
  description?: string;
  leaving?: boolean;
}

interface ToastContextValue {
  showToast: (toast: ToastInput) => void;
  dismissToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export const useToast = (): ToastContextValue => {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return ctx;
};

const VARIANT_META: Record<
  ToastVariant,
  { orbClass: string; barColor: string; icon: React.ReactNode }
> = {
  success: {
    orbClass: 'liquid-glass-orb-green',
    barColor: 'from-[#8EE646] to-[#49B81A]',
    icon: <Check className="w-3.5 h-3.5 text-white stroke-[2.6]" />,
  },
  info: {
    orbClass: 'liquid-glass-orb-blue',
    barColor: 'from-[#7BB5FF] to-[#4C7AF6]',
    icon: <Info className="w-3.5 h-3.5 text-white stroke-[2.3]" />,
  },
  warning: {
    orbClass: 'liquid-glass-orb-amber',
    barColor: 'from-[#F5B041] to-[#D67C1E]',
    icon: <TriangleAlert className="w-3.5 h-3.5 text-white stroke-[2.2]" />,
  },
  accent: {
    orbClass: 'liquid-glass-orb-orange',
    barColor: 'from-[#F7A36B] to-[#E26D2E]',
    icon: <Sparkles className="w-3.5 h-3.5 text-white stroke-[2.2]" />,
  },
};

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);
  const timersRef = useRef<Map<string, number>>(new Map());

  const dismissToast = useCallback((id: string) => {
    const existingTimer = timersRef.current.get(id);
    if (existingTimer) {
      window.clearTimeout(existingTimer);
      timersRef.current.delete(id);
    }

    setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, leaving: true } : t)));
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 220);
  }, []);

  const showToast = useCallback(
    ({ title, description, variant = 'success', durationMs = 3400 }: ToastInput) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const entry: ToastRecord = { id, title, description, variant, durationMs };

      setToasts((prev) => {
        const next = [...prev, entry];
        return next.length > 4 ? next.slice(next.length - 4) : next;
      });

      const timer = window.setTimeout(() => {
        dismissToast(id);
      }, durationMs);
      timersRef.current.set(id, timer);
    },
    [dismissToast]
  );

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timerId) => window.clearTimeout(timerId));
      timers.clear();
    };
  }, []);

  return (
    <ToastContext.Provider value={{ showToast, dismissToast }}>
      {children}

      {/* Bottom-Right Liquid Glass Toast Viewport (lifts above mobile floating island on < md) */}
      <div
        aria-live="polite"
        aria-label="Notifications"
        className="pointer-events-none fixed bottom-[84px] right-4 md:bottom-5 md:right-5 z-[60] flex flex-col items-end gap-2.5 w-[calc(100vw-32px)] max-w-[348px]"
      >
        {toasts.map((toast) => {
          const meta = VARIANT_META[toast.variant];
          return (
            <div
              key={toast.id}
              role="status"
              className={`liquid-glass-toast pointer-events-auto relative w-full rounded-[18px] overflow-hidden px-3.5 py-3 flex items-start gap-3 ${
                toast.leaving ? 'liquid-toast-exit' : 'liquid-toast-enter'
              }`}
            >
              {/* Tinted Liquid-Glass Status Icon Orb */}
              <span
                className={`${meta.orbClass} w-[30px] h-[30px] rounded-full flex items-center justify-center shrink-0 mt-0.5`}
              >
                {meta.icon}
              </span>

              {/* Message Stack */}
              <div className="flex-1 min-w-0 pr-1">
                <p className="text-[13px] font-semibold text-white leading-snug tracking-[-0.01em]">
                  {toast.title}
                </p>
                {toast.description && (
                  <p className="text-[11.5px] text-white/65 leading-snug mt-0.5">
                    {toast.description}
                  </p>
                )}
              </div>

              {/* Dismiss Button */}
              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={() => dismissToast(toast.id)}
                className="w-6 h-6 rounded-full flex items-center justify-center text-white/45 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0 -mr-0.5 -mt-0.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>

              {/* Auto-Dismiss Shimmer Hairline */}
              <span
                aria-hidden="true"
                style={{ animationDuration: `${toast.durationMs}ms` }}
                className={`liquid-toast-progress absolute left-3 right-3 bottom-0 h-[2px] rounded-full bg-gradient-to-r ${meta.barColor} opacity-80 origin-left`}
              />
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};
