import Image from 'next/image';
import React from 'react';

const cards = [
  {
    title: 'Videos',
    description: [
      'Experience flows the way they were meant to be experienced, complete with',
      'transitions, micro-interactions, and animations.',
    ],
    src: '/assets/explore/videos.png',
    phoneTopClass: 'top-[44px]',
  },
  {
    title: 'Prototype mode',
    description: [
      'Walk through flows, step by step, by using the interactive hotspots at your own',
      'preferred pace.',
    ],
    src: '/assets/explore/prototype-mode.png',
    phoneTopClass: 'top-[-33px]',
  },
] as const;

const ExploreSection = () => {
  return (
    <section className="px-4 py-[120px] sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-20">
        <div className="max-w-[500px] px-2 text-center">
          <h2 className="text-foreground text-[56px] leading-[56px] font-semibold tracking-[-0.56px]">
            <span className="block">Explore entire user</span>
            <span className="block">journeys with flows.</span>
          </h2>
        </div>

        <div className="grid w-full grid-cols-1 justify-center gap-10 lg:grid-cols-2">
          {cards.map((card, index) => (
            <figure key={card.title} className="flex flex-col gap-5">
              <div className="overflow-hidden rounded-2xl bg-[rgba(64,64,64,0.06)]">
                <div className="relative h-[508px] w-full">
                  <div
                    className={[
                      'absolute left-1/2 h-[496px] w-[229px] -translate-x-1/2 overflow-hidden rounded-[20px] shadow-[0px_8px_40px_rgba(0,0,0,0.04)]',
                      card.phoneTopClass,
                    ].join(' ')}
                  >
                    <Image
                      src={card.src}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="229px"
                      priority={index === 0}
                    />
                  </div>
                </div>
              </div>

              <figcaption className="flex flex-col">
                <p className="text-foreground text-xl leading-7 font-semibold">
                  {card.title}
                </p>
                <div className="mt-1 flex flex-col text-base leading-6 font-semibold tracking-[0.144px] text-[#707070]">
                  {card.description.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExploreSection;
