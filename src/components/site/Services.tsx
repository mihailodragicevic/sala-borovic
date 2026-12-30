import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import weddingImage from "@/assets/Mladenci.webp";
import birthdayImage from "@/assets/gallery-3.webp";
import partyImage from "@/assets/Unutrasnjost sale.webp";
import promImage from "@/assets/Matura.webp";
import { EASE_CURTAIN, EASE_OUT } from "@/components/motion/config";
import { Title } from "@/components/motion/Title";

const services = [
  {
    title: "Svadbe",
    text: "Venčanja sa potpunom organizacijom: dekoracija, meni, raspored sedenja i nezaboravna atmosfera.",
    image: weddingImage,
    alt: "Mladenci ispred ulaza u salu Borović",
  },
  {
    title: "Rođendani",
    text: "Punoletstva, dečji rođendani ili veliki jubileji. Svaka godina zaslužuje proslavu koja se pamti.",
    image: birthdayImage,
    alt: "Postavljen okrugli sto i luk od balona u pozadini",
  },
  {
    title: "Proslave i veselja",
    text: "Krštenja, godišnjice, korporativni događaji. Fleksibilan prostor za sve vrste slavlja.",
    image: partyImage,
    alt: "Unutrašnjost sale sa okruglim stolovima",
  },
  {
    title: "Maturske večeri",
    text: "Završetak školovanja uz veče ispunjeno muzikom, elegantnom atmosferom i uspomenama koje ostaju zauvek.",
    image: promImage,
    alt: "Maturanti ulaze u salu Borović",
  },
];

export const Services = () => {
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState(0);

  const show = (index: number) => {
    if (index === active) return;
    setPrevious(active);
    setActive(index);
  };

  return (
    <section id="ponude" className="py-24 lg:py-36">
      <div className="shell">
        <Title text="Šta se kod nas slavi" className="title-lg" />

        <div className="mt-10 grid gap-10 lg:mt-16 lg:grid-cols-[1.25fr_1fr] lg:gap-24">
          <ul className="border-t border-border">
            {services.map((service, index) => {
              const isActive = index === active;
              return (
                <li key={service.title} className="border-b border-border">
                  <button
                    type="button"
                    onClick={() => show(index)}
                    onMouseEnter={() => show(index)}
                    onFocus={() => show(index)}
                    aria-expanded={isActive}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left lg:py-7"
                  >
                    <motion.span
                      className={`title-md transition-colors duration-300 ${
                        isActive ? "text-primary" : "text-foreground"
                      }`}
                    >
                      {service.title}
                    </motion.span>
                    <motion.span
                      aria-hidden="true"
                      className="mr-2 block h-2 w-2 bg-primary"
                      initial={false}
                      animate={{ rotate: isActive ? 45 : 0, scale: isActive ? 1 : 0 }}
                      transition={{ duration: 0.4, ease: EASE_OUT }}
                    />
                  </button>
                  <motion.div
                    className="overflow-hidden"
                    initial={false}
                    animate={{ height: isActive ? "auto" : 0, opacity: isActive ? 1 : 0 }}
                    transition={{ duration: 0.5, ease: EASE_OUT }}
                  >
                    <div className="pb-8">
                      <p className="max-w-[46ch] text-foreground/85">{service.text}</p>
                      <img
                        src={service.image}
                        alt={service.alt}
                        loading="lazy"
                        decoding="async"
                        className="mt-6 aspect-[4/5] w-full object-cover lg:hidden"
                      />
                      <Link
                        to="/ponude"
                        tabIndex={isActive ? 0 : -1}
                        className="text-link mt-5 inline-block text-primary"
                      >
                        Pogledajte ponudu
                      </Link>
                    </div>
                  </motion.div>
                </li>
              );
            })}
          </ul>

          <div className="relative hidden aspect-[3/4] overflow-hidden bg-card lg:block">
            {services.map((service, index) => {
              const isActive = index === active;
              return (
                <motion.img
                  key={service.title}
                  src={service.image}
                  alt={isActive ? service.alt : ""}
                  aria-hidden={!isActive}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ zIndex: isActive ? 2 : index === previous ? 1 : 0 }}
                  initial={false}
                  animate={
                    isActive
                      ? { clipPath: ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"], scale: [1.1, 1] }
                      : { clipPath: "inset(0% 0% 0% 0%)", scale: 1 }
                  }
                  transition={{ duration: isActive ? 0.8 : 0, ease: EASE_CURTAIN }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
