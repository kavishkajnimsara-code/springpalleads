const SHOP_LINKS = [
  {
    label: "Spring Mattress",
    href: "https://springpal.lk/product/spring-mattress/",
  },
  {
    label: "Pillow Top Spring Mattress",
    href: "https://springpal.lk/product/pillow-top-spring-mattress/",
  },
  {
    label: "Luxury Divan Bed",
    href: "https://springpal.lk/product/luxury-divan-bed/",
  },
  {
    label: "Waterproof Mattress Protector",
    href: "https://springpal.lk/?post_type=product&p=3861",
  },
  {
    label: "Gel Pillow Buy One Get One Free (2 Pillows)",
    href: "https://springpal.lk/product/gell-pillow/",
  },
] as const;

const SUPPORT_LINKS = [
  { label: "Contact", href: "https://springpal.lk/contact/" },
  { label: "Financing", href: "https://springpal.lk/financing/" },
] as const;

const COMPANY_LINKS = [
  { label: "About Us", href: "https://springpal.lk/about-us/" },
] as const;

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "https://springpal.lk/privacy-policy-2/" },
  {
    label: "Terms and Conditions",
    href: "https://springpal.lk/terms-and-conditions/",
  },
  {
    label: "Refund and Returns Policy",
    href: "https://springpal.lk/?page_id=18",
  },
] as const;

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200/80 bg-white text-slate-600">
      <div className="mx-auto max-w-6xl px-5 pt-10 pb-8 sm:px-6 lg:px-8">
        {/* Top 4-Column Section */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Do You Need Help ? */}
          <div className="lg:border-r lg:border-slate-200/80 lg:pr-8">
            <h2 className="text-sm font-bold text-slate-900">
              Do You Need Help ?
            </h2>

            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              246 A Nawala Rd, Sri Jayawardenepura Kotte
            </p>

            <div className="mt-4 space-y-1 text-xs font-bold text-slate-800">
              <p>
                <a
                  href="mailto:info@springpal.lk"
                  className="transition-colors hover:text-brand"
                >
                  info@springpal.lk
                </a>
              </p>
              <p>
                <a
                  href="tel:0777193933"
                  className="transition-colors hover:text-brand"
                >
                  077 719 3933
                </a>
              </p>
            </div>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href="https://www.facebook.com/SpringPalSL/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Spring Pal on Facebook"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3b5998] text-white transition-opacity hover:opacity-90"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-current"
                  aria-hidden="true"
                >
                  <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V21h3.3z" />
                </svg>
              </a>

              <a
                href="https://www.instagram.com/springpal_lk"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Spring Pal on Instagram"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#262626] text-white transition-opacity hover:opacity-90"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-current"
                  aria-hidden="true"
                >
                  <path d="M12 7.2A4.8 4.8 0 1 0 16.8 12 4.81 4.81 0 0 0 12 7.2zm0 7.9A3.1 3.1 0 1 1 15.1 12 3.1 3.1 0 0 1 12 15.1zm6.1-8.1a1.12 1.12 0 1 1-1.12-1.12A1.12 1.12 0 0 1 18.1 7zM21.3 8.1a5.54 5.54 0 0 0-1.51-3.92A5.54 5.54 0 0 0 15.87 2.7c-1.54-.09-6.2-.09-7.74 0A5.54 5.54 0 0 0 4.21 4.18 5.54 5.54 0 0 0 2.7 8.1c-.09 1.54-.09 6.2 0 7.74a5.54 5.54 0 0 0 1.51 3.92 5.54 5.54 0 0 0 3.92 1.51c1.54.09 6.2.09 7.74 0a5.54 5.54 0 0 0 3.92-1.51 5.54 5.54 0 0 0 1.51-3.92c.09-1.54.09-6.2 0-7.74zm-2 9.42a3.14 3.14 0 0 1-1.77 1.77c-1.22.49-4.13.37-5.53.37s-4.31.11-5.53-.37a3.14 3.14 0 0 1-1.77-1.77c-.49-1.22-.37-4.13-.37-5.53s-.11-4.31.37-5.53a3.14 3.14 0 0 1 1.77-1.77c1.22-.49 4.13-.37 5.53-.37s4.31-.11 5.53.37a3.14 3.14 0 0 1 1.77 1.77c.49 1.22.37 4.13.37 5.53s.12 4.31-.37 5.53z" />
                </svg>
              </a>

              <a
                href="https://www.youtube.com/channel/UCGwLPOQkLlrkpZEYAgG3QcQ"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Spring Pal on YouTube"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#cc181e] text-white transition-opacity hover:opacity-90"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-current"
                  aria-hidden="true"
                >
                  <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9A28.4 28.4 0 0 0 2 12a28.4 28.4 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28.4 28.4 0 0 0 22 12a28.4 28.4 0 0 0-.4-4.8zM10 15.1V8.9l5.2 3.1-5.2 3.1z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Shop */}
          <div className="lg:pl-2">
            <h2 className="text-sm font-bold text-slate-900">Shop</h2>
            <ul className="mt-4 space-y-2.5 text-xs">
              {SHOP_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="leading-relaxed text-slate-500 transition-colors hover:text-brand"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Support */}
          <div>
            <h2 className="text-sm font-bold text-slate-900">Support</h2>
            <ul className="mt-4 space-y-2.5 text-xs">
              {SUPPORT_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-500 transition-colors hover:text-brand"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Our Company */}
          <div>
            <h2 className="text-sm font-bold text-slate-900">Our Company</h2>
            <ul className="mt-4 space-y-2.5 text-xs">
              {COMPANY_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-500 transition-colors hover:text-brand"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-200/80 pt-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://springpal.lk/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Spring Pal Official Website"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/spring-pal-logo.png"
                alt="Spring Pal"
                width={90}
                height={40}
                className="h-8 w-auto object-contain"
              />
            </a>
            <p className="text-xs text-slate-600">
              Copyright 2023 © Spring Pal. All right reserved.
            </p>
          </div>

          <nav
            aria-label="Legal links"
            className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-slate-700"
          >
            {LEGAL_LINKS.map((item, idx) => (
              <span key={item.href} className="inline-flex items-center gap-3">
                {idx > 0 && (
                  <span className="text-slate-300" aria-hidden="true">
                    |
                  </span>
                )}
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-brand"
                >
                  {item.label}
                </a>
              </span>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
