import { getPostBySlug } from '@/lib/posts'
import { remark } from 'remark'
import html from 'remark-html'
import Link from 'next/link'

export default async function Post({ params }) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  const processed = await remark().use(html).process(post.content)
  const contentHtml = processed.toString()

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
    <Link href="/" className="text-sm text-gray-500 hover:underline">← Voltar</Link>
      <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
      <p className="text-sm text-gray-500 mb-8">{post.date}</p>
      <div dangerouslySetInnerHTML={{ __html: contentHtml }} />
    </div>
  )
}