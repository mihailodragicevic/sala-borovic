import gallery4 from "@/assets/gallery-4.webp";
import { Photo } from "@/components/motion/Photo";
import { Title } from "@/components/motion/Title";
import { Actions, Cta, PhoneLine } from "./Cta";

export const About = () => (
  <section id="o-nama" className="bg-card py-24 lg:py-36">
    <div className="shell grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
      <Photo
        src={gallery4}
        alt="Enterijer sale Borović"
        className="aspect-[3/4]"
        sizes="(min-width: 1024px) 42vw, 100vw"
      />

      <div>
        <Title text={"Više od trinaest godina u\u00a0srcu\u00a0Mačve"} className="title-lg max-w-[18ch]" />
        <div className="mt-8 max-w-[54ch] space-y-5 text-foreground/85">
          <p>
            Svečana sala Borović već više od trinaest godina ugošćuje najznačajnije trenutke porodica iz Bogatića i šire
            okoline, od velikih svadbi do toplih porodičnih slavlja.
          </p>
          <p>
            Naš prostor spaja modernu eleganciju, prostranost i ljubaznost domaćina. Verujemo da je svako slavlje
            jedinstveno, pa svaki detalj, od menija do dekoracije, kreiramo u skladu sa vašom vizijom.
          </p>
        </div>
        <Actions short className="mt-10">
          <Cta to="/ponude">Pogledajte ponudu</Cta>
          <PhoneLine label="ili zakažite obilazak" />
        </Actions>
      </div>
    </div>
  </section>
);
