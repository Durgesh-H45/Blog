import { getAllPosts, getPostBySlug } from '../../lib/posts'
import { MDXRemote } from 'next-mdx-remote'
import { serialize } from 'next-mdx-remote/serialize'

export default function Post({ source, frontMatter }) {
  return (
    <div
      style={{
        maxWidth: '900px',
        margin: '0 auto',
        padding: '20px',
      }}
    >
      <h1 style={{ fontSize: 'clamp(1.5rem, 5vw, 2.2rem)', marginBottom: '14px' }}>
        {frontMatter.title}
      </h1>
      <img
        src={frontMatter.image}
        alt={frontMatter.title}
        style={{
          width: '100%',
          maxWidth: '700px',
          height: 'auto',
          borderRadius: '10px',
          marginBottom: '18px',
          display: 'block',
        }}
      />
      <div style={{ lineHeight: 1.7, fontSize: 'clamp(1rem, 2.8vw, 1.1rem)' }}>
        <MDXRemote {...source} />
      </div>
    </div>
  )
}

export async function getStaticPaths() {
  const posts = getAllPosts()

  return {
    paths: posts.map((post) => ({
      params: { slug: post.slug },
    })),
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  const { data, content } = getPostBySlug(params.slug)
  const mdxSource = await serialize(content)

  return {
    props: {
      source: mdxSource,
      frontMatter: data,
    },
  }
}
