// Where a guide sends the reader next: the matching product page, plus other guides.
import Link from "next/link"
import { getPosts } from "@/lib/posts"
import { PostCards } from "@/components/LatestPosts"
import { productFor } from "@/lib/product"

export default async function RelatedGuides({ current }: { current: { slug: string; category: string | null; title: string } }) {
  const all = (await getPosts()).filter((p) => p.slug !== current.slug)
  const sameTopic = all.filter((p) => p.category && p.category === current.category)
  const others = all.filter((p) => !sameTopic.includes(p))
  const picks = [...sameTopic, ...others].slice(0, 3)
  const prod = productFor(current.category, current.title)
  return (
    <section className="guides" aria-label="Related reading"><div className="wrap">
      <div className="ind-head"><h2>Keep reading</h2><p>Related pages from OneAccounts.</p></div>
      <p style={{ margin: "0 0 26px", fontSize: 16, lineHeight: 1.6 }}>
        See how it works in the product: <Link href={prod.href} style={{ color: "var(--navy)", fontWeight: 600, textDecoration: "underline" }}>{prod.label}</Link>. {prod.text}
      </p>
      {picks.length > 0 && <PostCards posts={picks} />}
    </div></section>
  )
}
