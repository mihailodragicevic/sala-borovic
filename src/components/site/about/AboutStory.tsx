import storyImg from "@/assets/Mladenci.webp";
import { Photo } from "@/components/motion/Photo";
import { Title } from "@/components/motion/Title";

export const AboutStory = () => (
  <section className="py-24 lg:py-40">
    <div className="shell grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
      <Photo
        src={storyImg}
        alt="Mladenci i kumovi ispred sale Borović"
        className="aspect-[4/5]"
        sizes="(min-width: 1024px) 42vw, 100vw"
      />
      <div>
        <Title text="Dan kakav ste zamišljali" className="title-lg max-w-[12ch]" />
        <div className="mt-8 max-w-[52ch] space-y-5 text-foreground/85">
          <p>
            Postoje trenuci koji obeleže ceo život: prvi ples mladenaca, osmesi roditelja, smeh prijatelja koji traje
            celu noć.
          </p>
          <p>
            U sali Borović posvećeni smo jednoj stvari, da ti trenuci budu okupani svetlošću, toplinom i elegancijom
            kakvu zaslužuju.
          </p>
          <p>
            Svaki detalj, od svetla i atmosfere do poslednjeg cveta na stolu, pažljivo je odabran da bi vaše slavlje
            izgledalo onako kako ste ga uvek zamišljali.
          </p>
        </div>
      </div>
    </div>
  </section>
);
