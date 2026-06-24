export interface CrosshairSettings {
  style: 'cross' | 'dot' | 'circle' | 't-shape' | 'arrow' | 'chevron';
  size: number;
  gap: number;
  thickness: number;
  color: string;
  opacity: number;
  outline: boolean;
  outlineColor: string;
  outlineThickness: number;
  dot: boolean;
  dotSize: number;
}

export interface VideoTutorial {
  id: string;
  title: string;
  category: 'PvP' | 'Building' | 'Movement' | 'Settings' | 'Glitch/Tips';
  duration: string;
  views: number;
  likes: number;
  publishedDate: string;
  youtubeId?: string;
  thumbnailColor: string;
  description: string;
  keyTakeaways: string[];
  steps: string[];
}

export interface Goal {
  target: number;
  achieved: boolean;
  dateReached?: string;
}

export interface SoundBoardItem {
  id: string;
  label: string;
  emoji: string;
  category: 'memes' | 'gameplay' | 'reactions';
}
