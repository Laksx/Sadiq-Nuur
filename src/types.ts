export interface Video {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  youtubeId: string;
  subject: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  views: string;
  publishedAt: string;
  isPopular?: boolean;
  isNew?: boolean;
}

export interface Subject {
  id: string;
  name: string;
  icon: string;
  videoCount: number;
  color: string;
}
