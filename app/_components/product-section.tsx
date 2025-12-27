import Image from 'next/image';
import React from 'react';

const productPreview = '/assets/product-preview.png';

const ProductSection = () => {
  return (
    <section className="px-4 py-0 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-[24px] bg-[rgb(64_64_64_/_0.06)] px-6 pt-14 sm:px-16 sm:pt-20 lg:px-[104px]">
          <div className="relative min-h-[445px] w-full overflow-hidden rounded-t-2xl">
            <Image
              src={productPreview}
              alt=""
              fill
              className="object-cover object-top"
              sizes="(min-width: 1024px) 1328px, 100vw"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
