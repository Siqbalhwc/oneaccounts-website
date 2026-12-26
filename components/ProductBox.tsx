import Link from "next/link"
import type { Product } from "@/lib/product"

// The product, its price and the next step, shown inside every guide.
export default function ProductBox({ p, slim = false }: { p: Product; slim?: boolean }) {
  return (
    <aside className={slim ? "pbox slim" : "pbox"} aria-label={p.name}>
      <div>
        <b className="pbox-name">{p.name}</b>
        {!slim && <p>{p.text}</p>}
        <p className="pbox-more"><Link href={p.href}>{p.label}: features and details</Link></p>
      </div>
      <div className="pbox-buy">
        {p.price && <div className="pbox-price"><b>{p.price}</b> <span>{p.unit}</span></div>}
        <a className="btn-primary" href={p.ctaHref} target="_blank" rel="noopener">{p.cta}</a>
        {!slim && <small>{p.note}</small>}
      </div>
    </aside>
  )
}
