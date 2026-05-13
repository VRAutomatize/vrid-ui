"use client";

import { cn } from "@/lib/utils";
import { Info } from "lucide-react";
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";

interface InfoTooltipProps {
  /** Rótulo para leitores de tela (ex.: tema do painel). */
  label: string;
  children: ReactNode;
  className?: string;
}

/** Botão info + painel contextual (portal em posição fixa); clique fora, Esc ou foco perdido fecha. Hover em dispositivos com ponteiro fino opcional. */
export function InfoTooltip({ label, children, className }: InfoTooltipProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const anchorRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const hoverOpenTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const panelId = useId();
  const [coords, setCoords] = useState({ top: 0, left: 0, width: 352 });
  const [finePointerHover, setFinePointerHover] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    function sync() {
      setFinePointerHover(mq.matches);
    }
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(
    () => () => {
      if (hoverOpenTimerRef.current !== null) {
        clearTimeout(hoverOpenTimerRef.current);
      }
    },
    []
  );

  function close() {
    setOpen(false);
  }

  function openPanel() {
    setOpen(true);
  }

  const updatePosition = useCallback(() => {
    const btn = anchorRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const vw = typeof window !== "undefined" ? window.innerWidth : 1024;
    const margin = 10;
    const width = Math.min(352, Math.max(200, vw - margin * 2));
    let left = rect.left + rect.width / 2 - width / 2;
    left = Math.max(margin, Math.min(left, vw - width - margin));

    const panelH = panelRef.current?.offsetHeight ?? 220;
    const below = rect.bottom + margin + panelH;
    const viewportH = typeof window !== "undefined" ? window.innerHeight : 800;
    const flipAbove = below > viewportH - margin && rect.top > panelH + margin;
    let top = flipAbove ?
      rect.top - margin - Math.min(panelH, viewportH - margin * 2)
    : rect.bottom + margin;
    top = Math.max(margin, Math.min(top, viewportH - panelH - margin));

    setCoords({ top, left, width });
  }, []);

  useLayoutEffect(() => {
    if (!open) return;
    updatePosition();
    const ro =
      typeof window !== "undefined" && typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => updatePosition())
        : null;
    if (panelRef.current && ro) ro.observe(panelRef.current);
    return () => {
      ro?.disconnect();
    };
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) return;

    function onDocPointer(e: MouseEvent) {
      const t = e.target as Node;
      if (
        rootRef.current?.contains(t) ||
        panelRef.current?.contains(t)
      )
        return;
      close();
    }

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }

    function onScrollOrResize() {
      updatePosition();
    }

    document.addEventListener("mousedown", onDocPointer);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScrollOrResize, true);
    window.addEventListener("resize", onScrollOrResize);
    return () => {
      document.removeEventListener("mousedown", onDocPointer);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScrollOrResize, true);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [open, updatePosition]);

  function clearHoverTimer() {
    if (hoverOpenTimerRef.current !== null) {
      clearTimeout(hoverOpenTimerRef.current);
      hoverOpenTimerRef.current = null;
    }
  }

  function schedulePointerOpen() {
    if (!finePointerHover) return;
    clearHoverTimer();
    hoverOpenTimerRef.current = setTimeout(() => openPanel(), 220);
  }

  function onAnchorBlur() {
    queueMicrotask(() => {
      const el = document.activeElement;
      if (rootRef.current?.contains(el) || panelRef.current?.contains(el)) return;
      close();
    });
  }

  const tooltip =
    open && typeof document !== "undefined"
      ? createPortal(
          <div
            ref={panelRef}
            id={panelId}
            role="tooltip"
            data-vr-infotooltip-panel
            className={cn(
              "rounded-xl border border-border bg-card p-3.5 shadow-lg",
              "text-[0.8125rem] leading-relaxed text-card-foreground",
              "motion-reduce:transition-none motion-reduce:animate-none"
            )}
            style={{
              position: "fixed",
              top: coords.top,
              left: coords.left,
              width: coords.width,
              zIndex: 300,
              maxHeight: "min(70vh,calc(100vh - 1.25rem))",
              overflowY: "auto",
            }}
            tabIndex={-1}
            onMouseEnter={() => {
              clearHoverTimer();
              openPanel();
            }}
          >
            <div className="space-y-2.5">{children}</div>
          </div>,
          document.body
        )
      : null;

  return (
    <div
      ref={rootRef}
      className={cn("relative inline-flex align-middle", className)}
      data-vr-infotooltip-root
      onMouseEnter={schedulePointerOpen}
    >
      <button
        ref={anchorRef}
        type="button"
        className={cn(
          "inline-flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-muted/45 text-muted-foreground",
          "hover:border-input hover:bg-muted hover:text-card-foreground",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          "motion-reduce:transition-none transition-colors duration-150"
        )}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-label={label}
        aria-describedby={open ? panelId : undefined}
        onClick={() => setOpen((o) => !o)}
        onFocus={() => openPanel()}
        onBlur={onAnchorBlur}
      >
        <Info className="size-[1.05rem]" strokeWidth={1.85} aria-hidden />
      </button>
      {tooltip}
    </div>
  );
}
