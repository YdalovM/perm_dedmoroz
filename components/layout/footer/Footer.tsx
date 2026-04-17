import Link from 'next/link'
import { siteContent } from '@/content/site'

const { shortName, footerServices, navLinks, footer, contact, developerCredit } =
  siteContent

export default function Footer() {
  return (
    <footer className="footer-atmosphere text-[var(--dl-fg)] border-t border-[var(--dl-header-border)]">
      <div className="container">
        {/* Main Footer */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="font-serif text-2xl mb-4 text-[var(--dl-gold-bright)] dl-text-neon-gold-bright">{shortName}</h3>
            <p className="text-[var(--dl-fg-muted)] text-sm leading-relaxed mb-6">
              {footer.brandLead}
            </p>
            <div className="flex items-center gap-3 text-sm">
              <span className="w-2 h-2 rounded-full bg-green-400" />
              <span className="text-[var(--dl-fg)]/90">{footer.acceptingOrders}</span>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-medium uppercase tracking-wider mb-4 text-[var(--dl-fg-subtle)]">
              {footer.sectionServices}
            </h4>
            <ul className="space-y-3">
              {footerServices.map((service) => (
                <li key={service.label}>
                  {service.href ? (
                    <Link
                      href={service.href}
                      className="text-sm text-[var(--dl-fg-muted)] hover:text-[var(--dl-gold-bright)] transition-colors dl-hover-neon-gold"
                    >
                      {service.label}
                    </Link>
                  ) : (
                    <span className="text-sm text-[var(--dl-fg-muted)] cursor-default">
                      {service.label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-medium uppercase tracking-wider mb-4 text-[var(--dl-fg-subtle)]">
              {footer.sectionNav}
            </h4>
            <ul className="space-y-3">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[var(--dl-fg-muted)] hover:text-[var(--dl-gold-bright)] transition-colors dl-hover-neon-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-medium uppercase tracking-wider mb-4 text-[var(--dl-fg-subtle)]">
              {footer.sectionContacts}
            </h4>
            <div className="space-y-4">
              <a
                href={`tel:${contact.phoneTel}`}
                className="block text-lg font-medium text-[var(--dl-gold-bright)] transition-colors dl-text-neon-gold-bright dl-neon-to-fg"
              >
                {contact.phoneDisplay}
              </a>
              <a
                href={contact.vkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[var(--dl-fg-muted)] hover:text-[var(--dl-gold-bright)] transition-colors dl-hover-neon-gold"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.408 0 15.684 0zm3.692 17.123h-1.744c-.66 0-.862-.523-2.049-1.712-1.033-1.033-1.49-1.173-1.744-1.173-.356 0-.458.102-.458.593v1.561c0 .424-.135.678-1.253.678-1.846 0-3.896-1.118-5.335-3.202-2.17-3.014-2.763-5.284-2.763-5.75 0-.254.102-.492.593-.492h1.744c.44 0 .61.203.78.678.847 2.457 2.253 4.608 2.831 4.608.22 0 .322-.102.322-.66V8.318c-.068-1.185-.695-1.287-.695-1.71 0-.204.17-.407.44-.407h2.744c.373 0 .508.203.508.644v3.473c0 .373.17.508.271.508.22 0 .407-.135.814-.542 1.253-1.404 2.151-3.574 2.151-3.574.119-.254.322-.492.763-.492h1.744c.525 0 .644.27.525.644-.22 1.017-2.354 4.031-2.354 4.031-.186.305-.254.44 0 .78.186.254.796.779 1.203 1.253.763.847 1.35 1.557 1.506 2.048.17.492-.085.746-.576.746z"/>
                </svg>
                {contact.vkLabel}
              </a>
              <p className="text-sm text-[var(--dl-fg-subtle)]">
                {contact.city}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="py-6 border-t border-[var(--dl-border-soft)] flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-sm text-[var(--dl-fg-subtle)]">
            © {new Date().getFullYear()} {shortName}. Все права защищены.
          </p>
          <a
            href={developerCredit.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[var(--dl-fg-muted)] hover:text-[var(--dl-gold-bright)] transition-colors dl-hover-neon-gold"
          >
            {developerCredit.label}
          </a>
          <p className="text-sm text-[var(--dl-fg-subtle)] md:text-right">
            {footer.bottomRight}
          </p>
        </div>
      </div>
    </footer>
  )
}
