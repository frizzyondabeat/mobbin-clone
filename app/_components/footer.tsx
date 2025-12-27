import Image from 'next/image';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-[#0B0B0B] px-4 pt-20 pb-10 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-[320px]">
            <Link href="/" aria-label="Mobbin home" className="inline-flex">
              <Image
                src="/mobbin-logo-white.svg"
                alt="Mobbin"
                width={32}
                height={32}
                className="h-8 w-8"
              />
            </Link>
            <p className="mt-4 text-sm leading-5 font-semibold text-white/60">
              Design better digital experiences with Mobbin.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-16 gap-y-10 sm:grid-cols-2">
            <div>
              <p className="text-sm leading-5 font-semibold text-white">
                Explore
              </p>
              <ul className="mt-4 flex flex-col gap-3">
                <li>
                  <Link
                    href="/glossary"
                    className="text-sm leading-5 font-semibold text-white/60 hover:text-white"
                  >
                    Glossary
                  </Link>
                </li>
                <li>
                  <Link
                    href="/pricing"
                    className="text-sm leading-5 font-semibold text-white/60 hover:text-white"
                  >
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/changelog"
                    className="text-sm leading-5 font-semibold text-white/60 hover:text-white"
                  >
                    Changelog
                  </Link>
                </li>
                <li>
                  <Link
                    href="/blog"
                    className="text-sm leading-5 font-semibold text-white/60 hover:text-white"
                  >
                    Blog
                  </Link>
                </li>
                <li>
                  <Link
                    href="/colors"
                    className="text-sm leading-5 font-semibold text-white/60 hover:text-white"
                  >
                    Colors
                  </Link>
                </li>
                <li>
                  <Link
                    href="/competitor-research"
                    className="text-sm leading-5 font-semibold text-white/60 hover:text-white"
                  >
                    Competitor research
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-sm leading-5 font-semibold text-white">
                Contact
              </p>
              <ul className="mt-4 flex flex-col gap-3">
                <li>
                  <Link
                    href="/help"
                    className="text-sm leading-5 font-semibold text-white/60 hover:text-white"
                  >
                    Help center
                  </Link>
                </li>
                <li>
                  <Link
                    href="/careers"
                    className="text-sm leading-5 font-semibold text-white/60 hover:text-white"
                  >
                    Careers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/merch"
                    className="text-sm leading-5 font-semibold text-white/60 hover:text-white"
                  >
                    Merch
                  </Link>
                </li>
                <li>
                  <a
                    href="https://x.com/mobbin"
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm leading-5 font-semibold text-white/60 hover:text-white"
                  >
                    X (Twitter)
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/company/mobbin/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm leading-5 font-semibold text-white/60 hover:text-white"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-4 font-semibold text-white/45">
            © Mobbin 2018–2025. All rights reserved
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="text-xs leading-4 font-semibold text-white/45 hover:text-white"
            >
              Privacy policy
            </Link>
            <Link
              href="/terms"
              className="text-xs leading-4 font-semibold text-white/45 hover:text-white"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
