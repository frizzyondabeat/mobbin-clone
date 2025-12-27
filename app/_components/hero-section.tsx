import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const dropboxLogo = '/dropbox-logo.svg';

const HeroSection = () => {
  return (
    <section className="px-4 pt-24 pb-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center">
        <div className="relative mb-8 size-22">
          <div className="bg-muted/40 absolute top-0 left-1/2 size-14 -translate-x-1/2 -translate-y-4 rounded-2xl border shadow-sm" />
          <div className="bg-muted/60 absolute top-0 left-1/2 size-18 -translate-x-1/2 -translate-y-2 rounded-3xl border shadow-sm" />
          <div className="bg-background absolute inset-0 overflow-hidden rounded-[22px] shadow-sm">
            <Image
              src={dropboxLogo}
              alt="Dropbox"
              width={88}
              height={88}
              className="h-full w-full object-contain"
              priority
            />
          </div>
        </div>

        <h1 className="max-w-3xl text-center text-4xl leading-tight font-semibold tracking-tight sm:text-5xl lg:text-6xl">
          Discover real-world design inspiration.
        </h1>

        <p className="text-muted-foreground mt-4 max-w-xl text-center text-base sm:text-lg">
          Featuring over 1,000 iOS &amp; Web apps, and 200 sites — New content
          weekly.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
          <Button className="h-11 rounded-full px-6" asChild>
            <Link href="/browse">Browse</Link>
          </Button>
          <Button variant="outline" className="h-11 rounded-full px-6" asChild>
            <Link href="/signup">Get Mobbin</Link>
          </Button>
        </div>

        <div className="mt-14 flex flex-col items-center gap-6">
          <p className="text-muted-foreground text-sm">
            Trusted by design teams at
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-9 gap-y-5">
            <Image src="/meta.svg" alt="Meta" width={96} height={24} />
            <Image
              src="/pinterest.svg"
              alt="Pinterest"
              width={96}
              height={24}
            />
            <Image src="/uber.svg" alt="Uber" width={80} height={20} />
            <Image src="/airbnb-logo.svg" alt="Airbnb" width={96} height={24} />
            <Image
              src="/headspace.svg"
              alt="Headspace"
              width={96}
              height={24}
            />
            <Image src="/revolut.svg" alt="Revolut" width={96} height={24} />
            <Image src="/metalab.svg" alt="MetaLab" width={96} height={24} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
