import Button from "@mui/material/Button";
import PlayArrowRounded from "@mui/icons-material/PlayArrowRounded";
import InfoRounded from "@mui/icons-material/InfoRounded";
import type { Hero } from "../types";
import { fmtDuration } from "../utils/format";

/**
 * Hero
 *  - Displays the featured title in the hero/heroine area.
 *  - Shows a cover image first; after a delay (controlled by parent via `playing`)
 *    fades into video background (muted, no controls) if `featured.VideoUrl` exists.
 *  - Renders meta info and two primary actions (Play / More Info).
 *
 * Props:
 *  - featured: Movie data for the hero section
 *  - playing: whether the background video should be visible (fade-in) instead of the image
 *  - videoRef: ref to the <video> element so parent can call play()
 *  - onPlay: handler for the Play button (usually sets `playing` true then plays)
 */
export default function Hero({ featured, playing, videoRef, onPlay }: Hero) {
  // Compute cover URL only when we have a CoverImage path
  const coverUrl = featured?.CoverImage ? `/assets/${featured.CoverImage}` : "";

  return (
    <section className="relative min-h-[500px] pt-24 flex overflow-hidden py-11 pl-6">
      {featured && (
        <div
          className={`absolute inset-0 -z-10 bg-center bg-no-repeat ${
            featured?.Title === "The Irishman" ? "bg-cover" : "bg-contain"
          } brightness-90 transition-opacity duration-300`}
          style={{
            backgroundImage: `url(${coverUrl})`,
            opacity: playing ? 0 : 1,
          }}
        />
      )}

      {/* Background video — fades in when `playing` is true; muted, no controls */}
      {featured && featured.VideoUrl && (
        <video
          key={String(featured.Id)}
          ref={videoRef}
          className="absolute inset-0 -z-10 h-full w-full object-cover brightness-90 pointer-events-none transition-opacity duration-300"
          autoPlay
          muted
          playsInline
          style={{ opacity: playing ? 1 : 0 }} // fade in when playing
        >
          <source src={featured.VideoUrl} type="video/mp4" />
        </video>
      )}

      <div className="absolute inset-0 pointer-events-none" />

      <div>
        {/* Category */}
        <div className="text-slate-300 tracking-[0.2em] font-semibold text-sm">
          {featured?.Category?.toUpperCase?.() || "MOVIE"}
        </div>

        {/* Title */}
        <div className="text-[clamp(32px,6vw,92px)] font-black tracking-[2px] mt-2 mb-1">
          {featured?.Title || "—"}
        </div>

        {/* Meta row: year • rating • duration */}
        <div className="flex gap-4 my-2 text-slate-200">
          <div>{featured?.ReleaseYear || "—"}</div>
          <div>{featured?.MpaRating || "—"}</div>
          <div>{fmtDuration(featured?.Duration)}</div>
        </div>

        {/* Description */}
        <div className="max-w-[860px] opacity-95 text-[1.05rem] leading-[1.6] mt-2">
          {featured?.Description || "—"}
        </div>

        {/* Actions */}
        <div className="flex gap-4 mt-14">
          <Button
            variant="contained"
            size="large"
            startIcon={<PlayArrowRounded />}
            onClick={onPlay}
            disableElevation
            sx={{
              bgcolor: "common.white",
              color: "common.black",
              "&:hover": { bgcolor: "#ccceda" },
            }}
          >
            Play
          </Button>

          <Button
            variant="contained"
            size="large"
            sx={{ bgcolor: "#2f55ff", "&:hover": { bgcolor: "#2a4de6" } }}
          >
            More Info
          </Button>
        </div>
      </div>
    </section>
  );
}
