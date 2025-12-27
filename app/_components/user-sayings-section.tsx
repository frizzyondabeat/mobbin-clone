import Image from 'next/image';
import React from 'react';

const testimonials = [
  {
    name: 'Sebastian Speier',
    company: 'Shop',
    avatarSrc: '/assets/user-sayings/avatar-sebastian-speier.png',
    companyLogoSrc: '/assets/user-sayings/logo-shop.png',
    quote:
      'Mobbin is a great resource and it always comes in handy to see what the best practices or standards are for mobile patterns in our current landscape.',
  },
  {
    name: 'Taha Hossain',
    company: 'Daybreak',
    avatarSrc: '/assets/user-sayings/avatar-taha-hossain.png',
    companyLogoSrc: '/assets/user-sayings/logo-daybreak.png',
    quote:
      'We can’t imagine a product design process without Mobbin. The quality, clarity and precision it provides make it just as valuable as it is intuitive.',
  },
  {
    name: 'Josiah Gulden',
    company: 'Compound Labs',
    avatarSrc: '/assets/user-sayings/avatar-josiah-gulden.png',
    companyLogoSrc: '/assets/user-sayings/logo-compound-labs.png',
    quote:
      'Mobbin is one of the best ways to stay on top of the latest patterns, modalities, and visual trends in mobile product design... it’s an essential resource for my team.',
  },
  {
    name: 'Meng To',
    company: 'DesignCode',
    avatarSrc: '/assets/user-sayings/avatar-meng-to.png',
    companyLogoSrc: '/assets/user-sayings/logo-designcode.png',
    quote:
      'Mobbin is a game-changer for designers looking to step up their understanding of UX and UI design patterns. It’s so massive, meticulously organized, has deep user flows and even a figma plugin! It’s indispensable in the modern designer’s toolbox.',
  },
  {
    name: 'Haerin Song',
    company: 'Visa',
    avatarSrc: '/assets/user-sayings/avatar-haerin-song.png',
    companyLogoSrc: '/assets/user-sayings/logo-visa.png',
    quote:
      'By using the Mobbin app, I save both my research time and space in my photo galleries filled with random screenshots. I love how easy it is to search for different patterns and copy and paste flows into Figma. It is a wonderful design tool you cannot live without!',
  },
  {
    name: 'Oykun Yilmaz',
    company: null,
    avatarSrc: '/assets/user-sayings/avatar-oykun-yilmaz.png',
    companyLogoSrc: null,
    quote:
      'Designing feasible solutions based on real-world products is crucial for our design careers. Mobbin provides the best resources for this approach. I use it daily!',
  },
  {
    name: 'Marco Cornacchia',
    company: 'Figma',
    avatarSrc: '/assets/user-sayings/avatar-marco-cornacchia.png',
    companyLogoSrc: '/assets/user-sayings/logo-figma.png',
    quote:
      'Mobbin is one of my favorite resources for product design and ui inspo. I love having access to a ton of “real world examples” to see how different apps and companies handle specific UI patterns and flows.',
  },
  {
    name: 'John Bai',
    company: 'Plaid',
    avatarSrc: '/assets/user-sayings/avatar-john-bai.png',
    companyLogoSrc: '/assets/user-sayings/logo-plaid.png',
    quote:
      'All my homies love Mobbin. I mean that. I finally deleted that folder of 1,866 unorganized screenshots and haven’t looked back since. Shoutout to Jiho and the team for doing God’s work.',
  },
  {
    name: 'Rachel How',
    company: null,
    avatarSrc: '/assets/user-sayings/avatar-rachel-how.png',
    companyLogoSrc: null,
    quote:
      'Mobbin is my go-to reference for app & web design. Apart from saving countless hours, it gives me insights on the design patterns, copywriting, and user flows of world-class products. A must-have for creative inspiration and efficiency!',
  },
  {
    name: 'Daryl Ginn',
    company: 'Endless',
    avatarSrc: '/assets/user-sayings/avatar-daryl-ginn.png',
    companyLogoSrc: '/assets/user-sayings/logo-endless.png',
    quote:
      'Mobbin has quickly become our favourite inspiration resource for designing mobile apps at endless.design, their advanced filtering is unmatched in the inspiration space.',
  },
  {
    name: 'Axel Lindmarker',
    company: 'Light',
    avatarSrc: '/assets/user-sayings/avatar-axel-lindmarker.png',
    companyLogoSrc: '/assets/user-sayings/logo-light.png',
    quote:
      'Mobbin is one of my main tools for finding flows to gain UX and UI insights from. Going there saves me a lot of time from having to do it myself.',
  },
  {
    name: 'Bobby Giangeruso',
    company: 'Heart Hands, Inc',
    avatarSrc: '/assets/user-sayings/avatar-bobby-giangeruso.png',
    companyLogoSrc: '/assets/user-sayings/logo-heart-hands-inc.png',
    quote:
      'Mobbin is one of those tabs I never close. It’s the largest up-to-date library of app screens.',
  },
] as const;

const UserSayingsSection = () => {
  return (
    <section className="relative px-4 py-[120px] sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-20">
        <div className="text-center">
          <h2 className="text-foreground text-[56px] leading-[56px] font-semibold tracking-[-0.56px]">
            What our users are saying.
          </h2>
        </div>

        <div className="relative w-full max-w-[1280px]">
          <div className="columns-1 gap-6 md:columns-2 xl:columns-4">
            {testimonials.map((testimonial) => (
              <figure
                key={testimonial.name}
                className="mb-6 break-inside-avoid rounded-[24px] border border-[rgba(64,64,64,0.08)] bg-white p-[25px]"
              >
                <figcaption className="flex items-center gap-3">
                  <div className="relative h-[44px] w-[44px] shrink-0">
                    <Image
                      src={testimonial.avatarSrc}
                      alt=""
                      width={44}
                      height={44}
                      className="h-[44px] w-[44px] rounded-full object-cover"
                    />

                    {testimonial.companyLogoSrc ? (
                      <div className="absolute right-[-2px] bottom-[-2px] rounded-full border-2 border-white bg-white p-[2px]">
                        <Image
                          src={testimonial.companyLogoSrc}
                          alt=""
                          width={16}
                          height={16}
                          className="h-4 w-4 rounded-full object-cover"
                        />
                      </div>
                    ) : null}
                  </div>

                  <div className="flex flex-col">
                    <p className="text-foreground text-base leading-6 font-semibold tracking-[0.144px]">
                      {testimonial.name}
                    </p>
                    {testimonial.company ? (
                      <p className="text-sm leading-5 font-semibold tracking-[0.196px] text-[#707070]">
                        {testimonial.company}
                      </p>
                    ) : null}
                  </div>
                </figcaption>

                <blockquote className="text-foreground mt-4 text-base leading-6 font-semibold tracking-[0.144px]">
                  {testimonial.quote}
                </blockquote>
              </figure>
            ))}
          </div>

          <div className="pointer-events-none absolute inset-x-0 top-[65%] bottom-0 bg-gradient-to-t from-white to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default UserSayingsSection;
