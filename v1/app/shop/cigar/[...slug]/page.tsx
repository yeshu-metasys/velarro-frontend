"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ClockFading, Ruler } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

const data = [
  {
    brand: "Velarro",
    name: "Year of the Horse Limited Edition 2026",
    isNew: true,
    ringGauge: 55,
    diameter: "2.2 cm",
    lengthInch: '6 1/2"',
    lengthMm: "16.5 cm",
    smokingTime: "70-90min",
    intensity: 3,
    format: "Special Toro",
  },
  {
    brand: "Velarro",
    name: "Year of the Snake Limited Edition 2025",
    isNew: true,
    ringGauge: 52,
    diameter: "2.06 cm",
    lengthInch: '6"',
    lengthMm: "15.2 cm",
    smokingTime: "60-80min",
    intensity: 4,
    format: "Grand Toro",
  },
  {
    brand: "Velarro",
    name: "Year of the Dragon Limited Edition 2024",
    isNew: false,
    ringGauge: 58,
    diameter: "2.3 cm",
    lengthInch: '5 1/2"',
    lengthMm: "14 cm",
    smokingTime: "65-85min",
    intensity: 4,
    format: "Perfecto",
  },
  {
    brand: "Velarro",
    name: "Year of the Rabbit Limited Edition 2023",
    isNew: false,
    ringGauge: 50,
    diameter: "2.0 cm",
    lengthInch: '6 1/8"',
    lengthMm: "15.6 cm",
    smokingTime: "70-90min",
    intensity: 2,
    format: "Toro",
  },
  {
    brand: "Velarro",
    name: "Year of the Tiger Limited Edition 2022",
    isNew: false,
    ringGauge: 54,
    diameter: "2.14 cm",
    lengthInch: '6"',
    lengthMm: "15.2 cm",
    smokingTime: "75-95min",
    intensity: 3,
    format: "Robusto Extra",
  },
  {
    brand: "Velarro",
    name: "Year of the Ox Limited Edition 2021",
    isNew: false,
    ringGauge: 56,
    diameter: "2.22 cm",
    lengthInch: '5 3/4"',
    lengthMm: "14.6 cm",
    smokingTime: "60-80min",
    intensity: 4,
    format: "Gordo",
  },
  {
    brand: "Velarro",
    name: "Year of the Rat Limited Edition 2020",
    isNew: false,
    ringGauge: 48,
    diameter: "1.9 cm",
    lengthInch: '6 1/4"',
    lengthMm: "15.9 cm",
    smokingTime: "65-85min",
    intensity: 3,
    format: "Corona Gorda",
  },
];

function Page() {
  const pageDeatils = {
    name: "Davidoff Winston Churchill",
    types: "Dominican • Elegant & Refined",
    src: "/cigar2.webp",
  };

  const bg = useRef(null);
  const { scrollYProgress } = useScroll({
    target: bg,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);

  return (
    <div className="h-full w-full">
      {/* image */}
      <div
        ref={bg}
        className="relative h-[70vh] w-full overflow-hidden text-center"
      >
        <motion.div style={{ y }} className="absolute inset-0">
          <Image
            alt=""
            src={pageDeatils.src}
            fill
            priority
            quality={75}
            className="object-cover object-center"
          />
        </motion.div>
        <div className="absolute inset-0 bg-black/40" />
        <h1 className="relative flex items-center justify-center w-full h-full text-white md:text-7xl text-5xl">
          {pageDeatils.name}
        </h1>
      </div>
      {/* breadcrumb */}
      <div className="flex items-center justify-center py-2">
        <div className="flex items-center gap-1 text-base">
          <h5>Home</h5>
          <h5>{">"}</h5>
          <h5>Shop</h5>
          <h5>{">"}</h5>
          <h5>Cigar</h5>
          <h5>{">"}</h5>
          <h5 className="text-orange-600">{pageDeatils.name}</h5>
        </div>
      </div>
      {/* main */}
      <div className="w-full h-full flex items-start">
        {/* left */}
        <div className="hidden lg:block lg:w-1/4 h-[75vh] p-5 border-r">
          {/* upperleft */}
          <div className="flex flex-col">
            <h1 className="text-2xl">catagory</h1>
            <Link href={""} className="text-lg">
              escurio
            </Link>
            <Link href={""} className="text-lg">
              Nicaragua
            </Link>
            <Link href={""} className="text-lg">
              yamasa
            </Link>
          </div>
          {/* lowerleft */}
          <div className="text-center">
            <h1 className="text-2xl">refine by</h1>
            <div className="text-lg flex flex-col text-left">
              <div>
                <input type="checkbox" />{" "}
                <label htmlFor="">Show only in Stock product</label>
              </div>
              <div>
                <input type="checkbox" />{" "}
                <label htmlFor="">limited edition</label>
              </div>
            </div>
          </div>
        </div>
        {/* right */}
        <div className="h-full lg:w-3/4 w-full p-5">
          <div className="h-full w-full flex gap-10 flex-wrap md:justify-center lg:justify-normal">
            {data.map((item, key) => {
              return (
                <div
                  key={key}
                  className="md:w-[20rem] w-full shrink-0 cursor-pointer"
                >
                  <div className="h-[45vh] relative overflow-hidden">
                    {/* image */}
                    <Image
                      alt=""
                      src={"/pic1.avif"}
                      fill
                      className="object-cover object-center hover:scale-[1.1] transition duration-300 ease-in-out"
                    />
                  </div>
                  <div className="text-center pt- pb-5">
                    <h1>{item.brand}</h1>
                    <h2 className="text-xl">{item.name}</h2>
                    <div className="flex items-center justify-center pb-2">
                      <h5>{item.ringGauge}</h5>
                      <h5>|</h5>
                      <div className="flex items-center gap-2">
                        <h5>{item.diameter}</h5>
                        <div className="flex items-center gap-1">
                          <Ruler height={15} width={15} />
                          <h5>{item.lengthInch}</h5>
                        </div>
                      </div>
                      <h5>|</h5>
                      <div className="flex items-center gap-2">
                        <h5>{item.lengthMm}</h5>
                        <div className="flex items-center gap-1">
                          <ClockFading height={15} width={15} />
                          <h5>{item.smokingTime}</h5>
                        </div>
                      </div>
                    </div>
                    <div className="bg-orange-600 text-xl text-white hover:bg-black">
                      Buy now
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page;
