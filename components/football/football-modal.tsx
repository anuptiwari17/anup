"use client";

import React, { useEffect } from "react";
import { XIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FootballGame } from "./football-game";

interface FootballModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FootballModal: React.FC<FootballModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
      {/* Frosted Backdrop */}
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog Container */}
      <div className="relative z-10 w-full max-w-3xl overflow-hidden rounded-2xl border border-border bg-background p-1 shadow-2xl animate-in fade-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-border">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              ⚽ Pitch Match · 1v1 Arcade
            </span>
          </div>

          <Button
            variant="ghost"
            size="icon-xs"
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground"
          >
            <XIcon className="h-4 w-4" />
          </Button>
        </div>

        <div className="p-2 sm:p-4">
          <FootballGame isModal onClose={onClose} />
        </div>
      </div>
    </div>
  );
};
