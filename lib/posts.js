import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const postsDirectory = path.join(process.cwd(), 'content/posts')

export function getAllPosts() {
  const files = fs.readdirSync(postsDirectory)

  return files.map((filename) => {
    const slug = filename.replace('.md', '')
    const filePath = path.join(postsDirectory, filename)
    const content = fs.readFileSync(filePath, 'utf8')
    const { data } = matter(content)

    return { slug, ...data }
  })
}

export function getPostBySlug(slug) {
  const fullPath = path.join(postsDirectory, `${slug}.md`)
  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)

  return { data, content }
}