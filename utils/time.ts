
export function timeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return `${seconds}s`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h`;
  return `${Math.floor(seconds / 86400)}d`;
}

export function getRecencyScore(date: Date): number {
  const ageHours = (Date.now() - date.getTime()) / 3600000;
  return Math.exp(-ageHours * 0.0288); // half-life 24h
}
