import img1 from "@/assets/Prvi deo sale.webp";
import img2 from "@/assets/Dekoracija.webp";
import img3 from "@/assets/slatki-sto-1.webp";
import { Photo } from "@/components/motion/Photo";
import { Title } from "@/components/motion/Title";

const blocks = [
  {
    img: img1,
    alt: "Sala sa belim stolnjacima i stolicama sa zlatnim okvirom",
    title: "Elegantan ambijent",
    text: "Visoki plafoni, raskošno svetlo i pažljivo komponovani detalji.",
    offset: "",
  },
  {
    img: img2,
    alt: "Cvetni aranžman ispred zavese od lampica",
    title: "Dekoracija po vašoj meri",
    text: "Cveće, sveće i svetlo koje večeri daju poseban ton.",
    offset: "md:mt-24 lg:mt-40",
  },
  {
    img: img3,
    alt: "Slatki sto sa voćem i kolačima",
    title: "Utisak koji ostaje",
    text: "Topao doček, profesionalna posluga i osećaj kao da ste jedini gosti te večeri.",
    offset: "md:mt-10 lg:mt-16",
  },
];

export const AboutAtmosphere = () => (
  <section className="pb-24 lg:pb-40">
    <div className="shell">
      <Title text="Atmosfera se oseti čim uđete" className="title-lg max-w-[14ch]" />
      <div className="mt-12 grid gap-14 md:grid-cols-3 md:gap-6 lg:mt-16 lg:gap-10">
        {blocks.map((block, index) => (
          <figure key={block.title} className={block.offset}>
            <Photo
              src={block.img}
              alt={block.alt}
              className="aspect-[3/4]"
              sizes="(min-width: 768px) 30vw, 100vw"
              delay={index * 0.12}
            />
            <figcaption className="mt-6">
              <h3 className="font-serif text-2xl leading-snug">{block.title}</h3>
              <p className="mt-2 text-foreground/80">{block.text}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);
