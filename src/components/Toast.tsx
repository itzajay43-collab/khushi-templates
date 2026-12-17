
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";

import { CheckCircle2, AlertCircle, X } from "lucide-react";

type Toast = {
  id: number;
  msg: string;
  kind: "ok" | "err";
};

const Ctx = createContext<(msg: string, kind?: "ok" | "err") => void>(
  () => {}
);

export const useToast = () => useContext(Ctx);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Toast[]>([]);

  const push = useCallback(
    (msg: string, kind: "ok" | "err" = "ok") => {
      const id = Date.now() + Math.random();

      setItems((p) => [...p, { id, msg, kind }]);

      setTimeout(() => {
        setItems((p) => p.filter((t) => t.id !== id));
      }, 3200);
    },
    []
  );

  return (
    <Ctx.Provider value={push}>
      {children}

      <div className="fixed bottom-5 left-1/2 z-[100] flex w-full max-w-sm -translate-x-1/2 flex-col gap-2 px-4">
        {items.map((t) => (
          <div
            key={t.id}
            className="glass flex items-center gap-2.5 rounded-2xl border border-white/12 px-4 py-3 text-[13.5px] font-medium text-white shadow-2xl"
          >
            {t.kind === "ok" ? (
              <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-400" />
            ) : (
              <AlertCircle className="h-4.5 w-4.5 shrink-0 text-rose-400" />
            )}

            <span className="flex-1">{t.msg}</span>

            <button
              onClick={() =>
                setItems((p) => p.filter((x) => x.id !== t.id))
              }
              aria-label="Dismiss"
            >
              <X className="h-4 w-4 text-white/50" />
            </button>
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}
