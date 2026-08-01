import { promises as fs } from 'node:fs';
import path from 'node:path';
import { NextResponse } from 'next/server';

export const dynamic = 'force-static';

const FRAME_NAME_PATTERN = /^frame_(\d{4})\.webp$/;

export async function GET() {
  const directory = path.join(process.cwd(), 'public', 'frames_30fps');
  const entries = await fs.readdir(directory);
  const frames = entries
    .map((name) => {
      const match = name.match(FRAME_NAME_PATTERN);
      return match ? { name, index: Number(match[1]) } : null;
    })
    .filter((frame): frame is { name: string; index: number } => frame !== null)
    .sort((a, b) => a.index - b.index)
    .map(({ name }) => `/frames_30fps/${name}`);

  return NextResponse.json(
    { frames, count: frames.length },
    { headers: { 'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400' } },
  );
}
