export type Movie = {
  Id: string | number;
  Title: string;
  CoverImage: string;
  TitleImage?: string;
  Date: string;
  ReleaseYear?: string;
  MpaRating?: string;
  Category?: string;
  Duration?: string | number;
  VideoUrl?: string;
  Description?: string;
};

export type DataShape = {
  Featured: Movie;
  TendingNow?: Movie[];
  TrendingNow?: Movie[];
};

export type Hero = {
  featured: Movie | null;
  playing: boolean;
  videoRef: React.RefObject<HTMLVideoElement | null>;
  onPlay: () => void;
};

export type Carusel = { items: Movie[]; onSelect?: (m: Movie) => void };
