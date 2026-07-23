import type { GuestbookEntry } from './types';

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const REPO = process.env.NEXT_PUBLIC_GITHUB_REPO ?? 'owner/repo';

const BASE = 'https://api.github.com';

async function githubFetch(path: string, options?: RequestInit) {
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      Authorization: `token ${GITHUB_TOKEN}`,
      Accept: 'application/vnd.github.v3+json',
      'User-Agent': 'personal-site-guestbook',
      ...options?.headers,
    },
  });
  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export async function getGuestbookEntries(): Promise<GuestbookEntry[]> {
  const issues = await githubFetch(
    `/repos/${REPO}/issues?labels=guestbook&state=open&sort=created&direction=desc&per_page=50`
  );

  return issues.map((issue: any) => ({
    id: issue.number,
    nickname: issue.title.replace(/^guestbook: /, ''),
    content: issue.body ?? '',
    created_at: issue.created_at,
  }));
}

export async function createGuestbookEntry(
  nickname: string,
  content: string
): Promise<GuestbookEntry> {
  const issue = await githubFetch(`/repos/${REPO}/issues`, {
    method: 'POST',
    body: JSON.stringify({
      title: `guestbook: ${nickname}`,
      body: content,
      labels: ['guestbook'],
    }),
  });

  return {
    id: issue.number,
    nickname,
    content,
    created_at: issue.created_at,
  };
}
