export interface Game {
  id: string;
  title: string;
  slug: string;
  coverImage: string;
  modCount: number;
}

export interface Mod {
  id: string;
  gameId: string;
  title: string;
  author: string;
  description: string;
  thumbnail: string;
  downloads: number;
  rating: number; // 0 to 5
  uploadedAt: string; // ISO Date string
  tags: string[];
}

export enum SortOption {
  RECENT = 'RECENT',
  MOST_DOWNLOADED = 'MOST_DOWNLOADED',
  TOP_RATED = 'TOP_RATED',
}