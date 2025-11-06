'use client'

import Link from 'next/link'

const posts = [
  {
    id: 1,
    title: "The Secret Life of Capuchin Monkeys",
    excerpt: "Discover the fascinating world of capuchin monkeys and their incredible problem-solving abilities.",
    date: "2025-10-15",
    image: "🐵"
  },
  {
    id: 2,
    title: "Gorillas: Gentle Giants of the Forest",
    excerpt: "Learn about gorilla social structures and why these magnificent creatures need our protection.",
    date: "2025-10-20",
    image: "🦍"
  },
  {
    id: 3,
    title: "Orangutans: Masters of the Canopy",
    excerpt: "Explore how orangutans use tools and navigate the rainforest with remarkable intelligence.",
    date: "2025-10-25",
    image: "🦧"
  },
  {
    id: 4,
    title: "Spider Monkeys: Acrobats of the Amazon",
    excerpt: "Watch spider monkeys swing through trees with their prehensile tails and agile movements.",
    date: "2025-11-01",
    image: "🐒"
  }
]

export default function Home() {
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <header style={{
        background: 'rgba(255, 255, 255, 0.95)',
        padding: '2rem',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        textAlign: 'center'
      }}>
        <h1 style={{
          fontSize: '3rem',
          margin: 0,
          color: '#333',
          textShadow: '2px 2px 4px rgba(0,0,0,0.1)'
        }}>
          🐵 Monkey Blog 🍌
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#666', margin: '0.5rem 0 0 0' }}>
          Your daily dose of primate wisdom
        </p>
      </header>

      <main style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '3rem 2rem'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem'
        }}>
          {posts.map(post => (
            <Link
              key={post.id}
              href={`/post/${post.id}`}
              style={{ textDecoration: 'none' }}
            >
              <article style={{
                background: 'white',
                borderRadius: '12px',
                padding: '2rem',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                transition: 'transform 0.2s, box-shadow 0.2s',
                cursor: 'pointer',
                height: '100%'
              }}
              onMouseOver={e => {
                e.currentTarget.style.transform = 'translateY(-5px)'
                e.currentTarget.style.boxShadow = '0 8px 12px rgba(0,0,0,0.2)'
              }}
              onMouseOut={e => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)'
              }}>
                <div style={{ fontSize: '4rem', textAlign: 'center', marginBottom: '1rem' }}>
                  {post.image}
                </div>
                <h2 style={{
                  color: '#333',
                  fontSize: '1.5rem',
                  marginBottom: '0.5rem'
                }}>
                  {post.title}
                </h2>
                <p style={{
                  color: '#666',
                  fontSize: '0.9rem',
                  marginBottom: '1rem'
                }}>
                  {post.date}
                </p>
                <p style={{
                  color: '#555',
                  lineHeight: '1.6'
                }}>
                  {post.excerpt}
                </p>
                <div style={{
                  marginTop: '1.5rem',
                  color: '#667eea',
                  fontWeight: 'bold'
                }}>
                  Read more →
                </div>
              </article>
            </Link>
          ))}
        </div>
      </main>

      <footer style={{
        background: 'rgba(255, 255, 255, 0.95)',
        padding: '2rem',
        textAlign: 'center',
        marginTop: '3rem'
      }}>
        <p style={{ color: '#666', margin: 0 }}>
          © 2025 Monkey Blog. All bananas reserved. 🍌
        </p>
      </footer>
    </div>
  )
}
