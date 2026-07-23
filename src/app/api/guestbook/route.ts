import { NextRequest, NextResponse } from 'next/server';
import { getGuestbookEntries, createGuestbookEntry } from '@/lib/github';

const rateMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);

  if (rateMap.size > 1000) {
    for (const [key, val] of rateMap) {
      if (now > val.resetAt) rateMap.delete(key);
    }
  }

  if (!entry || now > entry.resetAt) {
    rateMap.set(ip, { count: 1, resetAt: now + 3600_000 });
    return true;
  }

  if (entry.count >= 5) return false;
  entry.count++;
  return true;
}

export async function GET() {
  try {
    const entries = await getGuestbookEntries();
    return NextResponse.json(entries);
  } catch {
    return NextResponse.json(
      { error: 'Failed to fetch guestbook entries' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for') ?? 'unknown';
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: '留言太频繁了，请一小时后再试。' },
      { status: 429 }
    );
  }

  try {
    const { nickname, content } = await request.json();

    if (!nickname || !content) {
      return NextResponse.json(
        { error: '昵称和内容不能为空' },
        { status: 400 }
      );
    }
    if (nickname.length > 50 || content.length > 1000) {
      return NextResponse.json(
        { error: '昵称不超过50字，内容不超过1000字' },
        { status: 400 }
      );
    }

    const entry = await createGuestbookEntry(nickname.trim(), content.trim());
    return NextResponse.json(entry, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: '留言提交失败，请稍后再试。' },
      { status: 500 }
    );
  }
}
