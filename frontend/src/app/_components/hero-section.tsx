"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const IMAGES = [
  { url: "/hero-bg.png", height: "h-[320px]" },
  { url: "/hero-bg.png", height: "h-[460px]" },
  { url: "/hero-bg.png", height: "h-[360px]" },
  { url: "/hero-bg.png", height: "h-[520px]" },
  { url: "/hero-bg.png", height: "h-[420px]" },
  { url: "/hero-bg.png", height: "h-[340px]" },
  { url: "/hero-bg.png", height: "h-[500px]" },
  { url: "/hero-bg.png", height: "h-[380px]" },
];

const Column = ({
  images,
  speed,
  reverse = false,
}: {
  images: typeof IMAGES;
  speed: number;
  reverse?: boolean;
}) => {
  return (
    <div className="relative flex h-full w-full flex-col gap-5">
      <motion.div
        animate={{
          y: reverse ? ["-50%", "0%"] : ["0%", "-50%"],
        }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: "linear",
          type: "tween",
        }}
        style={{ willChange: "transform" }}
        className="flex w-full flex-col gap-5"
      >
        {[...images, ...images].map((img, i) => (
          <div
            key={i}
            className={`relative w-full ${img.height} overflow-hidden rounded-4xl bg-[#F4F4F4] contain-content`}
          >
            <Image
              src={img.url}
              alt="Product printing showcase"
              fill
              className="object-cover"
              sizes="(max-w-[1024px]) 100vw, 20vw"
              priority={i < 3}
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export function HeroSection() {
  const col1 = [IMAGES[0], IMAGES[3], IMAGES[5]];
  const col2 = [IMAGES[1], IMAGES[4], IMAGES[6]];
  const col3 = [IMAGES[2], IMAGES[7], IMAGES[0]];

  return (
    <section className="relative h-[calc(100vh-var(--header-height))] w-full overflow-hidden bg-white px-6 md:px-12">
      <div className="mx-auto grid h-full w-full max-w-[1440px] grid-cols-1 items-center gap-16 py-5 md:py-5 lg:grid-cols-2">
        <div className="z-10 bg-white py-12 pr-0 lg:bg-transparent lg:py-0 lg:pr-12">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="mb-8 font-bodoni text-5xl text-[#111111] leading-none tracking-tight md:text-7xl xl:text-[6.5rem]">
              <span className="mb-2 block font-light italic opacity-80">
                Nâng tầm thương hiệu
              </span>
              <span className="block">
                qua từng <strong className="font-bold">ấn phẩm.</strong>
              </span>
            </h1>

            <p className="mb-12 max-w-xl font-inter font-light text-[#111111]/60 text-xl leading-relaxed">
              Khám phá kỷ nguyên mới của in ấn cao cấp. Nơi công nghệ tối tân
              hội ngộ cùng nghệ thuật thủ công tinh xảo, tạo nên những giá trị
              thị giác vượt thời gian.
            </p>
          </motion.div>
        </div>

        <div className="pointer-events-none relative hidden h-full overflow-hidden lg:block">
          <div className="absolute inset-x-0 top-0 z-10 h-48 bg-linear-to-b from-white to-transparent" />
          <div className="absolute inset-x-0 bottom-0 z-10 h-48 bg-linear-to-t from-white to-transparent" />

          <div className="flex h-full gap-5 pt-10">
            <Column images={col1} speed={60} />
            <Column images={col2} speed={80} reverse={true} />
            <Column images={col3} speed={70} />
          </div>
        </div>
      </div>
    </section>
  );
}
