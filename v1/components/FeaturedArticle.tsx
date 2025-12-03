import { ClockFading, Ruler } from "lucide-react";
import Image from "next/image";

function FeaturedArticle() {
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

  return (
    <div className="h-full py-5">
      {/* 3 button */}
      <div className="flex items-center justify-center gap-5 px-2">
        <button className="px-5 py-2 bg-zinc-800 text-white rounded-full uppercase text-sm md:text-base">
          new
        </button>
        <button className="px-5 py-2 bg-zinc-100 rounded-full uppercase text-sm md:text-base">
          top rated
        </button>
        <button className="px-5 py-2 bg-zinc-100 rounded-full uppercase text-sm md:text-base">
          best sellers
        </button>
      </div>
      {/* article */}
      <div className="p-5">
        <div className=" h-full w-full flex flex-nowrap gap-5 shrink-0 overflow-x-auto no-scrollbar">
          {data.map((item, key) => {
            return (
              <div
                key={key}
                className="h-full md:w-[25vw] w-full shrink-0 cursor-pointer"
              >
                <div className="h-[45vh] relative">
                  {/* image */}
                  <Image
                    alt=""
                    src={"/pic1.avif"}
                    fill
                    className="object-cover object-center hover:scale-[1.1] transition duration-300 ease-in-out"
                  />
                </div>
                <div className="text-center pt-2">
                  <h1>{item.brand}</h1>
                  <h2 className="text-xl">{item.name}</h2>
                  <div className="flex items-center justify-center">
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
                </div>
                <div className="bg-orange-600 text-xl text-white hover:bg-black text-center">
                  Buy now
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default FeaturedArticle;
