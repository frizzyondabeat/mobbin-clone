import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

type MarqueeItem = {
  name: string;
  src: string;
};

const topRowItems: ReadonlyArray<MarqueeItem> = [
  { name: 'Pinterest', src: '/assets/never-run-out/logo-pinterest.png' },
  { name: 'Coinbase', src: '/assets/never-run-out/logo-coinbase.png' },
  { name: 'Wise', src: '/assets/never-run-out/logo-wise.png' },
  { name: 'Headspace', src: '/assets/never-run-out/logo-headspace.png' },
  { name: 'Airbnb', src: '/assets/never-run-out/logo-airbnb.png' },
  { name: 'Uber', src: '/assets/never-run-out/logo-uber.png' },
  { name: 'Nike', src: '/assets/never-run-out/logo-nike.png' },
];

const middleRowItems: ReadonlyArray<MarqueeItem> = [
  { name: 'Shopify', src: '/assets/never-run-out/logo-shopify.png' },
  { name: 'Loom', src: '/assets/never-run-out/logo-loom.png' },
  { name: 'Creme', src: '/assets/never-run-out/logo-creme.png' },
  { name: 'Mailchimp', src: '/assets/never-run-out/logo-mailchimp.png' },
  { name: 'Twitch', src: '/assets/never-run-out/logo-twitch.png' },
  { name: 'ChatGPT', src: '/assets/never-run-out/logo-chatgpt.png' },
];

const bottomRowItems: ReadonlyArray<MarqueeItem> = [
  { name: 'Dropbox', src: '/assets/never-run-out/logo-dropbox.png' },
  { name: 'Spotify', src: '/assets/never-run-out/logo-spotify.png' },
  { name: 'Apple TV', src: '/assets/never-run-out/logo-apple-tv.png' },
  { name: 'Shop', src: '/assets/never-run-out/logo-shop.png' },
  { name: 'Cosmos', src: '/assets/never-run-out/logo-cosmos.png' },
  { name: 'Retro', src: '/assets/never-run-out/logo-retro.png' },
  { name: 'Notion', src: '/assets/never-run-out/logo-notion.png' },
];

const marqueeAnimations = {
  leftSlow:
    'animate-[marquee-left_60s_linear_infinite] motion-reduce:animate-none',
  leftFast:
    'animate-[marquee-left_52s_linear_infinite] motion-reduce:animate-none',
  right:
    'animate-[marquee-right_56s_linear_infinite] motion-reduce:animate-none',
} as const;

const MarqueeRow = ({
  items,
  animation,
}: {
  items: ReadonlyArray<MarqueeItem>;
  animation: keyof typeof marqueeAnimations;
}) => {
  return (
    <div className="relative w-full overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[rgba(64,64,64,0.04)] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[rgba(64,64,64,0.04)] to-transparent" />

      <div
        className={[
          'flex h-16 w-max items-center gap-10 pr-10 will-change-transform',
          marqueeAnimations[animation],
        ].join(' ')}
      >
        {[...items, ...items].map((item, index) => {
          const isDuplicate = index >= items.length;
          return (
            <div
              key={`${item.name}-${index}`}
              className="flex shrink-0 items-center gap-4"
              aria-hidden={isDuplicate}
            >
              <div className="relative h-16 w-16 overflow-hidden rounded-[16px]">
                <Image
                  src={item.src}
                  alt={isDuplicate ? '' : item.name}
                  fill
                  className="object-cover"
                  sizes="64px"
                />
                <div className="pointer-events-none absolute inset-0 rounded-[16px] shadow-[inset_0px_0px_0px_0.5px_rgba(0,0,0,0.1)]" />
              </div>
              <p className="text-foreground text-[32px] leading-9 font-semibold">
                {item.name}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const NeverRunOutSection = () => {
  return (
    <section className='py-[120px]'>
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto flex max-w-[680px] flex-col items-center text-center">
            <h2 className="text-foreground text-[44px] leading-[46px] font-semibold tracking-[-0.44px] sm:text-[56px] sm:leading-[56px] sm:tracking-[-0.56px]">
              Never run out of inspiration again.
            </h2>

            <p className="mt-4 text-base leading-6 font-semibold tracking-[0.144px] text-[#707070] sm:text-lg sm:leading-7 sm:tracking-[0.09px]">
              Use Mobbin for free as long as you like or get full access with
              any of our paid plans.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
              <Button
                className="h-11 rounded-full bg-[#141414] px-4 text-white hover:bg-[#141414]/90"
                asChild
              >
                <Link href="/signup">Join for free</Link>
              </Button>

              <Button
                variant="outline"
                className="h-11 rounded-full border-[rgba(64,64,64,0.16)] bg-transparent px-4 text-[#141414] hover:bg-transparent"
                asChild
              >
                <Link href="/pricing" className="flex items-center gap-2">
                  <span>See our plans</span>
                  <span className="rounded-full bg-[rgba(64,64,64,0.08)] p-1">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-20 flex flex-col gap-6 pt-0">
        <MarqueeRow items={topRowItems} animation="leftSlow" />
        <MarqueeRow items={middleRowItems} animation="right" />
        <MarqueeRow items={bottomRowItems} animation="leftFast" />
      </div>
    </section>
  );
};

export default NeverRunOutSection;
