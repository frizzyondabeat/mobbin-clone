import Image from 'next/image';
import React from 'react';

const logos = [
  {
    name: 'ChatGPT',
    src: '/chatgpt-logo.svg',
    top: '-3.34%',
    left: '53.01%',
  },
  {
    name: 'Headspace',
    src: '/headspace.svg',
    top: '8.2%',
    left: '90.14%',
  },
  {
    name: 'Nike',
    src: '/nike-logo.svg',
    top: '85.29%',
    left: '75.15%',
  },
  {
    name: 'Dropbox',
    src: '/dropbox-logo.svg',
    top: '15.45%',
    left: '29.49%',
  },
  {
    name: 'Creme',
    src: '/creme-logo.svg',
    top: '4.86%',
    left: '9.49%',
  },
  {
    name: 'Cosmos',
    src: '/cosmos-logo.svg',
    top: '22.12%',
    left: '64.76%',
  },
  {
    name: 'Mailchimp',
    src: '/mailchimp-logo.svg',
    top: '38.81%',
    left: '13.68%',
  },
  {
    name: 'Airbnb',
    src: '/airbnb-colored-logo.svg',
    top: '42.91%',
    left: '78.93%',
  },
  {
    name: 'Retro',
    src: '/retro-logo.svg',
    top: '65.05%',
    left: '1.06%',
  },
  {
    name: 'Twitch',
    src: '/twitch-logo.svg',
    top: '88.34%',
    left: '22.88%',
  },
  {
    name: 'Mobbin',
    src: '/mobbin-logo.svg',
    top: '80.75%',
    left: '46.92%',
  },
  {
    name: 'Apple TV',
    src: '/apple-tv-logo.svg',
    top: '66.96%',
    left: '91.97%',
  },
] as const;

const FeatureSection = () => {
  return (
    <section className="relative px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="relative min-h-[720px] overflow-hidden sm:min-h-[860px] lg:min-h-[980px]">
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="relative aspect-[1536/844] w-full max-w-[1536px]">
              {logos.map((logo) => (
                <div
                  key={logo.name}
                  className="absolute"
                  style={{ top: logo.top, left: logo.left }}
                >
                  <div className="relative h-14 w-14 overflow-hidden rounded-[18px] bg-white shadow-[inset_0px_0px_0px_0.5px_rgba(0,0,0,0.1)] sm:h-16 sm:w-16 sm:rounded-[20px] lg:h-20 lg:w-20 lg:rounded-[24px]">
                    <div className="relative h-full w-full p-3 sm:p-3.5 lg:p-4">
                      <Image
                        src={logo.src}
                        alt={logo.name}
                        fill
                        className="object-contain"
                        sizes="80px"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 flex min-h-[720px] flex-col items-center justify-center text-center sm:min-h-[860px] lg:min-h-[980px]">
            <div className="flex flex-col items-center gap-4">
              <p className="text-foreground text-2xl leading-[30px] font-semibold">
                A growing library of
              </p>
              <div className="flex flex-col items-center gap-3">
                <p className="text-foreground text-center text-5xl leading-none font-semibold tracking-[-0.8px] sm:text-6xl lg:text-[80px] lg:leading-[80px]">
                  1,150 apps
                </p>
                <p className="text-foreground text-center text-5xl leading-none font-semibold tracking-[-0.8px] sm:text-6xl lg:text-[80px] lg:leading-[80px]">
                  568,200 screens
                </p>
                <p className="text-foreground text-center text-5xl leading-none font-semibold tracking-[-0.8px] sm:text-6xl lg:text-[80px] lg:leading-[80px]">
                  300,700 flows
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
