import Link from 'next/link'

const posts = {
  1: {
    title: "The Secret Life of Capuchin Monkeys",
    date: "2025-10-15",
    image: "🐵",
    content: `
      <p>Capuchin monkeys are among the most intelligent primates in the world. Found throughout Central and South America, these small but mighty creatures have captured the attention of researchers and nature enthusiasts alike.</p>

      <h3>Tool Use and Intelligence</h3>
      <p>What makes capuchins truly remarkable is their ability to use tools. They've been observed using rocks to crack open nuts, using sticks to extract insects from tree bark, and even using leaves as makeshift umbrellas during rain.</p>

      <h3>Social Structure</h3>
      <p>Capuchins live in groups of 10-35 individuals, with a complex social hierarchy. They communicate through a variety of vocalizations, facial expressions, and body language. Their social bonds are incredibly strong, and they've been observed comforting distressed group members.</p>

      <h3>Conservation Status</h3>
      <p>While some capuchin species are doing well, others face threats from habitat loss and the illegal pet trade. Conservation efforts are crucial to ensure these amazing primates continue to thrive in the wild.</p>
    `
  },
  2: {
    title: "Gorillas: Gentle Giants of the Forest",
    date: "2025-10-20",
    image: "🦍",
    content: `
      <p>Despite their imposing size and strength, gorillas are gentle, peaceful animals that live in close-knit family groups led by a dominant silverback male.</p>

      <h3>Family Life</h3>
      <p>Gorilla families consist of one silverback male, several adult females, and their offspring. The silverback is responsible for protecting the group, making decisions about when and where to travel, and mediating conflicts.</p>

      <h3>Communication</h3>
      <p>Gorillas have at least 25 recognized vocalizations, including grunts, barks, and hoots. They also communicate through gestures and body postures. The famous chest-beating display is usually a sign of excitement rather than aggression.</p>

      <h3>Conservation Challenges</h3>
      <p>All gorilla species are endangered due to habitat loss, poaching, and disease. Organizations worldwide are working to protect gorilla populations through anti-poaching efforts, habitat preservation, and community education programs.</p>

      <h3>Did You Know?</h3>
      <p>Gorillas share 98.3% of their DNA with humans, making them one of our closest living relatives!</p>
    `
  },
  3: {
    title: "Orangutans: Masters of the Canopy",
    date: "2025-10-25",
    image: "🦧",
    content: `
      <p>Orangutans are the largest tree-dwelling mammals on Earth. These red-haired apes spend most of their lives high in the rainforest canopy, swinging from branch to branch with remarkable grace.</p>

      <h3>Intelligence and Tool Use</h3>
      <p>Orangutans are considered one of the most intelligent primates. They've been observed making tools to extract honey from beehives, using leaves as gloves to handle spiny fruits, and even fashioning rain hats from large leaves.</p>

      <h3>Solitary Lifestyle</h3>
      <p>Unlike most primates, orangutans are largely solitary. Adult males roam large territories, while females live with their dependent offspring. Young orangutans stay with their mothers for up to 8 years, learning essential survival skills.</p>

      <h3>Habitat and Diet</h3>
      <p>Orangutans inhabit the rainforests of Borneo and Sumatra. They're primarily frugivorous, with fruit making up about 60% of their diet. They also eat leaves, bark, insects, and occasionally bird eggs.</p>

      <h3>Critical Conservation Status</h3>
      <p>Both Bornean and Sumatran orangutans are critically endangered due to deforestation for palm oil plantations. Without immediate action, these magnificent apes could disappear from the wild within our lifetime.</p>
    `
  },
  4: {
    title: "Spider Monkeys: Acrobats of the Amazon",
    date: "2025-11-01",
    image: "🐒",
    content: `
      <p>Spider monkeys are the trapeze artists of the primate world. With their incredibly long limbs and prehensile tails, they swing through the rainforest canopy with unmatched agility.</p>

      <h3>The Fifth Hand</h3>
      <p>A spider monkey's tail is so dexterous it's often called a fifth hand. The underside of the tail tip has a hairless pad with dermal ridges similar to fingerprints, providing excellent grip. They can hang by their tail alone while using all four limbs to gather food.</p>

      <h3>Social Dynamics</h3>
      <p>Spider monkeys live in fission-fusion societies, meaning the larger group splits into smaller subgroups that change in composition throughout the day. This flexible social structure helps them efficiently exploit food resources spread across large areas.</p>

      <h3>Diet and Seed Dispersal</h3>
      <p>These monkeys are crucial seed dispersers for rainforest trees. They primarily eat ripe fruits, swallowing seeds whole and depositing them far from the parent tree. Some rainforest trees depend almost entirely on spider monkeys for reproduction.</p>

      <h3>Threats</h3>
      <p>Spider monkeys are vulnerable to habitat fragmentation and hunting. They need large, continuous forest areas to survive. Protecting their habitat not only saves spider monkeys but also preserves entire ecosystems.</p>
    `
  }
}

export default function Post({ params }) {
  const post = posts[params.id]

  if (!post) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h1>Post not found</h1>
        <Link href="/">← Back to home</Link>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <header style={{
        background: 'rgba(255, 255, 255, 0.95)',
        padding: '2rem',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <Link href="/" style={{
            color: '#667eea',
            textDecoration: 'none',
            fontSize: '1.1rem',
            fontWeight: 'bold'
          }}>
            ← Back to Blog
          </Link>
        </div>
      </header>

      <main style={{
        maxWidth: '800px',
        margin: '0 auto',
        padding: '3rem 2rem'
      }}>
        <article style={{
          background: 'white',
          borderRadius: '12px',
          padding: '3rem',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontSize: '5rem', textAlign: 'center', marginBottom: '2rem' }}>
            {post.image}
          </div>

          <h1 style={{
            color: '#333',
            fontSize: '2.5rem',
            marginBottom: '1rem',
            textAlign: 'center'
          }}>
            {post.title}
          </h1>

          <p style={{
            color: '#666',
            textAlign: 'center',
            fontSize: '1rem',
            marginBottom: '2rem'
          }}>
            Published on {post.date}
          </p>

          <div
            style={{
              color: '#444',
              lineHeight: '1.8',
              fontSize: '1.1rem'
            }}
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>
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

export async function generateStaticParams() {
  return [
    { id: '1' },
    { id: '2' },
    { id: '3' },
    { id: '4' }
  ]
}
