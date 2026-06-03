
export type Source = 'hackernews' | 'reddit' | 'github' | 'devto';

export interface Post {
  id: string;
  title: string;
  url: string;
  source: Source;
  rawScore: number;
  normalizedScore: number;
  signalScore: number;
  percentile: number;
  isTopOnePercent: boolean;
  isTopFivePercent: boolean;
  comments: number;
  publishedAt: Date;
  author: string;
  subreddit?: string;
  language?: string;
  stars?: number;
  aiRelevance: number;
  tags?: string[];
}

export type SourceFilter = 'all' | Source;
export type SortBy = 'signal' | 'recent' | 'comments';

export interface SourceStatus {
  source: Source;
  status: 'idle' | 'loading' | 'success' | 'error';
  count: number;
}
