import Link from 'next/link'
import { getAllPosts } from '../lib/posts'

export default function Home({ posts }) {
  return (
    <div style={{ padding: '40px' }}>
      <h1>🎬 Movies, Stories & Culture</h1>

      {posts.map(post => (
        <div key={post.slug} style={{ marginBottom: '20px' }}>
          <h2>
            <Link href={`/blog/${post.slug}`}>
              {post.title}
            </Link>
          </h2>
          <p>{post.description}</p>
        </div>
      ))}
    </div>
  )
}

export async function getStaticProps() {
  const posts = getAllPosts()
  return { props: { posts } }
}