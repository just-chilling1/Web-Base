"use client";

import { useEffect, useRef, useState, type DetailedHTMLProps, type HTMLAttributes } from "react";
import { Play } from "lucide-react";
import { welcomePopup } from "@/config/welcome-popup.config";

declare global {
  namespace React {
    namespace JSX {
      interface IntrinsicElements {
        "vturb-smartplayer": DetailedHTMLProps<
          HTMLAttributes<HTMLElement> & { id?: string },
          HTMLElement
        >;
      }
    }
  }
}

type VturbPlayerProps = {
  playerId?: string;
  scriptSrc?: string;
  /** Show a branded play button overlay until the viewer starts the video. */
  showPlayButton?: boolean;
};

export function VturbPlayer({
  playerId = welcomePopup.vturb.playerId,
  scriptSrc = welcomePopup.vturb.scriptSrc,
  showPlayButton = true,
}: VturbPlayerProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (document.querySelector(`script[src="${scriptSrc}"]`)) return;

    const script = document.createElement("script");
    script.src = scriptSrc;
    script.async = true;
    document.head.appendChild(script);
  }, [scriptSrc]);

  // Hide the overlay as soon as playback begins, in case the player starts
  // without a click (e.g. autoplay) or via its own controls.
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || started) return;
    const onPlay = () => setStarted(true);
    wrapper.addEventListener("play", onPlay, true);
    wrapper.addEventListener("playing", onPlay, true);
    return () => {
      wrapper.removeEventListener("play", onPlay, true);
      wrapper.removeEventListener("playing", onPlay, true);
    };
  }, [started]);

  const overlayVisible = showPlayButton && !started;

  return (
    <div
      ref={wrapperRef}
      className="relative"
      onPointerDownCapture={() => setStarted(true)}
    >
      <vturb-smartplayer id={playerId} style={{ display: "block", margin: "0 auto", width: "100%" }}>
        <div
          className="vturb-player-placeholder"
          style={{
            position: "relative",
            width: "100%",
            padding: "56.25% 0 0",
            zIndex: 0,
            backgroundColor: "black",
          }}
        />
      </vturb-smartplayer>

      {overlayVisible ? (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-3"
        >
          <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_50%,rgba(5,5,8,0.45),rgba(5,5,8,0.15)_70%,transparent)]" />
          <span className="welcome-play-button relative flex h-16 w-16 items-center justify-center rounded-full bg-grad-pulse text-text-on-accent sm:h-20 sm:w-20">
            <Play className="ml-1 h-7 w-7 fill-current sm:h-9 sm:w-9" strokeWidth={0} />
          </span>
          <span className="relative inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/60 px-3.5 py-1.5 text-[13px] font-semibold text-white backdrop-blur-sm">
            Click to play video
          </span>
        </div>
      ) : null}
    </div>
  );
}
