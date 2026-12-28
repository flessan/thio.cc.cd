declare module 'virtual:blog-posts' {
  export type BlogPost = {
    slug: string
    title: string
    date: string
    description: string
    category: string
    image: string
    imageAlt: string
    language: 'en' | 'id'
    topics: string[]
  }

  const blogPosts: BlogPost[]
  export default blogPosts
}
