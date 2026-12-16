import img1 from "@/assets/Prvi deo sale.webp";
import img2 from "@/assets/Dekoracija.webp";
import img3 from "@/assets/slatki-sto-1.webp";

const blocks = [
  { img: img1, title: "Elegantan ambijent", text: "Prostor koji odiše rafinmanom - visoki plafoni, raskošno svetlo i pažljivo komponovani detalji." },
  { img: img2, title: "Proslave za pamćenje", text: "Atmosfera u kojoj se vreme zaustavlja, a uspomene rastu sa svakim trenutkom." },
  { img: img3, title: "Utisak koji ostaje", text: "Topao doček, profesionalna posluga i osećaj kao da ste jedini gosti te večeri." },
];

export const AboutAtmosphere = () => (
  <section className="relative py-32 lg:py-44 overflow-hidden">
    <div className="mx-auto max-w-7xl px-5 lg:px-8">
      <div className="reveal-up max-w-3xl mb-20 lg:mb-28">
        <div className="text-xs tracking-[0.4em] uppercase text-primary/90 mb-5">- Doživljaj -</div>
        <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
          Atmosfera koja se <span className="text-gradient italic">oseti </span> pre nego što se izgovori.
        </h2>
      </div>

      <div className="space-y-24 lg:space-y-36">
        {blocks.map((b, i) => (
          <div key={b.title} className={`grid lg:grid-cols-12 gap-10 lg:gap-16 items-center ${i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}>
            <div className={`lg:col-span-7 group ${i % 2 === 0 ? "reveal-left" : "reveal-right"}`}>
              <div className="relative overflow-hidden rounded-3xl shadow-elegant aspect-[4/3]">
                <img
                  src={b.img}
                  alt={b.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform ease-out group-hover:scale-110"
                  style={{ transitionDuration: "1400ms" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
              </div>
            </div>
            <div className="reveal-up lg:col-span-5 lg:px-4">
              <div className="font-serif italic text-primary/70 text-2xl mb-4">0{i + 1}</div>
              <h3 className="font-serif text-3xl lg:text-5xl leading-[1.1] mb-6">{b.title}</h3>
              <p className="text-foreground/70 text-lg font-light leading-[1.85]">{b.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
