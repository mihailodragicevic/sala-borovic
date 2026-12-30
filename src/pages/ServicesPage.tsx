import { Fragment } from "react";
import { Seo } from "@/components/site/Seo";
import { Actions, Cta, PhoneLine } from "@/components/site/Cta";
import { CtaBanner } from "@/components/site/CtaBanner";
import { ProcessSteps } from "@/components/site/ProcessSteps";
import { CardOpen } from "@/components/motion/CardOpen";
import { Photo } from "@/components/motion/Photo";
import { Title } from "@/components/motion/Title";
import weddingImage from "@/assets/Mladenci.webp";
import birthdayImage from "@/assets/gallery-3.webp";
import promImage from "@/assets/Matura.webp";
import appetizerImage from "@/assets/hrana-img-10.webp";
import dessertImage from "@/assets/slatki-sto-1.webp";
import flexibilityImage from "@/assets/Unutrasnjost sale.webp";

const menu = ["Predjelo", "Supa ili čorba", "Sarma", "Pečenje ili roštilj od vlasnika sale"];

const extras = [
  {
    title: "Čokoladna fontana",
    text: "Efektan detalj koji upotpunjuje posluženje i ostavlja lep utisak na goste.",
  },
  {
    title: "Slatki sto",
    text: "Raznovrstan izbor slatkiša za elegantnu i bogatu prezentaciju tokom proslave.",
  },
  {
    title: "Kompletna dekoracija sale",
    text: "Dekoracija se prilagođava stilu vašeg događaja i željenoj atmosferi.",
  },
  {
    title: "Prskalice i kokteli",
    text: "Za još svečaniji doživljaj i ključne trenutke večeri.",
  },
];

const events = [
  {
    title: "Svadbe za\u00a0pamćenje",
    text: "Elegantna atmosfera, pažljivo uređen prostor i ambijent koji svaki trenutak čini posebnim. Sala Borović u Bogatiću pruža idealno okruženje za dan koji želite da pamtite zauvek.",
    cta: "Proverite slobodne termine",
    image: weddingImage,
    alt: "Mladenci ispred ulaza u svečanu salu Borović u Bogatiću",
  },
  {
    title: "Rođendani u\u00a0modernom ambijentu",
    text: "Proslavite važne trenutke u prostoru koji se lako prilagođava vašem stilu, broju gostiju i atmosferi koju želite da napravite.",
    cta: "Pošaljite upit za rođendan",
    image: birthdayImage,
    alt: "Postavljen sto i luk od balona u svečanoj sali Borović",
  },
  {
    title: "Maturske večeri",
    text: "Organizujemo maturske večeri u elegantnom ambijentu, sa dovoljno prostora, sjajnom atmosferom i uslugom koja svakoj generaciji omogućava proslavu za nezaboravno veče.",
    cta: "Zakažite razgovor",
    image: promImage,
    alt: "Maturanti ulaze u svečanu salu Borović u Bogatiću",
  },
];

const steps = [
  {
    title: "Dogovor i planiranje",
    text: "Razgovaramo o tipu događaja, broju gostiju i atmosferi koju želite da kreirate.",
  },
  {
    title: "Priprema prostora",
    text: "Sala se organizuje tako da tok večeri bude prirodan, elegantan i prijatan za svakog gosta.",
  },
  {
    title: "Dekoracija i atmosfera",
    text: "Detalji, svetlo i ambijent zajedno grade izgled proslave koji ostavlja snažan utisak.",
  },
  {
    title: "Proslava",
    text: "Kada sve bude spremno, ostaje samo da vi i vaši gosti uživate u večeri koja se dugo prepričava.",
  },
];

const flexibility = [
  "Raspored prostora prilagodljiv intimnijim i većim proslavama.",
  "Ambijent koji podjednako odgovara svadbama, rođendanima i porodičnim okupljanjima u Bogatiću.",
  "Dogovor koji ostavlja dovoljno prostora da vaša vizija ostane u centru večeri.",
];

const preloadImages = [appetizerImage];

const ServicesPage = () => (
  <>
    <Seo
      title="Ponude | Svečana sala Borović, Bogatić"
      description="Ponude za proslave u svečanoj sali Borović u Bogatiću. Dogovor oko hrane, dodatne opcije, fleksibilna organizacija i elegantan ambijent za svadbe i proslave."
      pathname="/ponude"
      preloadImages={preloadImages}
    />

    <section className="shell grid items-center gap-14 pb-24 pt-36 lg:grid-cols-[1fr_1.05fr] lg:gap-20 lg:pb-36 lg:pt-44">
      <div>
        <Title as="h1" immediate text={"Ponude za\u00a0svadbe i\u00a0proslave"} className="title-xl max-w-[12ch]" />
        <p className="lead mt-7 max-w-[34ch]">
          Cena je po dogovoru, u zavisnosti od toga šta obezbeđuje domaćin.
        </p>
        <p className="mt-5 max-w-[50ch] text-foreground/80">
          Kompletan meni možemo da pripremimo mi, a možete i deo hrane da obezbedite sami, dok ostatak organizuje sala
          Borović. Ponudu prilagođavamo vašim željama.
        </p>
        <Actions short className="mt-10">
          <Cta to="/kontakt">Pošaljite upit</Cta>
          <PhoneLine />
        </Actions>
      </div>

      <div className="relative">
        <Photo
          src={appetizerImage}
          alt="Predjelo sa suhomesnatim i sirevima u svečanoj sali Borović"
          className="aspect-[4/5] sm:ml-auto sm:w-[78%]"
          sizes="(min-width: 1024px) 40vw, 100vw"
          priority
          immediate
          delay={0.15}
        />
        <div className="relative mx-5 -mt-24 sm:absolute sm:bottom-12 sm:left-0 sm:mx-0 sm:mt-0 sm:w-[19rem]">
          <CardOpen immediate delay={0.75} className="px-9 py-12 text-center">
            <h2 className="font-serif text-3xl">Jelovnik</h2>
            <ul className="mt-6 space-y-4">
              {menu.map((course, index) => (
                <Fragment key={course}>
                  {index > 0 && (
                    <li aria-hidden="true" className="flex justify-center text-ink/70">
                      <span className="tile !h-[5px] !w-[5px]" />
                    </li>
                  )}
                  <li className="mx-auto max-w-[11.5rem] text-lg leading-snug">{course}</li>
                </Fragment>
              ))}
            </ul>
          </CardOpen>
        </div>
      </div>
    </section>

    <section className="bg-card py-24 lg:py-36">
      <div className="shell grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-24">
        <div>
          <Title text="Dodaci koji ulepšavaju proslavu" className="title-lg max-w-[17ch]" />
          <p className="mt-6 max-w-[48ch] text-foreground/80">
            Pored osnovne ponude hrane, na raspolaganju su i detalji koji ulepšavaju salu i doživljaj gostiju.
          </p>
          <dl className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {extras.map((item) => (
              <div key={item.title} className="border-t border-primary/50 pt-5">
                <dt className="font-serif text-2xl leading-snug">{item.title}</dt>
                <dd className="mt-3 text-foreground/80">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Photo
          src={dessertImage}
          alt="Slatki sto sa voćem i kolačima u svečanoj sali Borović"
          className="aspect-[3/4]"
          sizes="(min-width: 1024px) 36vw, 100vw"
        />
      </div>
    </section>

    <section className="py-24 lg:py-36">
      <div className="shell">
        <Title text="Svaka proslava traži svoj ambijent" className="title-lg max-w-[18ch]" />

        <div className="mt-16 space-y-24 lg:mt-24 lg:space-y-36">
          {events.map((event, index) => {
            const isReversed = index % 2 === 1;
            return (
              <article
                key={event.title}
                className={`grid items-center gap-10 lg:gap-24 ${
                  isReversed ? "lg:grid-cols-[1fr_0.8fr]" : "lg:grid-cols-[0.8fr_1fr]"
                }`}
              >
                <Photo
                  src={event.image}
                  alt={event.alt}
                  className={`aspect-[4/5] ${isReversed ? "lg:order-2" : ""}`}
                  sizes="(min-width: 1024px) 36vw, 100vw"
                />
                <div>
                  <h3 className="title-lg max-w-[17ch]">{event.title}</h3>
                  <p className="mt-6 max-w-[48ch] text-foreground/85">{event.text}</p>
                  <Actions className="mt-10 max-w-[36rem]">
                    <Cta to="/kontakt">{event.cta}</Cta>
                    <PhoneLine />
                  </Actions>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>

    <section className="border-t border-border py-24 lg:py-36">
      <div className="shell grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-36 lg:self-start">
          <Title text={"Od prvog poziva do\u00a0proslave"} className="title-lg max-w-[15ch]" />
        </div>
        <ProcessSteps steps={steps} />
      </div>
    </section>

    <section className="bg-card py-24 lg:py-36">
      <div className="shell grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
        <Photo
          src={flexibilityImage}
          alt="Unutrašnjost svečane sale Borović sa okruglim stolovima"
          className="aspect-[3/4]"
          sizes="(min-width: 1024px) 36vw, 100vw"
        />
        <div>
          <Title text="Prilagođeno vašim željama" className="title-lg max-w-[12ch]" />
          <p className="mt-6 max-w-[50ch] text-foreground/85">
            Prostor, raspored i atmosfera mogu biti prilagođeni tipu događaja, broju gostiju i vašim željama.
          </p>
          <ul className="mt-10 border-t border-border">
            {flexibility.map((item) => (
              <li key={item} className="border-b border-border py-5 text-foreground/85">{item}</li>
            ))}
          </ul>
          <Actions short className="mt-10">
            <Cta to="/kontakt" variant="line">Pošaljite upit</Cta>
            <PhoneLine />
          </Actions>
        </div>
      </div>
    </section>

    <div className="pt-24 lg:pt-36">
      <CtaBanner
        title="Isplanirajte proslavu za pamćenje"
        text="Kontaktirajte nas i proverite slobodne termine za vaš događaj."
      />
    </div>
  </>
);

export default ServicesPage;
