
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Post, SourceFilter, SortBy, SourceStatus } from './types';
import { fetchHackerNews, fetchReddit, fetchGitHub, fetchDevTo } from './utils/fetchers';
import { computeSignalScores } from './utils/scorer';
import { timeAgo } from './utils/time';
import PostCard from './components/PostCard';
import StatusBar from './components/StatusBar';

const SOURCE_LABELS: Record<SourceFilter, string> = {
  all: 'All Sources',
  hackernews: 'Hacker News',
  reddit: 'Reddit',
  github: 'GitHub',
  devto: 'Dev.to',
};

const SOURCES: SourceFilter[] = ['all', 'hackernews', 'reddit', 'github', 'devto'];
const PAGE_SIZE = 60;

const INITIAL_STATUSES: SourceStatus[] = [
  { source: 'hackernews', status: 'idle', count: 0 },
  { source: 'reddit',     status: 'idle', count: 0 },
  { source: 'github',     status: 'idle', count: 0 },
  { source: 'devto',      status: 'idle', count: 0 },
];

const App: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [filter, setFilter] = useState<SourceFilter>('all');
  const [sortBy, setSortBy] = useState<SortBy>('signal');
  const [statuses, setStatuses] = useState<SourceStatus[]>(INITIAL_STATUSES);
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [limit, setLimit] = useState(PAGE_SIZE);

  const bump = useCallback(
    (source: SourceStatus['source'], status: SourceStatus['status'], count: number) => {
      setStatuses(prev =>
        prev.map(s => (s.source === source ? { ...s, status, count } : s))
      );
    },
    []
  );

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setLimit(PAGE_SIZE);
    setStatuses(INITIAL_STATUSES.map(s => ({ ...s, status: 'loading' })));

    const bucket: Post[] = [];

    await Promise.allSettled([
      fetchHackerNews()
        .then(p => { bucket.push(...p); bump('hackernews', 'success', p.length); })
        .catch(() => bump('hackernews', 'error', 0)),
      fetchReddit()
        .then(p => { bucket.push(...p); bump('reddit', 'success', p.length); })
        .catch(() => bump('reddit', 'error', 0)),
      fetchGitHub()
        .then(p => { bucket.push(...p); bump('github', 'success', p.length); })
        .catch(() => bump('github', 'error', 0)),
      fetchDevTo()
        .then(p => { bucket.push(...p); bump('devto', 'success', p.length); })
        .catch(() => bump('devto', 'error', 0)),
    ]);

    // Deduplicate by URL then score
    const seen = new Set<string>();
    const unique = bucket.filter(p => {
      const key = p.url || p.id;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });

    setPosts(computeSignalScores(unique));
    setLoading(false);
    setLastUpdated(new Date());
  }, [bump]);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  // Auto-refresh every 15 minutes
  useEffect(() => {
    const id = setInterval(fetchAll, 15 * 60 * 1000);
    return () => clearInterval(id);
  }, [fetchAll]);

  const sorted = posts
    .filter(p => filter === 'all' || p.source === filter)
    .sort((a, b) => {
      if (sortBy === 'signal')   return b.signalScore - a.signalScore;
      if (sortBy === 'recent')   return b.publishedAt.getTime() - a.publishedAt.getTime();
      return b.comments - a.comments;
    });

  const visible = sorted.slice(0, limit);
  const top1Count = sorted.filter(p => p.isTopOnePercent).length;

  return (
    <div className="min-h-screen bg-[#050507] text-white">
      {/* Ambient glow */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[10%] left-[5%] w-[45vw] h-[45vw] bg-violet-700/[0.04] blur-[130px] rounded-full" />
        <div className="absolute bottom-[15%] right-[5%] w-[40vw] h-[40vw] bg-cyan-700/[0.03] blur-[130px] rounded-full" />
      </div>

      {/* ── Header ── */}
      <header className="sticky top-0 z-50 bg-[#050507]/88 backdrop-blur-xl border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 pt-4 pb-3">
          {/* Logo row */}
          <div className="flex items-center justify-between gap-4 mb-3">
            <div className="flex items-center gap-3">
              {/* Nested circle logo */}
              <div className="relative w-7 h-7 flex-shrink-0">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-400 to-violet-600" />
                <div className="absolute inset-[3px] rounded-full bg-[#050507]" />
                <div className="absolute inset-[5px] rounded-full bg-gradient-to-br from-cyan-400 to-violet-600" />
              </div>
              <div>
                <div className="font-syncopate font-bold text-[15px] tracking-tight leading-none">
                  NEURAL<span className="text-cyan-400/60">.</span>FEED
                </div>
                <div className="text-[8px] uppercase tracking-[0.35em] text-white/25 mt-0.5">
                  AI Signal Intelligence
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {lastUpdated && !loading && (
                <span className="text-[10px] text-white/22 hidden sm:block">
                  {timeAgo(lastUpdated)} ago
                </span>
              )}
              <button
                onClick={fetchAll}
                disabled={loading}
                className="flex items-center gap-2 text-[11px] px-3 py-1.5 rounded-full border border-white/10 text-white/45 hover:text-white/75 hover:border-white/22 transition-all disabled:opacity-35 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                    Scanning
                  </>
                ) : (
                  <>↻ Refresh</>
                )}
              </button>
            </div>
          </div>

          {/* Filter + sort row */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-hide">
            {SOURCES.map(src => {
              const cnt = src === 'all'
                ? posts.length
                : posts.filter(p => p.source === src).length;
              return (
                <button
                  key={src}
                  onClick={() => { setFilter(src); setLimit(PAGE_SIZE); }}
                  className={`flex-shrink-0 text-[11px] px-3 py-1 rounded-full transition-all ${
                    filter === src
                      ? 'bg-cyan-500/14 text-cyan-300 border border-cyan-500/28'
                      : 'text-white/32 border border-white/[0.07] hover:text-white/58 hover:border-white/14'
                  }`}
                >
                  {SOURCE_LABELS[src]}
                  {cnt > 0 && (
                    <span className={`ml-1.5 ${filter === src ? 'text-cyan-400/60' : 'text-white/18'}`}>
                      {cnt}
                    </span>
                  )}
                </button>
              );
            })}

            <div className="ml-auto pl-3 flex-shrink-0 flex items-center gap-0.5 border-l border-white/[0.07]">
              {(['signal', 'recent', 'comments'] as SortBy[]).map(s => (
                <button
                  key={s}
                  onClick={() => { setSortBy(s); setLimit(PAGE_SIZE); }}
                  className={`text-[10px] px-2 py-1 rounded-md transition-all ${
                    sortBy === s
                      ? 'text-violet-300 bg-violet-500/10'
                      : 'text-white/22 hover:text-white/50'
                  }`}
                >
                  {s === 'signal' ? 'Signal' : s === 'recent' ? 'New' : 'Active'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* ── Status bar ── */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-2.5 flex items-center gap-4 flex-wrap border-b border-white/[0.04]">
        <StatusBar statuses={statuses} />
        {!loading && sorted.length > 0 && (
          <div className="ml-auto text-[10px] text-white/22">
            {sorted.length} posts
            {top1Count > 0 && (
              <> · <span className="text-yellow-500/75">{top1Count} top 1%</span></>
            )}
          </div>
        )}
      </div>

      {/* ── Signal legend ── */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-2 flex items-center gap-2 text-[9px] text-white/18">
        <span>Signal score:</span>
        <span>45% platform rank</span>
        <span className="text-white/10">·</span>
        <span>25% AI relevance</span>
        <span className="text-white/10">·</span>
        <span>20% recency</span>
        <span className="text-white/10">·</span>
        <span>10% engagement</span>
      </div>

      {/* ── Main feed ── */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-5 pb-24">
        {loading && posts.length === 0 ? (
          <LoadingState />
        ) : sorted.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
              <AnimatePresence>
                {visible.map((post, i) => (
                  <PostCard key={post.id} post={post} index={i} />
                ))}
              </AnimatePresence>
            </div>

            {sorted.length > limit && (
              <div className="mt-8 flex justify-center">
                <button
                  onClick={() => setLimit(l => l + PAGE_SIZE)}
                  className="text-[12px] px-5 py-2 rounded-full border border-white/10 text-white/40 hover:text-white/70 hover:border-white/22 transition-all"
                >
                  Load {Math.min(PAGE_SIZE, sorted.length - limit)} more
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-white/[0.04] py-6">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-[9px] text-white/18">
          <span>Sources: Hacker News · Reddit (ML/LocalLLaMA/AI/Singularity) · GitHub · Dev.to</span>
          <span>Auto-refreshes every 15 minutes</span>
        </div>
      </footer>
    </div>
  );
};

const LoadingState: React.FC = () => (
  <div className="flex flex-col items-center justify-center py-40 gap-6">
    <div className="relative w-14 h-14">
      <div className="absolute inset-0 rounded-full border border-cyan-500/25 animate-ping" />
      <div className="absolute inset-0 rounded-full border border-violet-500/25 animate-pulse" style={{ animationDelay: '0.5s' }} />
      <div className="absolute inset-3 rounded-full bg-gradient-to-br from-cyan-500/20 to-violet-600/20" />
    </div>
    <div className="text-center">
      <p className="text-white/55 text-sm font-light">Scanning AI signals</p>
      <p className="text-white/22 text-xs mt-1">Hacker News · Reddit · GitHub · Dev.to</p>
    </div>
  </div>
);

const EmptyState: React.FC = () => (
  <div className="flex flex-col items-center justify-center py-32">
    <p className="text-white/35 text-sm">No posts found for this filter.</p>
  </div>
);

export default App;
