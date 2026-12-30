import { Title } from "@/components/motion/Title";

const items = [
  {
    name: "Sanja Grujić",
    text: "U srcu Mačve prelep prostor i neverovatni ljudi… sve pohvale za ljubaznost, gostoprimstvo i osoblje!",
  },
  {
    name: "Slaviša Matić",
    text: "Prelepa velika sala, ljubazno osoblje, izvrsna hrana, veliki parking. Sve preporuke za proslave i veselja.",
  },
  {
    name: "Jelena Bojić",
    text: "Prijatan ambijent i odlična usluga. Svečanosti su uvek besprekorno organizovane uz dogovor, ispunjavaju svaku želju.",
  },
];

export const Testimonials = () => (
  <section className="pb-24 lg:pb-36">
    <div className="shell">
      <Title text="Šta kažu gosti" className="title-lg" />
      <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-0 lg:mt-14">
        {items.map((item) => (
          <figure
            key={item.name}
            className="flex flex-col justify-between gap-6 border-l border-primary/60 pl-6 md:pr-8 lg:pl-8 lg:pr-12"
          >
            <blockquote className="font-serif text-[1.375rem] leading-[1.5] lg:text-2xl lg:leading-[1.5]">
              „{item.text}“
            </blockquote>
            <figcaption className="text-foreground/75">{item.name}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);
