import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-4 pb-3 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl justify-center">
        <nav className="flex h-[60px] w-full max-w-[584px] items-center gap-6 rounded-full bg-[#EDEDED]/70 px-6 py-2 backdrop-blur-md">
          <Link href="/" aria-label="Mobbin home" className="shrink-0">
            <Image
              src="/mobbin-logo-with-text.svg"
              alt="Mobbin"
              width={117}
              height={18}
              priority
            />
          </Link>

          <div className="flex flex-1 items-center justify-end gap-6">
            <Link
              href="/pricing"
              className="text-foreground text-base leading-6 font-semibold tracking-[0.009em]"
            >
              Pricing
            </Link>
            <Link
              href="/login"
              className="text-foreground text-base leading-6 font-semibold tracking-[0.009em]"
            >
              Log in
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
