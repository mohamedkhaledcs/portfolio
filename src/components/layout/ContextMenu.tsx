"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Copy,
  ClipboardPaste,
  ExternalLink,
  FileText,
  RefreshCw,
} from "lucide-react";
import { IconGithub, IconLinkedin } from "@/components/ui/SocialIcons";
import { site } from "@/data/site";
import { useIsTouch } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/cn";

type MenuItem =
  | { type: "action"; label: string; icon: ReactNode; onClick: () => void }
  | { type: "divider" }
  | {
      type: "link";
      label: string;
      icon: ReactNode;
      href: string;
      external?: boolean;
    };

export function ContextMenu() {
  const isTouch = useIsTouch();
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const menuRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (isTouch) return;

    const onContext = (e: MouseEvent) => {
      e.preventDefault();
      const menuW = 220;
      const menuH = 340;
      const x = Math.min(e.clientX, window.innerWidth - menuW - 12);
      const y = Math.min(e.clientY, window.innerHeight - menuH - 12);
      setPos({ x: Math.max(12, x), y: Math.max(12, y) });
      setOpen(true);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };

    const onDown = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) close();
    };

    window.addEventListener("contextmenu", onContext);
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onDown);

    return () => {
      window.removeEventListener("contextmenu", onContext);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onDown);
    };
  }, [close, isTouch]);

  useEffect(() => {
    if (!open || !menuRef.current) return;
    const first = menuRef.current.querySelector<HTMLElement>(
      "button, a",
    );
    first?.focus();
  }, [open]);

  if (isTouch || !open) return null;

  const copySelection = async () => {
    const text = window.getSelection()?.toString() || site.name;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* clipboard may be blocked */
    }
    close();
  };

  const paste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      const active = document.activeElement as
        | HTMLInputElement
        | HTMLTextAreaElement
        | null;
      if (
        active &&
        (active.tagName === "INPUT" || active.tagName === "TEXTAREA")
      ) {
        const start = active.selectionStart ?? active.value.length;
        const end = active.selectionEnd ?? active.value.length;
        active.setRangeText(text, start, end, "end");
        active.dispatchEvent(new Event("input", { bubbles: true }));
      }
    } catch {
      /* clipboard may be blocked */
    }
    close();
  };

  const items: MenuItem[] = [
    {
      type: "action",
      label: "Back",
      icon: <ArrowLeft size={14} />,
      onClick: () => {
        window.history.back();
        close();
      },
    },
    {
      type: "action",
      label: "Forward",
      icon: <ArrowRight size={14} />,
      onClick: () => {
        window.history.forward();
        close();
      },
    },
    {
      type: "action",
      label: "Refresh",
      icon: <RefreshCw size={14} />,
      onClick: () => {
        window.location.reload();
      },
    },
    { type: "divider" },
    {
      type: "action",
      label: "Copy",
      icon: <Copy size={14} />,
      onClick: copySelection,
    },
    {
      type: "action",
      label: "Paste",
      icon: <ClipboardPaste size={14} />,
      onClick: paste,
    },
    { type: "divider" },
    {
      type: "link",
      label: "View Work",
      icon: <ExternalLink size={14} />,
      href: "#work",
    },
    {
      type: "link",
      label: "GitHub",
      icon: <IconGithub size={14} />,
      href: site.socials.github,
      external: true,
    },
    {
      type: "link",
      label: "LinkedIn",
      icon: <IconLinkedin size={14} />,
      href: site.socials.linkedin,
      external: true,
    },
    {
      type: "link",
      label: "Resume",
      icon: <FileText size={14} />,
      href: site.resume,
    },
  ];

  return (
    <div
      ref={menuRef}
      role="menu"
      aria-label="Context menu"
      className={cn(
        "fixed z-[10000] w-[210px] origin-top-left overflow-hidden rounded-xl border border-[var(--line-12)] bg-[var(--surface-2)]/95 p-1.5 shadow-2xl backdrop-blur-xl",
      )}
      style={{ left: pos.x, top: pos.y }}
    >
      {items.map((item, i) => {
        if (item.type === "divider") {
          return (
            <div
              key={`d-${i}`}
              role="separator"
              className="my-1 h-px bg-[var(--fill-10)]"
            />
          );
        }

        if (item.type === "link") {
          return (
            <a
              key={item.label}
              href={item.href}
              role="menuitem"
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              onClick={close}
              className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] text-[var(--fg-90)] transition-colors hover:bg-[var(--fill-8)] focus-visible:bg-[var(--fill-8)]"
            >
              <span className="text-[var(--fg-55)]">{item.icon}</span>
              {item.label}
            </a>
          );
        }

        return (
          <button
            key={item.label}
            type="button"
            role="menuitem"
            onClick={item.onClick}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] text-[var(--fg-90)] transition-colors hover:bg-[var(--fill-8)] focus-visible:bg-[var(--fill-8)]"
          >
            <span className="text-[var(--fg-55)]">{item.icon}</span>
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
