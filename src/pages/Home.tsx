import { useRef, useState } from "react";
import type { Movie } from "../types";
import Menu from "../components/Menu";
import Carousel from "../components/Carousel";
import Hero from "../components/Hero";
import { useTvData } from "../hooks/useTvData";

/**
 * Home
 *
 * High-level page layout:
 * - Left: collapsible <Menu />
 * - Right: scrollable content with <Hero /> and <Carousel />
 *
 * Data flow:
 * - useTvData() hydrates "list" (trending items) and "featured" (hero item)
 * - Selecting a card updates "featured" and persists last seen in sessionStorage
 * - "playing" toggles between poster image and background video in Hero
 */
export default function Home() {
  const [playing, setPlaying] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);

  const { list, featured, setFeatured } = useTvData();

  /**
   * Handle selection from the carousel.
   * @param movie the movie clicked in the carousel; becomes the new "featured"
   *
   * Behavior:
   * - Stop current playback fade, swap featured, remember selection,
   *   then re-enable playback after a small delay for a smooth transition.
   */
  const handlePick = (movie: Movie) => {
    setPlaying(false);
    setFeatured(movie);
    sessionStorage.setItem("last_seen_id", String(movie.Id));
    setTimeout(() => setPlaying(true), 2000);
  };

  const playNow = () => {
    setPlaying(true);
    setTimeout(() => {
      try {
        videoRef.current?.play();
      } catch {}
    }, 50);
  };

  return (
    <div className="grid grid-cols-[80px_1fr] h-screen">
      {/* Collapsible/hoverable sidebar */}
      <Menu />

      <main className="relative overflow-hidden">
        <div className="h-full overflow-auto scroll-smooth">
          {/* Hero banner with poster/video background and CTAs */}
          <Hero
            featured={featured}
            playing={playing}
            videoRef={videoRef}
            onPlay={playNow}
          />

          {/* Horizontal card slider (Swiper) for trending items */}
          <Carousel items={list} onSelect={handlePick} />
        </div>
      </main>
    </div>
  );
}
