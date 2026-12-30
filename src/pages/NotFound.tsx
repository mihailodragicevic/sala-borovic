import { Seo } from "@/components/site/Seo";
import { Cta } from "@/components/site/Cta";
import { PageHeader } from "@/components/site/PageHeader";

const NotFound = () => (
  <>
    <Seo
      title="404 | Svečana sala Borović, Bogatić"
      description="Stranica koju tražite ne postoji. Vratite se na početnu stranicu sajta Svečane sale Borović u Bogatiću."
      pathname="/404"
      robots="noindex, nofollow"
    />
    <PageHeader title="Stranica nije pronađena" subtitle="Adresa je možda promenjena ili pogrešno upisana." />
    <div className="shell pb-36">
      <Cta to="/">Nazad na početnu</Cta>
    </div>
  </>
);

export default NotFound;
