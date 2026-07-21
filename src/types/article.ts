export interface Article {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  imageUrl: string;
  author?: string;
  readTime?: string;
  views?: number;
  likes?: number;
}