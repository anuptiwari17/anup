"use client";

import React, { useState } from "react";
import { PlayIcon, TrophyIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FootballGame } from "./football-game";
import { FootballModal } from "./football-modal";

export const FootballBanner: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <>
      <div className="relative mb-8 w-full overflow-hidden rounded-xl border border-border/80 bg-gradient-to-b from-card/80 to-card/40 p-1 shadow-sm backdrop-blur-sm">
        {/* Subtle top header bar */}
        <div className="flex items-center justify-between px-3 py-2 text-xs">
          <div className="flex items-center gap-2 text-muted-foreground">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="font-mono text-[11px] font-medium uppercase tracking-wider">
              Anup Arena · 1v1 Football
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="xs"
              onClick={() => setIsModalOpen(true)}
              className="h-7 gap-1.5 font-mono text-[11px] shadow-none hover:bg-accent"
            >
              <TrophyIcon className="h-3.5 w-3.5 text-amber-500" />
              Stadium View
            </Button>
            <Button
              variant="default"
              size="xs"
              onClick={() => setIsExpanded(!isExpanded)}
              className="h-7 gap-1 font-mono text-[11px]"
            >
              <PlayIcon className="h-3 w-3 fill-current" />
              {isExpanded ? "Collapse" : "Quick Match"}
            </Button>
          </div>
        </div>

        {/* Playable Inline Canvas or Teaser Preview */}
        {isExpanded ? (
          <div className="p-1 sm:p-2">
            <FootballGame />
          </div>
        ) : (
          <div
            onClick={() => setIsModalOpen(true)}
            className="group relative flex aspect-[4/1] sm:aspect-[5/1] w-full cursor-pointer items-center justify-between overflow-hidden rounded-lg border border-border/60 bg-muted/20 px-4 py-3 transition-colors hover:border-border hover:bg-muted/40"
          >
            {/* Ambient Pitch Grid Background */}
            <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />

            {/* Left Teaser Info */}
            <div className="relative z-10 flex flex-col justify-center">
              <div className="flex items-center gap-2 font-mono text-sm font-semibold tracking-tight">
                <span className="text-blue-500">YOU</span>
                <span className="text-xs text-muted-foreground">vs</span>
                <span className="text-emerald-500">ANUP</span>
              </div>
              <p className="text-[11px] text-muted-foreground sm:text-xs">
                First to 3 goals wins. Click to kickoff against the AI bot.
              </p>
            </div>

            {/* Right Interactive CTA Badge */}
            <div className="relative z-10 flex items-center gap-2">
              <span className="rounded-full border border-border bg-background/90 px-3 py-1 font-mono text-xs font-medium text-foreground shadow-sm transition-transform duration-200 group-hover:scale-105">
                ⚽ Kick Off Match →
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Stadium Modal View */}
      <FootballModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};
