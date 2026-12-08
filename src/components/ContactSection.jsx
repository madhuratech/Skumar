import { useEffect, useState } from 'react';
import { catalogProducts } from '../data/productsCatalog';

const COMPANY_DETAILS = [
  { icon: 'person', label: 'MANAGING DIRECTOR', value: 'Velusamy Sivakumar' },
  {
    icon: 'location_on',
    label: 'ADDRESS',
    value: '14a, Raju Naidu, II nd Street, Ganapathy\nCoimbatore – 641006, Tamil Nadu, India',
  },
  { icon: 'call', label: 'PHONE', value: '+91 80478 35389', href: 'tel:+918047835389' },
  { icon: 'mail', label: 'EMAIL', value: 'skumarmedical@gmail.com', href: 'mailto:skumarmedical@gmail.com' },
  { icon: 'description', label: 'GST NUMBER', value: '33ATJPS4743E1ZM' },
  { icon: 'public', label: 'IMPORT EXPORT CODE', value: '3201013366' },
];

export default function ContactSection({ preselectedProduct = '' }) {
  const [form, setForm] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    product: preselectedProduct,
    requirement: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedProduct) {
      setForm((prev) => ({ ...prev, product: preselectedProduct }));
    }
  }, [preselectedProduct]);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (error) setError('');
  };

  const buildMessageText = () => {
    return [
      'New Product Enquiry — S-Kumar Medical',
      `Name: ${form.name}`,
      form.company ? `Company / Hospital: ${form.company}` : null,
      `Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : null,
      form.product ? `Product of Interest: ${form.product}` : null,
      form.requirement ? `Requirement: ${form.requirement}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      setError('Please enter your Name and Phone Number so our team can reach you.');
      return;
    }
    setSubmitted(true);
  };

  const whatsappUrl = `https://wa.me/918047835389?text=${encodeURIComponent(
    submitted ? buildMessageText() : 'Hello S-Kumar Medical, I would like to enquire about your medical gas products.'
  )}`;
  const mailtoUrl = `mailto:skumarmedical@gmail.com?subject=${encodeURIComponent(
    `Enquiry: ${form.product || 'Medical Gas Equipment'} — ${form.name || 'Website'}`
  )}&body=${encodeURIComponent(buildMessageText())}`;

  return (
    <section id="contact" className="bg-pure-white py-16 lg:py-20 border-t border-light-outline">
      <div className="max-w-6xl mx-auto px-5 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 flex flex-col gap-3">
          <span className="font-label text-label-sm text-primary-40 uppercase tracking-[0.2em]">
            CONTACT US
          </span>
          <h2
            className="font-headline text-headline-lg-mobile lg:text-headline-lg text-text-dark"
            data-design-text-token="headline-lg"
          >
            Let&apos;s build something together
          </h2>
          <p className="font-body text-body-md text-text-grey">
            Have a project requirement or a product question? Reach out and our expert team will respond within one
            business day.
          </p>
        </div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Company Details & Quick Call / WhatsApp */}
          <div className="lg:col-span-5 flex flex-col gap-6 pt-2">
            <div className="flex flex-col gap-5">
              {COMPANY_DETAILS.map((item) => (
                <div key={item.label} className="flex items-start gap-3.5">
                  <span
                    className="material-symbols-outlined text-[20px] text-primary-blue shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-label text-[11px] font-bold text-text-grey uppercase tracking-wider">
                      {item.label}
                    </span>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="font-body text-body-md text-text-dark hover:text-primary-blue transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="font-body text-body-md text-text-dark whitespace-pre-line">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <a
                href="tel:+918047835389"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded border border-light-outline bg-pure-white text-text-dark font-label text-label-sm uppercase tracking-wider hover:border-primary-blue hover:text-primary-blue transition-colors"
              >
                <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                  call
                </span>
                <span>Call Now</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded border border-light-outline bg-pure-white text-text-dark font-label text-label-sm uppercase tracking-wider hover:border-primary-blue hover:text-primary-blue transition-colors"
              >
                <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                  chat
                </span>
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right: Dynamic Enquiry Form */}
          <div className="lg:col-span-7 bg-light-background border border-light-outline rounded-lg p-6 sm:p-8">
            <div className="mb-6">
              <h3 className="font-title text-title-lg text-text-dark">Send an Enquiry</h3>
              <p className="font-body text-body-sm text-text-grey mt-0.5">We respond within 1 business day</p>
            </div>

            {submitted ? (
              <div className="bg-pure-white border border-primary-blue/30 rounded-md p-6 flex flex-col gap-4">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary-blue text-[26px]" aria-hidden="true">
                    check_circle
                  </span>
                  <div>
                    <h4 className="font-title text-title-md text-dark-navy">Enquiry Ready to Send</h4>
                    <p className="font-body text-body-md text-text-grey mt-1">
                      Thank you, <span className="font-bold text-text-dark">{form.name}</span>. Your enquiry details have
                      been prepared. Send it directly via WhatsApp or Email for immediate response:
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-primary-blue text-pure-white font-label text-label-md hover:bg-primary-40 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      chat
                    </span>
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-dark-navy text-pure-white font-label text-label-md hover:bg-primary-30 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      mail
                    </span>
                    <span>Send via Email</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', company: '', phone: '', email: '', product: '', requirement: '' });
                    }}
                    className="px-4 py-2.5 rounded border border-light-outline bg-pure-white font-label text-label-md text-text-dark hover:bg-light-background"
                  >
                    New Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
                {error && (
                  <div className="px-4 py-3 rounded bg-red-50 border border-red-200 font-body text-body-sm text-red-700">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-name"
                      className="font-label text-[11px] font-bold text-text-dark uppercase tracking-wider"
                    >
                      Your Name <span className="text-primary-blue">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange('name')}
                      placeholder="Full Name"
                      className="w-full rounded border border-light-outline bg-pure-white px-3.5 py-2.5 font-body text-body-md text-text-dark focus:border-primary-blue focus:outline-none focus:ring-1 focus:ring-primary-blue"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-company"
                      className="font-label text-[11px] font-bold text-text-dark uppercase tracking-wider"
                    >
                      Company / Hospital
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={form.company}
                      onChange={handleChange('company')}
                      placeholder="Organisation Name"
                      className="w-full rounded border border-light-outline bg-pure-white px-3.5 py-2.5 font-body text-body-md text-text-dark focus:border-primary-blue focus:outline-none focus:ring-1 focus:ring-primary-blue"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-phone"
                      className="font-label text-[11px] font-bold text-text-dark uppercase tracking-wider"
                    >
                      Phone Number <span className="text-primary-blue">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={handleChange('phone')}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full rounded border border-light-outline bg-pure-white px-3.5 py-2.5 font-body text-body-md text-text-dark focus:border-primary-blue focus:outline-none focus:ring-1 focus:ring-primary-blue"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-email"
                      className="font-label text-[11px] font-bold text-text-dark uppercase tracking-wider"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={handleChange('email')}
                      placeholder="email@example.com"
                      className="w-full rounded border border-light-outline bg-pure-white px-3.5 py-2.5 font-body text-body-md text-text-dark focus:border-primary-blue focus:outline-none focus:ring-1 focus:ring-primary-blue"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-product"
                    className="font-label text-[11px] font-bold text-text-dark uppercase tracking-wider"
                  >
                    Product of Interest
                  </label>
                  <select
                    id="contact-product"
                    value={form.product}
                    onChange={handleChange('product')}
                    className="w-full rounded border border-light-outline bg-pure-white px-3.5 py-2.5 font-body text-body-md text-text-dark focus:border-primary-blue focus:outline-none focus:ring-1 focus:ring-primary-blue"
                  >
                    <option value="">— Select a Product —</option>
                    {catalogProducts.map((p) => (
                      <option key={p.slug} value={p.name}>
                        {p.name} ({p.categoryName})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-requirement"
                    className="font-label text-[11px] font-bold text-text-dark uppercase tracking-wider"
                  >
                    Your Requirement
                  </label>
                  <textarea
                    id="contact-requirement"
                    rows={4}
                    value={form.requirement}
                    onChange={handleChange('requirement')}
                    placeholder="Describe your requirement, quantity needed, project location, etc."
                    className="w-full rounded border border-light-outline bg-pure-white px-3.5 py-2.5 font-body text-body-md text-text-dark focus:border-primary-blue focus:outline-none focus:ring-1 focus:ring-primary-blue"
                  />
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded bg-text-dark text-pure-white font-label text-label-sm uppercase tracking-wider hover:bg-dark-navy transition-colors"
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      send
                    </span>
                    <span>Send Enquiry</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
