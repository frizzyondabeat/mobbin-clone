import Image from 'next/image';
import React from 'react';

const tabs = ['Screens', 'UI Elements', 'Flows', 'Text in Screenshot'] as const;

const screenCards = [
  { title: 'Profile', src: '/assets/design-patterns/profile.png' },
  { title: 'Wallet', src: '/assets/design-patterns/wallet.png' },
  { title: 'Welcome', src: '/assets/design-patterns/welcome.png' },
  { title: 'Account Setup', src: '/assets/design-patterns/account-setup.png' },
  { title: 'Home', src: '/assets/design-patterns/home.png' },
  {
    title: 'Subscription & Paywall',
    src: '/assets/design-patterns/subscription-paywall.png',
  },
  { title: 'Login', src: '/assets/design-patterns/login.png' },
  { title: 'Settings', src: '/assets/design-patterns/settings.png' },
  { title: '', src: '' },
  { title: '', src: '' },
  { title: '', src: '' },
] as const;

const DesignPatternSection = () => {
  return (
    <section className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center">
        <div className="max-w-[550px] px-5 text-center">
          <h2 className="text-foreground text-[56px] leading-[56px] font-semibold tracking-[-0.56px]">
            <span className="block">Find design patterns</span>
            <span className="block">in seconds.</span>
          </h2>
        </div>

        <div className="mt-8">
          <div className="relative flex h-11 items-center gap-0.5 rounded-full bg-[rgba(64,64,64,0.08)] p-1">
            <div className="absolute top-1 bottom-1 left-1 w-[84px] rounded-full bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.04)]" />
            {tabs.map((tab, index) => (
              <div
                key={tab}
                className={[
                  'relative flex h-9 items-center justify-center rounded-full px-3 text-base leading-6 font-semibold tracking-[0.144px]',
                  index === 0 ? 'text-foreground' : 'text-[#ADADAD]',
                ].join(' ')}
              >
                {tab}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative mt-16 h-[595px] w-full overflow-hidden">
        <div className="from-background pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r to-transparent" />
        <div className="from-background pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l to-transparent" />

        <div className="absolute inset-x-0 top-16 bottom-0">
          <div className="h-full overflow-x-auto pb-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="flex h-full gap-6 px-4 pr-24 sm:px-6 sm:pr-32 lg:px-8 lg:pr-40">
              {screenCards.map((card, index) => (
                <figure
                  key={`${card.title}-${index}`}
                  className="flex w-[225px] shrink-0 flex-col gap-5"
                >
                  <figcaption className="text-foreground text-center text-base leading-6 font-semibold tracking-[0.144px]">
                    {card.title}
                  </figcaption>
                  <div className="relative h-[487px] w-[225px] overflow-hidden rounded-[24px] bg-[rgba(64,64,64,0.08)] shadow-[inset_0px_0px_0px_0.5px_rgba(0,0,0,0.1)]">
                    {card.src ? (
                      <Image
                        src={card.src}
                        alt=""
                        fill
                        className="object-cover object-top"
                        sizes="225px"
                        priority={index < 3}
                      />
                    ) : null}
                  </div>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DesignPatternSection;
