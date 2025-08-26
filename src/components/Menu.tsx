import * as React from "react";
import Avatar from "/assets/avatar.png";

/** Helper to build absolute icon URLs from /assets/icons */
const file = (name: string) => `/assets/icons/${encodeURIComponent(name)}`;

const ICONS = {
  search: file("ICON - Search.png"),
  home: file("Group 46.png"),
  later: file("Group 47.png"),
  tv: file("Group 53.png"),
  movies: file("Group 54.png"),
  genres: file("Group 56.png"),
};

/**
 * Small image-based icon component.
 * @param src icon url
 * @param alt accessible label
 */
const ImgIcon = ({ src, alt }: { src: string; alt: string }) => (
  <img
    src={src}
    alt={alt}
    width={28}
    height={28}
    draggable={false}
    className="block w-7 h-7 object-contain select-none"
  />
);

/** Props for a single navigation row */
type RowProps = { src: string; label: string; active?: boolean };

/**
 * A single navigation row (icon + label).
 * - Uses `aria-current="page"` when active for accessibility.
 * - Label fades/slide-in only when the sidebar is expanded (via group-hover).
 */
const Row: React.FC<RowProps> = ({ src, label, active }) => (
  <div
    className={[
      "grid grid-cols-[48px_auto] items-center pl-3 h-14  rounded-2xl",
      "transition-colors duration-200 cursor-pointer",
      active
        ? "text-white group-hover:bg-[#2F3A54] text-left"
        : "text-slate-200 text-left",
    ].join(" ")}
  >
    {/* Icon bubble */}
    <span
      className={[
        "w-14 h-14 grid place-items-center rounded-full transition-colors",
        active ? "bg-[#2F3A54]" : "group-hover:bg-white/5",
      ].join(" ")}
    >
      <ImgIcon src={src} alt={`${label} icon`} />
    </span>

    {/* Text label (hidden in collapsed state, revealed on hover) */}
    <span
      className={[
        "ml-4 text-[28px] leading-none font-semibold truncate transition-all duration-200",
        "opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0",
        active ? "text-white" : "text-slate-200",
      ].join(" ")}
    >
      {label}
    </span>
  </div>
);

/**
 * Sidebar Menu
 *
 * Behavior:
 * - Default collapsed width: 72px (icons only).
 * - On hover expands to 320px, revealing labels and extra content.
 * - Solid black background with blur; casts a long right-side shadow/gradient
 *   to darken adjacent hero area and improve readability.
 */
export default function Menu() {
  return (
    <aside
      className="
        group relative z-30 h-full w-[72px] hover:w-[320px]
        transition-[width] duration-300 ease-out
        bg-black/90 backdrop-blur-sm
        shadow-[20px_0_60px_-20px_rgba(0,0,0,100)] 
      "
    >
      <div
        aria-hidden
        className="
          absolute top-0 bottom-0 left-full
          w-0 group-hover:w-[45vw]          
          bg-gradient-to-r from-black/75 via-black/35 to-transparent
          opacity-0 group-hover:opacity-100
          transition-all duration-300
          pointer-events-none
        "
      />

      <div>
        <div
          className={[
            "px-4 pt-4 pb-2 flex items-center gap-3",
            "opacity-0 -translate-x-1",
            "group-hover:opacity-100 group-hover:translate-x-0",
            "transition-all duration-200",
          ].join(" ")}
        >
          <div className="w-11 h-11 rounded-full ">
            <img src={Avatar} alt="avatar" className="rounded-full" />
          </div>
          <div className="text-[22px] font-semibold leading-none">Daniel</div>
        </div>

        {/* Main navigation list */}
        <div className="mt-10 flex flex-col gap-4 ">
          <Row src={ICONS.search} label="Search" />
          <Row src={ICONS.home} label="Home" active />
          <Row src={ICONS.genres} label="TV Shows" />
          <Row src={ICONS.movies} label="Movies" />
          <Row src={ICONS.tv} label="Genres" />
          <Row src={ICONS.later} label="Watch Later" />
        </div>
      </div>

      {/* Bottom utility links  */}
      <div
        className={[
          " px-4 pb-10 space-y-2 select-none",
          "opacity-0 -translate-x-1",
          "group-hover:opacity-100 group-hover:translate-x-0",
          "transition-all duration-200",
        ].join(" ")}
      >
        <div className="text-slate-300/90 uppercase tracking-[0.28em] text-[15px] mt-10">
          Language
        </div>
        <div className="text-slate-300/90 uppercase tracking-[0.28em] text-[15px]">
          Get Help
        </div>
        <div className="text-slate-300/90 uppercase tracking-[0.28em] text-[15px]">
          Exit
        </div>
      </div>
    </aside>
  );
}
