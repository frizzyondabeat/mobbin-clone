import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const cards = [
  {
    title: 'Copy to Figma',
    imageSrc: '/assets/inspiration/copy-to-figma.png',
    description: [
      'Download designs you like or copy it',
      'straight into Figma with our new',
    ],
    linkLabel: 'Figma plugin',
    linkHref:
      'https://www.figma.com/community/plugin/1332649462188834894/mobbin',
    trailingText: '.',
  },
  {
    title: 'Save to collections',
    imageSrc: '/assets/inspiration/save-to-collections.png',
    description: [
      'Collect your favorite designs and upload',
      'your own screenshots into one place.',
    ],
  },
  {
    title: 'Leave comments',
    imageSrc: '/assets/inspiration/leave-comments.png',
    description: [
      'Take notes upon saving so you’ll never',
      'forget the context in the future.',
    ],
  },
] as const;

const InspirationSection = () => {
  return (
    <section className="px-4 py-[120px] sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-20">
        <div className="text-center">
          <h2 className="text-foreground text-[56px] leading-[56px] font-semibold tracking-[-0.56px]">
            From inspiration to creation.
          </h2>
        </div>

        <div className="grid w-full max-w-[1280px] grid-cols-1 gap-6 md:grid-cols-3">
          {cards.map((card, index) => (
            <figure key={card.title} className="flex flex-col items-center">
              <div className="w-full overflow-hidden rounded-[24px] bg-[rgba(64,64,64,0.06)]">
                <div className="relative aspect-[410.66/373.31] w-full">
                  <Image
                    src={card.imageSrc}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 410px, 100vw"
                    priority={index === 0}
                  />
                </div>
              </div>

              <figcaption className="mt-8 flex flex-col items-center text-center">
                <p className="text-foreground text-xl leading-7 font-semibold">
                  {card.title}
                </p>

                <div className="mt-2 flex max-w-[270px] flex-col items-center text-base leading-6 font-semibold tracking-[0.144px] text-[#707070]">
                  {card.description.map((line) => (
                    <p key={line}>{line}</p>
                  ))}

                  {'linkLabel' in card ? (
                    <p className="leading-6">
                      <Link href={card.linkHref} className="underline">
                        {card.linkLabel}
                      </Link>
                      {card.trailingText}
                    </p>
                  ) : null}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InspirationSection;
