export interface PortfolioItem {
  id?: string;
  title: string;
  category: 'Web App' | 'Website' | 'Mobile App' | 'Digital Product';
  imageUrl: string;
  description: string;
  problem?: string;
  solution?: string;
  outcome?: string;
  createdAt?: number;
}

export interface Service {
  id?: string;
  title: string;
  description: string;
  icon: string;
  order: number;
}

export interface JourneyItem {
  id?: string;
  year: string;
  title: string;
  description: string;
  order: number;
}

export interface USPItem {
  id?: string;
  title: string;
  description: string;
  icon: string;
  order: number;
}

export interface ContentBlock {
  id?: string;
  section: string;
  content: Record<string, string>;
}

export type Module = 'home' | 'about' | 'vision' | 'journey' | 'services' | 'comparison' | 'portfolio' | 'usp' | 'whatigive' | 'whatineed' | 'contact';
