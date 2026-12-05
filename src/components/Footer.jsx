import { footerProductLinks, footerQuickLinks } from '../data/medcoreData';
import SkumarLogo from './SkumarLogo';

export default function Footer({ onNavigate }) {
  return (
    <footer className="bg-footer-navy text-pure-white border-t border-primary-30">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand & Summary */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <a
              href="#home"
              onClick={(e) => onNavigate && onNavigate('#home', e)}
              className="inline-block w-fit rounded"
            >
              <SkumarLogo variant="footer" />
            </a>
            <p className="font-body text-body-md text-primary-90 max-w-xs" data-design-text-token="body-md">
              S-Kumar Engineering Works — Quality Since 1988. ISO 13485 &amp; ISO 9001 certified manufacturer of medical
              gas pipeline systems and clinical equipment.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="/docs/SKumar-PDFCatalog.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 rounded border border-primary-30 text-pure-white font-label text-label-sm hover:bg-primary-30 transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  picture_as_pdf
                </span>
                <span>Full Product Catalog</span>
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="font-title text-title-md text-pure-white" data-design-text-token="title-md">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2">
              {footerQuickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => onNavigate && onNavigate(link.href, e)}
                    className="font-body text-body-md text-primary-90 hover:text-pure-white transition-colors duration-state-change"
                    data-design-text-token="body-md"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products & Solutions */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="font-title text-title-md text-pure-white" data-design-text-token="title-md">
              Product Categories
            </h3>
            <ul className="flex flex-col gap-2">
              {footerProductLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => onNavigate && onNavigate(link.href, e)}
                    className="font-body text-body-md text-primary-90 hover:text-pure-white transition-colors duration-state-change"
                    data-design-text-token="body-md"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="font-title text-title-md text-pure-white" data-design-text-token="title-md">
              S-Kumar Engineering Works
            </h3>
            <div className="flex flex-col gap-2 font-body text-body-md text-primary-90">
              <p data-design-text-token="body-md">
                No: 14, Raju Naidu 2nd Street, Behind Lotus Hyundai Showroom,
                <br />
                Ganapathy, Coimbatore - 641 006, Tamil Nadu, India
              </p>
              <p className="tabular-nums" data-design-text-token="body-md">
                +91 98944 30303 / +91 422 233 0358
              </p>
              <p data-design-text-token="body-md">skumarengg@yahoo.com | www.skumarmedical.com</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-primary-30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-body-md text-primary-90" data-design-text-token="body-md">
            © 2026 S-Kumar Engineering Works (S-Kumar Medical). All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#contact"
              className="font-body text-body-md text-primary-90 hover:text-pure-white transition-colors duration-state-change"
              data-design-text-token="body-md"
            >
              Privacy Policy
            </a>
            <a
              href="#contact"
              className="font-body text-body-md text-primary-90 hover:text-pure-white transition-colors duration-state-change"
              data-design-text-token="body-md"
            >
              ISO Compliance
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
