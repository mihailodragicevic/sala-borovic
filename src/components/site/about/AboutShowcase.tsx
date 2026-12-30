import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import showcaseVideo from "@/assets/Video o nama.mp4";
import showcasePoster from "@/assets/about-venue.webp";
import { Title } from "@/components/motion/Title";
import { Cta } from "../Cta";

type NavigatorWithConnection = Navigator & { connection?: { saveData?: boolean } };

/** Video šetnja kroz salu. Snimljen je uspravno, pa se tako i prikazuje. */
export const AboutShowcase = () => {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();
  const isNear = useInView(frameRef, { once: true, margin: "240px 0px" });
  const isVisible = useInView(frameRef, { amount: 0.3 });
  const [saveData] = useState(() => Boolean((navigator as NavigatorWithConnection).connection?.saveData));
  const autoplay = !reducedMotion && !saveData;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !autoplay || !isNear) return;
    if (isVisible) video.play().catch(() => {});
    else video.pause();
  }, [autoplay, isNear, isVisible]);

  return (
    <section className="bg-card py-24 lg:py-36">
      <div className="shell grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
        <div>
          <Title text="Prošetajte kroz salu" className="title-lg max-w-[10ch]" />
          <p className="mt-6 max-w-[42ch] text-foreground/85">
            Kratak snimak postavljene sale pre dolaska gostiju. Ako želite da je vidite uživo, dogovorite obilazak.
          </p>
          <div className="mt-10">
            <Cta to="/kontakt">Dogovorite obilazak</Cta>
          </div>
        </div>
        <div ref={frameRef} className="mx-auto w-full max-w-[26rem] lg:mr-0">
          <video
            ref={videoRef}
            src={isNear ? showcaseVideo : undefined}
            poster={showcasePoster}
            className="aspect-[9/16] w-full bg-background object-cover"
            muted
            loop
            playsInline
            controls={!autoplay}
            preload={isNear && autoplay ? "metadata" : "none"}
            aria-label="Video šetnja kroz salu Borović"
          />
        </div>
      </div>
    </section>
  );
};
