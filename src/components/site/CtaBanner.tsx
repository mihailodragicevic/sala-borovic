import { CardOpen } from "@/components/motion/CardOpen";
import { Actions, Cta, PhoneLine } from "./Cta";

type CtaBannerProps = { title?: string; text?: string };

/** Poziv na rezervaciju u obliku pozivnice. */
export const CtaBanner = ({
  title = "Rezervišite svoj termin na vreme",
  text = "Slobodni termini se brzo popunjavaju. Pozovite nas i osigurajte datum za vašu proslavu.",
}: CtaBannerProps) => (
  <section className="pb-24 lg:pb-36">
    <div className="mx-auto w-full max-w-[60rem] px-5 sm:px-8">
      <CardOpen className="px-8 py-16 text-center sm:px-16 lg:py-24">
        <h2 className="title-lg mx-auto max-w-[16ch]">{title}</h2>
        <div className="mx-auto mt-6 flex max-w-[12rem] items-center gap-4 text-ink/60" aria-hidden="true">
          <span className="h-px flex-1 bg-current" />
          <span className="tile" />
          <span className="h-px flex-1 bg-current" />
        </div>
        <p className="mx-auto mt-6 max-w-[42ch] text-ink-muted">{text}</p>
        <Actions short className="mx-auto mt-10 max-w-[31rem]">
          <Cta to="/kontakt" variant="ink">Proverite termin</Cta>
          <PhoneLine />
        </Actions>
      </CardOpen>
    </div>
  </section>
);
