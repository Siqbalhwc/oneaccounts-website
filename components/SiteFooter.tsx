import Image from "next/image"
import Link from "next/link"
import logo from "@/assets/logo.png"
import { SITE } from "@/lib/content"
import { IcPlay, IcMail, IcPhone, IcLinkedin, IcInstagram, IcFacebook } from "@/components/icons"

export default function SiteFooter() {
  return (
    <footer>
      <div className="foot-main"><div className="wrap"><div className="foot-grid">
        <div>
          <div className="foot-brand"><Image src={logo} alt="OneAccounts logo" width={34} height={34} /><div><div className="name">OneAccounts</div><div className="by">by Siqbal</div></div></div>
          <p className="foot-desc">Cloud ERP for growing businesses and NGOs. Accounting, inventory, and payroll that stay clear, current, and calm. Plus property management for landlords and building managers.</p>
          <div className="foot-social" aria-label="OneAccounts on social media">
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer me" aria-label="OneAccounts on LinkedIn"><IcLinkedin /></a>
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer me" aria-label="OneAccounts on Instagram"><IcInstagram /></a>
            <a href={SITE.facebook} target="_blank" rel="noopener noreferrer me" aria-label="OneAccounts on Facebook"><IcFacebook /></a>
            <a href={SITE.youtube} target="_blank" rel="noopener noreferrer me" aria-label="OneAccounts on YouTube"><IcPlay /></a>
          </div>
        </div>
        <div className="foot-col">
          <div className="foot-col-title">Products</div>
          <Link href="/oneaccounts">OneAccounts ERP</Link>
          <Link href="/solutions/accounting-software-pakistan">ERP accounting software in Pakistan</Link>
          <Link href="/property-management">Property Management</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/accounting-software/uae">UAE</Link>
          <Link href="/accounting-software/saudi-arabia">Saudi Arabia</Link>
          <Link href="/accounting-software/bangladesh">Bangladesh</Link>
          <Link href="/blog">Guides</Link>
          <a href={`${SITE.app}/login`} target="_blank" rel="noopener">ERP login</a>
          <a href={SITE.propertiesLogin} target="_blank" rel="noopener">Property login</a>
        </div>
        <div className="foot-col">
          <div className="foot-col-title">Industries</div>
          <Link href="/solutions/trading-business-software">Trading ERP</Link>
          <Link href="/solutions/ngo-accounting-software">NGOs</Link>
          <Link href="/solutions/service-business-accounting">Service Organisations</Link>
          <Link href="/solutions/construction-accounting-software">Construction</Link>
          <Link href="/solutions/inventory-management-software">Inventory</Link>
        </div>
        <div className="foot-col" id="contact">
          <div className="foot-col-title">Get in Touch</div>
          <a href={SITE.youtube} target="_blank" rel="noopener"><IcPlay />Watch Demo</a>
          <a href={`mailto:${SITE.email}`}><IcMail />{SITE.email}</a>
          <a href={SITE.whatsapp} target="_blank" rel="noopener"><IcPhone />{SITE.whatsappDisplay}</a>
          <Link href="/contact">Contact form</Link>
          <address className="frow" style={{ fontStyle: "normal", display: "block", lineHeight: 1.5 }}>{SITE.street},<br />{SITE.city}, {SITE.country}</address>
        </div>
      </div></div></div>
      <div className="foot-bottom-bar">
        <span className="signature-inline">Simple by Design. Professional by Nature.</span><span className="fb-dot">&middot;</span>
        <span className="foot-bottom">&copy; 2026 OneAccounts by Siqbal. All rights reserved.</span><span className="fb-dot">&middot;</span>
        <span className="foot-bottom"><Link href="/about">About</Link> &nbsp;&middot;&nbsp; <Link href="/privacy">Privacy</Link> &nbsp;&middot;&nbsp; <Link href="/terms">Terms</Link></span>
      </div>
    </footer>
  )
}
