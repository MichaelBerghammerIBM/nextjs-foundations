import { fetchPosts } from '@repo/api/blog';
import { ImageResponse } from 'next/og';
import { getPost } from '@/lib/posts';

export const alt = 'Blog post preview';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Lets CDNs/crawler caches hold the image (s-maxage) and refresh it in the background at
// most once a day, so edits to a post eventually show up without a redeploy.
export const revalidate = 86400;

// Prerender images for the same posts as the page, so they are generated once at build
// time and served as static files. Other slugs are generated on first request and then
// cached like any ISR route, so repeated shares never re-render the image.
export async function generateStaticParams() {
  const posts = await fetchPosts(10);
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);
  const title = post?.title ?? 'Post not found';

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        color: 'white',
        backgroundImage: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div
          style={{
            display: 'flex',
            padding: '8px 20px',
            borderRadius: 999,
            fontSize: 26,
            background: 'rgba(255,255,255,0.15)',
          }}
        >
          {post?.category ?? 'Blog'}
        </div>
        {post ? (
          <div style={{ display: 'flex', fontSize: 26, opacity: 0.7 }}>
            {`${post.readingTime} min read`}
          </div>
        ) : null}
      </div>

      <div
        style={{
          display: 'flex',
          fontSize: title.length > 60 ? 60 : 72,
          fontWeight: 700,
          lineHeight: 1.1,
          letterSpacing: -1,
        }}
      >
        {title}
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 28,
        }}
      >
        <div style={{ display: 'flex', opacity: 0.85 }}>
          {post ? `By ${post.author.name}` : ''}
        </div>
        <div style={{ display: 'flex', fontWeight: 700 }}>VAF Blog</div>
      </div>
    </div>,
    {
      ...size,
      headers: {
        // Browsers/crawlers keep it 1h; shared caches 1 day, then serve stale while refreshing.
        'Cache-Control':
          'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800',
      },
    }
  );
}
