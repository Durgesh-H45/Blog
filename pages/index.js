import Link from 'next/link'
import { getAllPosts } from '../lib/posts'

export default function Home({ posts }) {
  return (
    <div
      style={{
        maxWidth: '900px',
        margin: '0 auto',
        padding: 'clamp(12px, 4vw, 20px)',
      }}
    >
      <h1 style={{ fontSize: 'clamp(1.6rem, 5vw, 2.2rem)', marginBottom: '20px' }}>
        🎬 Movies, Stories & Culture
      </h1>

      {posts.map((post) => (
        <div
          key={post.slug}
          style={{
            marginBottom: '18px',
            padding: 'clamp(10px, 3vw, 16px)',
            border: '1px solid #e5e7eb',
            borderRadius: '10px',
          }}
        >
          <img
            src={post.image}
            alt={post.title}
            style={{
              width: '100%',
              aspectRatio: '16 / 9',
              height: 'auto',
              objectFit: 'cover',
              borderRadius: '8px',
              marginBottom: '10px',
              display: 'block',
            }}
          />
          <h2 style={{ fontSize: 'clamp(1.1rem, 4vw, 1.4rem)', marginBottom: '6px' }}>
            <Link href={`/blog/${post.slug}`}>
              {post.title}
            </Link>
          </h2>
          <p style={{ margin: 0, lineHeight: 1.5 }}>{post.description}</p>
        </div>
      ))}
    </div>
  )
}

export async function getStaticProps() {
  const posts = getAllPosts()
  return { props: { posts } }
}