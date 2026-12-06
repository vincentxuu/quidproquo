// src/utils/relatedPosts.ts
import { isPublishedPost, type Post } from './content';
import { getSeriesSlug } from './series';
import { getPostSeries } from './seriesNav';
import type { PostIndex } from './post-index';

/**
 * Returns up to `max` posts related to the given post using the Phase 1C mix:
 * 40% tag overlap + 30% category + 20% temporal proximity + 10% same series.
 */
const RECENCY_WINDOW_MS = 365 * 24 * 60 * 60 * 1000;

function lowerBound(times: number[], target: number): number {
  let lo = 0;
  let hi = times.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (times[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function upperBound(times: number[], target: number): number {
  let lo = 0;
  let hi = times.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (times[mid] <= target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

/**
 * Only posts that can score > 0: shared tag, same category, shared series, or
 * within the 365-day recency window. The old code scored every post of the
 * same language (~3,800 candidates per page); this keeps identical results
 * while shrinking the candidate list to a few dozen.
 */
function relatedCandidates(post: Post, index: PostIndex): Post[] {
  const lang = post.data.lang;
  const seen = new Set<string>();
  const out: Post[] = [];
  const add = (list: Post[] | undefined) => {
    if (!list) return;
    for (const candidate of list) {
      if (seen.has(candidate.id)) continue;
      seen.add(candidate.id);
      out.push(candidate);
    }
  };

  for (const tag of post.data.tags ?? []) add(index.byTag.get(`${lang}|${tag}`));
  add(index.byCategory.get(`${lang}|${post.data.category}`));
  for (const slug of index.seriesSlugsByPostId.get(post.id) ?? []) add(index.bySeries.get(`${lang}|${slug}`));

  const byDate = index.byLangByDate.get(lang);
  if (byDate) {
    const time = post.data.date.getTime();
    const from = lowerBound(byDate.times, time - RECENCY_WINDOW_MS);
    const to = upperBound(byDate.times, time + RECENCY_WINDOW_MS);
    for (let i = from; i < to; i += 1) {
      const candidate = byDate.posts[i];
      if (seen.has(candidate.id)) continue;
      seen.add(candidate.id);
      out.push(candidate);
    }
  }

  // Match the original allPosts order exactly for stable tie-breaking; sorting
  // by date alone is not enough when several posts share the same date.
  const order = index.indexByIdByLang.get(lang);
  return out.sort((a, b) => (order?.get(a.id) ?? Infinity) - (order?.get(b.id) ?? Infinity));
}

export function getRelatedPosts(post: Post, allPosts: Post[], max = 3, index?: PostIndex): Post[] {
  const candidates = index ? relatedCandidates(post, index) : allPosts;
  return candidates
    .filter(p => p.id !== post.id && p.data.lang === post.data.lang && isPublishedPost(p))
    .map(p => ({ post: p, score: getRelatedPostScore(post, p, index) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || b.post.data.date.getTime() - a.post.data.date.getTime())
    .slice(0, max)
    .map(({ post: p }) => p);
}

export function getRelatedPostScore(post: Post, candidate: Post, index?: PostIndex): number {
  const tags = post.data.tags ?? [];
  const candidateTags = candidate.data.tags ?? [];
  const tagScore = getJaccardScore(tags, candidateTags);
  const categoryScore = post.data.category === candidate.data.category ? 1 : 0;
  const recencyScore = getRecencyScore(post.data.date, candidate.data.date);
  const candidateSeries = new Set(
    index?.seriesSlugsByPostId.get(candidate.id) ?? getPostSeries(candidate).map(m => getSeriesSlug(m.name)),
  );
  const postSeries = index?.seriesSlugsByPostId.get(post.id) ?? getPostSeries(post).map(m => getSeriesSlug(m.name));
  const seriesScore = postSeries.some(slug => candidateSeries.has(slug)) ? 1 : 0;

  return tagScore * 0.4 + categoryScore * 0.3 + recencyScore * 0.2 + seriesScore * 0.1;
}

function getJaccardScore(a: string[], b: string[]): number {
  if (a.length === 0 || b.length === 0) return 0;
  const left = new Set(a);
  const right = new Set(b);
  const union = new Set([...left, ...right]);
  let intersection = 0;

  for (const tag of left) {
    if (right.has(tag)) intersection += 1;
  }

  return union.size > 0 ? intersection / union.size : 0;
}

function getRecencyScore(a: Date, b: Date): number {
  const days = Math.abs(a.getTime() - b.getTime()) / (1000 * 60 * 60 * 24);
  return Math.max(0, 1 - days / 365);
}
