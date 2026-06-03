
import React from 'react';
import { motion } from 'framer-motion';
import { Post } from '../types';
import { timeAgo } from '../utils/time';

const SOURCE_CONFIG = {
  hackernews: { label: 'HN', color: '#f97316', bg: 'rgba(249,115,22,0.12)', border: 'rgba(249,115,22,0.28)' },
  reddit:     { label: 'Reddit', color: '#f87171', bg: 'rgba(248,113,113,0.12)', border: 'rgba(248,113,113,0.28)' },
  github:     { label: 'GitHub', color: '#4ade80', bg: 'rgba(74,222,128,0.12)', border: 'rgba(74,222,128,0.28)' },
  devto:      { label: 'Dev.to', color: '#a78bfa', bg: 'rgba(167,139,250,0.12)', border: 'rgba(167,139,250,0.28)' },
};

interface PostCardProps {
  post: Post;
  index: number;
}

const PostCard: React.FC<PostCardProps> = ({ post, index }) => {
  const src = SOURCE_CONFIG[post.source];
  const score = Math.round(post.signalScore);
  const delay = Math.min(index * 0.025, 0.5);

  const barColor =
    score >= 80
      ? 'linear-gradient(90deg, #8b5cf6, #00f5ff)'
      : score >= 60
      ? 'linear-gradient(90deg, #6d28d9, #8b5cf6)'
      : 'rgba(255,255,255,0.12)';

  const scoreTextColor =
    score >= 80 ? '#67e8f9' : score >= 60 ? '#a78bfa' : '#ffffff40';

  return (
    <motion.a
      href={post.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay }}
      whileHover={{ y: -2, borderColor: 'rgba(255,255,255,0.13)' }}
      className="flex flex-col rounded-xl border bg-[#0c0c11] hover:bg-[#0f0f16] transition-colors group cursor-pointer"
      style={{ borderColor: 'rgba(255,255,255,0.07)' }}
    >
      <div className="p-4 flex flex-col h-full gap-3">
        {/* Top row */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span
              className="text-[10px] font-medium px-2 py-0.5 rounded-full"
              style={{ color: src.color, background: src.bg, border: `1px solid ${src.border}` }}
            >
              {src.label}
            </span>
            {post.subreddit && (
              <span className="text-[10px] text-white/30">r/{post.subreddit}</span>
            )}
            {post.language && (
              <span className="text-[10px] text-white/30">{post.language}</span>
            )}
          </div>
          <div className="flex items-center gap-1.5 flex-shrink-0">
            {post.isTopOnePercent && (
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 whitespace-nowrap">
                ✦ Top 1%
              </span>
            )}
            {post.isTopFivePercent && (
              <span className="text-[9px] font-medium px-1.5 py-0.5 rounded-full bg-orange-500/15 text-orange-400 border border-orange-500/20 whitespace-nowrap">
                ↑ Hot
              </span>
            )}
            <span className="text-[10px] text-white/25">{timeAgo(post.publishedAt)}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-sm leading-snug text-white/85 group-hover:text-white transition-colors line-clamp-3 flex-1">
          {post.title}
        </h3>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {post.tags.map(tag => (
              <span key={tag} className="text-[9px] px-1.5 py-0.5 rounded bg-white/5 text-white/30">
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Stats */}
        <div className="flex items-center gap-3 text-[11px] text-white/35">
          <span className="truncate max-w-[120px]">{post.author}</span>
          {post.rawScore > 0 && (
            <span className="flex-shrink-0">
              {post.source === 'github' ? `★ ${post.rawScore.toLocaleString()}` : `▲ ${post.rawScore.toLocaleString()}`}
            </span>
          )}
          {post.comments > 0 && (
            <span className="flex-shrink-0">● {post.comments} comments</span>
          )}
        </div>

        {/* Signal score bar */}
        <div className="flex items-center gap-2 pt-1 border-t border-white/[0.05]">
          <div className="flex-1 h-[3px] rounded-full bg-white/5 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${score}%` }}
              transition={{ duration: 0.7, delay: delay + 0.15, ease: 'easeOut' }}
              className="h-full rounded-full"
              style={{ background: barColor }}
            />
          </div>
          <span className="text-[10px] font-mono tabular-nums flex-shrink-0" style={{ color: scoreTextColor }}>
            {score}
          </span>
        </div>
      </div>
    </motion.a>
  );
};

export default PostCard;
