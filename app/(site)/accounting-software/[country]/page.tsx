import { notFound } from "next/navigation"
import { meta } from "@/lib/meta"
import { COUNTRIES, PRICING, usd } from "@/lib/content"
import { JsonLd, faqLd } from "@/lib/seo"
import { PageHero, FaqSection, CtaBand } from "@/components/Sections"

type Props = { params: Promise<{ country: string }> }
export const dynamicParams = false
export const generateStaticParams = () => COUNTRIES.map((c) => ({ country: c.slug }))

export async function generateMetadata({ params }: Props) {
  const { country } = await params
  const c = COUNTRIES.find((x) => x.slug === country)
  if (!c) return {}
  return meta(`Accounting Software in ${c.name} | OneAccounts`, `Cloud accounting and ERP for businesses in ${c.short}: books in ${c.currency}, inventory, budgets and payroll. From ${usd(PRICING.service)} per user a month.`, `/accounting-software/${c.slug}`)
}

export default async function Page({ params }: Props) {
  const { country } = await params
  const c = COUNTRIES.find((x) => x.slug === country)
  if (!c) notFound()
  const faq = [
    { q: `Can I keep my books in ${c.currency}?`, a: `Yes. A company registered for ${c.short} starts with the ${c.cn} as its base currency. Choose it carefully: it is locked after your first transaction.` },
    { q: "How much does it cost?", a: `Service and Trading is ${usd(PRICING.service)} per user per month. NGO and Construction is ${usd(PRICING.ngo)}. Add-ons are extra.` },
    { q: "Can I also deal in other foreign currencies?", a: "Not yet. Multi-currency transactions are currently available only to companies with books in Pakistani rupees." },
    { q: "Does it file tax returns or connect to a government e-invoicing system?", a: "No. You can set up your own tax codes with the Tax management add-on, but OneAccounts does not file returns or connect to e-invoicing portals. Check your legal requirements with your tax advisor." },
    { q: "How do I pay?", a: "By bank transfer. Message us on WhatsApp first for international transfer details." },
  ]
  return (
    <>
      <JsonLd data={faqLd(faq)} />
      <PageHero eyebrow="Cloud ERP" crumbs={[["Home", "/"], [c.name]]} title={`Accounting software for businesses in ${c.short}`}
        sub={`Full double-entry books in ${c.currency}, on ${c.zone} time, with a fiscal year that starts in ${c.year} by default. Stock, budgets and payroll when you need them. 10-day free trial.`} />
      <FaqSection items={faq} title={`OneAccounts in ${c.short}`} sub="What you get, and what you do not." />
      <CtaBand />
    </>
  )
}
