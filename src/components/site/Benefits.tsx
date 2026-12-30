import { Title } from "@/components/motion/Title";

const items = [
  {
    title: "Kapacitet do 450 gostiju",
    text: "Prostrana sala koja sa lakoćom prima i najveće svadbe i porodična slavlja, bez kompromisa u udobnosti.",
  },
  {
    title: "Moderan i elegantan ambijent",
    text: "Pažljivo osmišljen enterijer, moderni detalji i osvetljenje koje svakoj proslavi daje poseban utisak.",
  },
  {
    title: "Kompletna organizacija",
    text: "Od menija i dekoracije do rasporeda sedenja, vodimo računa o svakom detalju vašeg dana.",
  },
  {
    title: "Odlična lokacija i parking",
    text: "U srcu Bogatića, sa lako pristupačnim ulazom i prostranim parkingom za sve vaše goste.",
  },
];

export const Benefits = () => (
  <section className="py-24 lg:py-36">
    <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <div className="lg:sticky lg:top-36 lg:self-start">
        <Title text="Zašto slavlja prave baš kod nas" className="title-lg max-w-[16ch]" />
        <p className="mt-6 max-w-[38ch] text-foreground/80">
          Više od decenije pretvaramo najznačajnije trenutke u savršeno organizovane večeri.
        </p>
      </div>

      <dl className="border-t border-border">
        {items.map((item) => (
          <div key={item.title} className="grid gap-2 border-b border-border py-8 sm:grid-cols-2 sm:gap-10 lg:py-10">
            <dt className="font-serif sm:max-w-[16ch] text-2xl leading-snug lg:text-[1.75rem]">{item.title}</dt>
            <dd className="text-foreground/80">{item.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
