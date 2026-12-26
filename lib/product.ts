import { SITE, PRICING, PRICING_PUBLIC } from "@/lib/content"

// Which product a guide is selling, with its price and next step. Used by the guide page boxes.
export type Product = { href: string; label: string; name: string; text: string; price: string; unit: string; property: boolean; cta: string; ctaHref: string; note: string }

const rs = (n: number) => "Rs " + n.toLocaleString("en-PK")
const trial = { property: false, cta: "Start free trial", ctaHref: `${SITE.app}/login`, note: "10 days free. No credit card." }
const price = (amount: string, unit: string) => PRICING_PUBLIC ? { price: amount, unit } : { price: "", unit: "" }

export function productFor(category: string | null, title = ""): Product {
  const c = (category || "").toLowerCase()
  const erp = { ...trial, ...price("From " + rs(PRICING.service), "per user, per month"), href: "/solutions/accounting-software-pakistan", label: "ERP accounting software in Pakistan", name: "OneAccounts ERP", text: "Cloud accounting and ERP in rupees, with withholding tax, payroll and inventory." }
  // A broad ERP guide, or one tagged with several sectors, leads to the ERP page rather than one sector.
  if (/\berp\b.*pakistan/i.test(title) || c.includes(",")) return erp
  if (c.includes("propert") || c.includes("rent")) return { ...price(rs(PRICING.property), "per month"), property: true, cta: "Request a demo", ctaHref: SITE.propertyDemo, note: "Demo on WhatsApp. We help you set up your first building.", href: "/property-management", label: "Property management software", name: "OneAccounts Property Management", text: "Buildings, tenants, leases, rent and owner statements, posted into real double-entry accounts." }
  if (c.includes("ngo") || c.includes("budget") || c.includes("donor")) return { ...trial, ...price(rs(PRICING.ngo), "per user, per month"), href: "/solutions/ngo-accounting-software", label: "NGO accounting software", name: "OneAccounts for NGOs", text: "Projects, donor budgets and a budget check on every bill before it posts." }
  if (c.includes("trading")) return { ...trial, ...price(rs(PRICING.service), "per user, per month"), href: "/solutions/trading-business-software", label: "Trading ERP software", name: "OneAccounts for trading", text: "Accounting plus stock: a stock check on every sale, average costing, cash sales, returns and a product ledger." }
  if (c.includes("inventory") || c.includes("stock")) return { ...trial, ...price(rs(PRICING.service), "per user, per month"), href: "/solutions/inventory-management-software", label: "Inventory management software", name: "OneAccounts inventory", text: "Stock check on every sale and average costing, connected to your accounts." }
  if (c.includes("construction")) return { ...trial, ...price(rs(PRICING.ngo), "per user, per month"), href: "/solutions/construction-accounting-software", label: "Construction accounting software", name: "OneAccounts for construction", text: "Site budgets, bill validation and investor profit share." }
  return erp
}
