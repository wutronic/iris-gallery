
import React from 'react';
import { SourceStatus } from '../types';

const LABELS: Record<string, string> = {
  hackernews: 'Hacker News',
  reddit: 'Reddit',
  github: 'GitHub',
  devto: 'Dev.to',
};

interface StatusBarProps {
  statuses: SourceStatus[];
}

const StatusBar: React.FC<StatusBarProps> = ({ statuses }) => {
  if (statuses.length === 0) return null;

  return (
    <div className="flex items-center gap-4 flex-wrap">
      {statuses.map(s => (
        <div key={s.source} className="flex items-center gap-1.5">
          <span
            className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
              s.status === 'loading'
                ? 'bg-cyan-400/60 animate-pulse'
                : s.status === 'success'
                ? 'bg-emerald-400'
                : s.status === 'error'
                ? 'bg-red-400/70'
                : 'bg-white/20'
            }`}
          />
          <span className="text-[11px] text-white/35">
            {LABELS[s.source]}
            {s.status === 'success' && <span className="text-white/20 ml-1">{s.count}</span>}
            {s.status === 'loading' && <span className="text-white/20 ml-0.5">…</span>}
            {s.status === 'error' && <span className="text-red-400/60 ml-1">failed</span>}
          </span>
        </div>
      ))}
    </div>
  );
};

export default StatusBar;
