
import { Post } from '../types';
import { getRecencyScore } from './time';

export function computeSignalScores(posts: Post[]): Post[] {
  if (posts.length === 0) return posts;

  // Find max log-score per source for normalization
  const sourceMaxLog = new Map<string, number>();
  posts.forEach(p => {
    const logVal = Math.log(p.rawScore + 2);
    const cur = sourceMaxLog.get(p.source) ?? 0;
    if (logVal > cur) sourceMaxLog.set(p.source, logVal);
  });

  // Compute per-post signal score
  posts.forEach(p => {
    const maxLog = sourceMaxLog.get(p.source) ?? 1;
    p.normalizedScore = Math.log(p.rawScore + 2) / maxLog;

    const recency = getRecencyScore(p.publishedAt);
    const engagement =
      p.rawScore > 0
        ? Math.min(1, Math.log(p.comments + 1) / Math.log(p.rawScore + 2))
        : 0;

    p.signalScore =
      (p.normalizedScore * 0.45 +
        recency * 0.20 +
        p.aiRelevance * 0.25 +
        engagement * 0.10) *
      100;
  });

  // Compute global percentiles
  const sorted = [...posts].sort((a, b) => a.signalScore - b.signalScore);
  const n = sorted.length;
  posts.forEach(p => {
    const rank = sorted.findIndex(s => s.id === p.id) + 1;
    p.percentile = (rank / n) * 100;
    p.isTopOnePercent = p.percentile >= 99;
    p.isTopFivePercent = p.percentile >= 95 && !p.isTopOnePercent;
  });

  return posts;
}
