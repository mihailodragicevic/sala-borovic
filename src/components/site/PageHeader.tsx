import { Title } from "@/components/motion/Title";

type Props = { title: string; subtitle?: string };

export const PageHeader = ({ title, subtitle }: Props) => (
  <section className="shell pb-14 pt-36 lg:pb-20 lg:pt-48">
    <Title as="h1" text={title} immediate className="title-xl max-w-[16ch]" />
    {subtitle && <p className="lead mt-6 max-w-[46ch] text-foreground/80">{subtitle}</p>}
  </section>
);
