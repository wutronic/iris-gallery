
import { Post } from '../types';
import { computeAIRelevance, isAIRelated } from './aiKeywords';

// Hacker News via Algolia search API
export async function fetchHackerNews(): Promise<Post[]> {
  const yesterday = Math.floor((Date.now() - 48 * 3600 * 1000) / 1000);

  const [popular, recent] = await Promise.all([
    fetch(
      'https://hn.algolia.com/api/v1/search?query=AI+LLM+GPT+Claude+Gemini+machine+learning+neural&tags=story&hitsPerPage=80&numericFilters=points%3E10'
    )
      .then(r => r.json())
      .catch(() => ({ hits: [] })),
    fetch(
      `https://hn.algolia.com/api/v1/search_by_date?query=AI+LLM+GPT+Claude+machine+learning&tags=story&hitsPerPage=50&numericFilters=created_at_i%3E${yesterday}`
    )
      .then(r => r.json())
      .catch(() => ({ hits: [] })),
  ]);

  const seen = new Set<string>();
  const posts: Post[] = [];

  for (const hit of [...(popular.hits ?? []), ...(recent.hits ?? [])]) {
    if (!hit.title || seen.has(hit.objectID)) continue;
    const text = hit.title + ' ' + (hit.story_text ?? '') + ' ' + (hit.url ?? '');
    if (!isAIRelated(text)) continue;
    seen.add(hit.objectID);

    posts.push({
      id: `hn-${hit.objectID}`,
      title: hit.title,
      url: hit.url ?? `https://news.ycombinator.com/item?id=${hit.objectID}`,
      source: 'hackernews',
      rawScore: hit.points ?? 0,
      normalizedScore: 0,
      signalScore: 0,
      percentile: 0,
      isTopOnePercent: false,
      isTopFivePercent: false,
      comments: hit.num_comments ?? 0,
      publishedAt: new Date(hit.created_at),
      author: hit.author ?? 'unknown',
      aiRelevance: computeAIRelevance(hit.title + ' ' + (hit.story_text ?? '')),
    });
  }

  return posts;
}

// Reddit top posts from AI-focused subreddits
const SUBREDDITS = ['MachineLearning', 'LocalLLaMA', 'artificial', 'singularity', 'AINews', 'OpenAI'];

export async function fetchReddit(): Promise<Post[]> {
  const posts: Post[] = [];
  const seen = new Set<string>();

  const results = await Promise.allSettled(
    SUBREDDITS.map(sub =>
      fetch(`https://www.reddit.com/r/${sub}/top.json?t=day&limit=50`)
        .then(r => r.json())
        .then(data => ({ sub, data }))
    )
  );

  for (const result of results) {
    if (result.status !== 'fulfilled') continue;
    const { sub, data } = result.value;
    if (!data?.data?.children) continue;

    for (const { data: post } of data.data.children) {
      if (post.stickied || seen.has(post.id)) continue;
      seen.add(post.id);

      posts.push({
        id: `reddit-${post.id}`,
        title: post.title,
        url: post.url?.startsWith('/r/')
          ? `https://reddit.com${post.url}`
          : (post.url ?? `https://reddit.com${post.permalink}`),
        source: 'reddit',
        rawScore: post.score ?? 0,
        normalizedScore: 0,
        signalScore: 0,
        percentile: 0,
        isTopOnePercent: false,
        isTopFivePercent: false,
        comments: post.num_comments ?? 0,
        publishedAt: new Date(post.created_utc * 1000),
        author: post.author ?? 'unknown',
        subreddit: sub,
        aiRelevance: computeAIRelevance(post.title + ' ' + (post.selftext ?? '')),
        tags: post.link_flair_text ? [post.link_flair_text] : undefined,
      });
    }
  }

  return posts;
}

// GitHub trending AI repositories (search API)
export async function fetchGitHub(): Promise<Post[]> {
  const daysAgo = new Date(Date.now() - 3 * 86400000).toISOString().split('T')[0];

  const res = await fetch(
    `https://api.github.com/search/repositories?q=topic:llm+OR+topic:ai+OR+topic:machine-learning+created:>${daysAgo}&sort=stars&order=desc&per_page=50`,
    { headers: { Accept: 'application/vnd.github.v3+json' } }
  );

  if (!res.ok) throw new Error(`GitHub ${res.status}`);
  const data = await res.json();

  return (data.items ?? []).map((repo: any): Post => ({
    id: `github-${repo.id}`,
    title: repo.description
      ? `${repo.name}: ${repo.description}`
      : repo.full_name,
    url: repo.html_url,
    source: 'github',
    rawScore: repo.stargazers_count,
    normalizedScore: 0,
    signalScore: 0,
    percentile: 0,
    isTopOnePercent: false,
    isTopFivePercent: false,
    comments: 0,
    publishedAt: new Date(repo.created_at),
    author: repo.owner.login,
    stars: repo.stargazers_count,
    language: repo.language ?? undefined,
    aiRelevance: computeAIRelevance(
      repo.name + ' ' + (repo.description ?? '') + ' ' + (repo.topics ?? []).join(' ')
    ),
    tags: (repo.topics ?? []).slice(0, 3),
  }));
}

// Dev.to AI/ML articles
export async function fetchDevTo(): Promise<Post[]> {
  const [ai, ml] = await Promise.all([
    fetch('https://dev.to/api/articles?tag=ai&top=7&per_page=30').then(r => r.json()).catch(() => []),
    fetch('https://dev.to/api/articles?tag=machinelearning&top=7&per_page=20').then(r => r.json()).catch(() => []),
  ]);

  const all = [...(Array.isArray(ai) ? ai : []), ...(Array.isArray(ml) ? ml : [])];
  const seen = new Set<number>();

  return all
    .filter((a: any) => {
      if (seen.has(a.id)) return false;
      seen.add(a.id);
      return isAIRelated(
        a.title + ' ' + (a.description ?? '') + ' ' + (a.tag_list ?? []).join(' ')
      );
    })
    .map((a: any): Post => ({
      id: `devto-${a.id}`,
      title: a.title,
      url: a.url,
      source: 'devto',
      rawScore: a.positive_reactions_count ?? 0,
      normalizedScore: 0,
      signalScore: 0,
      percentile: 0,
      isTopOnePercent: false,
      isTopFivePercent: false,
      comments: a.comments_count ?? 0,
      publishedAt: new Date(a.published_at),
      author: a.user?.username ?? 'unknown',
      aiRelevance: computeAIRelevance(
        a.title + ' ' + (a.description ?? '') + ' ' + (a.tag_list ?? []).join(' ')
      ),
      tags: (a.tag_list ?? []).slice(0, 3),
    }));
}
