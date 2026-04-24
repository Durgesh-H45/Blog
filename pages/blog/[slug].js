import { getAllPosts, getPostBySlug } from '../../lib/posts'
import { MDXRemote } from 'next-mdx-remote'
import { serialize } from 'next-mdx-remote/serialize'

export default function Post({ source, frontMatter }) {
  return (
    <div style={{ padding: '40px' }}>
      <h1>{frontMatter.title}</h1>
      <img src={frontMatter.image} alt={frontMatter.title} width="600" />
      <MDXRemote {...source} />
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
