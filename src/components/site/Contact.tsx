import { lazy, Suspense, useState } from "react";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import {
  CONTACT_ADDRESS,
  CONTACT_EMAIL,
  FORMSPREE_ENDPOINT,
  CONTACT_MAPS_EMBED,
  CONTACT_MAPS_HREF,
  FACEBOOK_HREF,
  INSTAGRAM_HREF,
  PRIMARY_PHONE_DISPLAY,
  PRIMARY_PHONE_HREF,
  PRIMARY_WHATSAPP_HREF,
} from "@/lib/contact";
import { ctaClass } from "./Cta";

const PhoneField = lazy(() => import("./PhoneField"));

const schema = z.object({
  name: z.string().trim().min(2, "Unesite ime i prezime").max(80),
});

const emailSchema = z.string().trim().email("Unesite ispravan email");

const contactDetails = [
  { label: "WhatsApp i Viber", value: PRIMARY_PHONE_DISPLAY, href: PRIMARY_WHATSAPP_HREF },
  { label: "Email", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { label: "Adresa", value: CONTACT_ADDRESS, href: CONTACT_MAPS_HREF },
];

const socialLinks = [
  { label: "Instagram", href: INSTAGRAM_HREF },
  { label: "Facebook", href: FACEBOOK_HREF },
];

const fieldClass =
  "rounded-none border-0 border-b border-input bg-transparent px-0 text-lg md:text-lg focus-visible:border-primary focus-visible:ring-0 focus-visible:ring-offset-0";
const errorClass = "border-destructive focus-visible:border-destructive";

const FieldError = ({ id, children }: { id: string; children: string }) =>
  children ? <p id={id} className="mt-2 text-base text-destructive">{children}</p> : null;

export const Contact = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [email, setEmail] = useState("");
  const [phoneValue, setPhoneValue] = useState<string | undefined>(undefined);
  const [phoneIsValid, setPhoneIsValid] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [submitError, setSubmitError] = useState("");

  const handlePhoneChange = (value: string | undefined, isValid: boolean) => {
    setPhoneValue(value);
    setPhoneIsValid(isValid);

    if (!value) {
      setPhoneError("");
      return;
    }

    setPhoneError(isValid ? "" : "Broj nije ispravan");
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isSubmitting) {
      return;
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedDescription = description.trim();
    let hasError = false;

    setSubmitError("");

    if (!trimmedName) {
      setNameError("Ovo polje je obavezno");
      hasError = true;
    } else {
      setNameError("");
    }

    if (!phoneValue) {
      setPhoneError("Ovo polje je obavezno");
      hasError = true;
    } else if (!phoneIsValid) {
      setPhoneError("Broj nije ispravan");
      hasError = true;
    } else {
      setPhoneError("");
    }

    const result = schema.safeParse({ name: trimmedName });
    if (!result.success) {
      setNameError(result.error.issues[0].message);
      hasError = true;
    }

    if (trimmedEmail && !emailSchema.safeParse(trimmedEmail).success) {
      setEmailError("Unesite ispravan email");
      hasError = true;
    } else {
      setEmailError("");
    }

    if (hasError) {
      return;
    }

    const sentAt = new Intl.DateTimeFormat("sr-RS", {
      dateStyle: "full",
      timeStyle: "short",
    }).format(new Date());

    const payload = {
      ime_prezime: trimmedName,
      ...(trimmedEmail ? { email: trimmedEmail } : {}),
      broj_telefona: phoneValue,
      opis_proslave: trimmedDescription || "Nije unet opis proslave.",
      vreme_slanja: sentAt,
      _gotcha: honeypot,
    };

    setIsSubmitting(true);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        const errorMessage =
          result?.errors?.[0]?.message ||
          "Poruka nije poslata. Pokušajte ponovo ili nas pozovite.";

        setSubmitError(errorMessage);
        toast.error("Slanje nije uspelo", {
          description: errorMessage,
          position: "top-center",
        });
        return;
      }

      toast.success("Upit je poslat", {
        description: "Hvala vam. Javićemo se u najkraćem roku.",
        position: "top-center",
      });
      setName("");
      setDescription("");
      setEmail("");
      setPhoneValue(undefined);
      setPhoneIsValid(false);
      setHoneypot("");
      setNameError("");
      setEmailError("");
      setPhoneError("");
      setSubmitError("");
    } catch {
      const errorMessage = "Veza sa serverom nije uspela. Pokušajte ponovo za nekoliko minuta.";
      setSubmitError(errorMessage);
      toast.error("Slanje nije uspelo", {
        description: errorMessage,
        position: "top-center",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="kontakt" className="pb-24 lg:pb-36">
      <div className="shell grid gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
        <div>
          <a href={PRIMARY_PHONE_HREF} className="group block border-t border-primary/60 pt-6">
            <span className="text-foreground/75">Telefon</span>
            <span className="mt-1 block whitespace-nowrap font-serif text-[clamp(1.75rem,1.2rem+2vw,2.5rem)] leading-tight text-primary transition-colors group-hover:text-foreground">
              {PRIMARY_PHONE_DISPLAY}
            </span>
          </a>

          <dl className="mt-8">
            {contactDetails.map((detail) => (
              <div key={detail.label} className="border-t border-border py-5">
                <dt className="text-foreground/75">{detail.label}</dt>
                <dd className="mt-1 text-xl">
                  <a
                    href={detail.href}
                    {...(detail.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="transition-colors hover:text-primary"
                  >
                    {detail.value}
                  </a>
                </dd>
              </div>
            ))}
            <div className="border-y border-border py-5">
              <dt className="text-foreground/75">Društvene mreže</dt>
              <dd className="mt-1 flex gap-6 text-xl">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-primary"
                  >
                    {social.label}
                  </a>
                ))}
              </dd>
            </div>
          </dl>
        </div>

        <div className="bg-card p-6 sm:p-10 lg:p-14">
          <h2 className="title-md">Pošaljite upit</h2>
          <p className="mt-3 text-foreground/80">Ostavite ime i broj telefona i javljamo se u najkraćem roku.</p>

          <form onSubmit={submit} noValidate className="mt-10 space-y-8">
            <input
              type="text"
              name="_gotcha"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <div>
              <label htmlFor="contact-name" className="block text-foreground/85">Ime i prezime</label>
              <Input
                id="contact-name"
                name="name"
                autoComplete="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (e.target.value.trim()) {
                    setNameError("");
                  }
                }}
                aria-invalid={Boolean(nameError)}
                aria-describedby={nameError ? "contact-name-error" : undefined}
                className={`h-12 ${fieldClass} ${nameError ? errorClass : ""}`}
                maxLength={80}
              />
              <FieldError id="contact-name-error">{nameError}</FieldError>
            </div>

            <div>
              <label htmlFor="contact-phone" className="block text-foreground/85">Broj telefona</label>
              <Suspense fallback={<div className="h-12 border-b border-input" />}>
                <PhoneField value={phoneValue} onChange={handlePhoneChange} hasError={Boolean(phoneError)} />
              </Suspense>
              <FieldError id="contact-phone-error">{phoneError}</FieldError>
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-foreground/85">Email (nije obavezno)</label>
              <Input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError("");
                }}
                aria-invalid={Boolean(emailError)}
                aria-describedby={emailError ? "contact-email-error" : undefined}
                className={`h-12 ${fieldClass} ${emailError ? errorClass : ""}`}
              />
              <FieldError id="contact-email-error">{emailError}</FieldError>
            </div>

            <div>
              <label htmlFor="contact-description" className="block text-foreground/85">
                O proslavi (nije obavezno)
              </label>
              <Textarea
                id="contact-description"
                name="opis_gosta"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Datum, broj gostiju, vrsta proslave"
                className={`min-h-28 resize-y ${fieldClass}`}
                maxLength={500}
              />
            </div>

            {submitError && (
              <p role="alert" className="border-l-2 border-destructive pl-4 text-foreground">{submitError}</p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className={ctaClass("gold", "lg", "w-full disabled:pointer-events-none disabled:opacity-60 sm:w-auto sm:min-w-[16rem]")}
            >
              {isSubmitting ? "Šaljemo upit…" : "Pošaljite upit"}
            </button>
          </form>
        </div>
      </div>

      <div className="shell mt-16 lg:mt-24">
        <iframe
          title="Lokacija svečane sale Borović u Bogatiću"
          src={CONTACT_MAPS_EMBED}
          className="h-[24rem] w-full border-0 grayscale-[35%] lg:h-[32rem]"
          loading="lazy"
        />
      </div>
    </section>
  );
};
