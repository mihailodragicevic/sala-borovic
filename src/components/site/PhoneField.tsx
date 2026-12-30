import PhoneInput from "react-phone-number-input";
import { isValidPhoneNumber } from "libphonenumber-js";
import "react-phone-number-input/style.css";

type Props = {
  value: string | undefined;
  onChange: (value: string | undefined, isValid: boolean) => void;
  hasError: boolean;
};

const PhoneField = ({ value, onChange, hasError }: Props) => (
  <>
    <style>{`
      .PhoneInput {
        display: flex;
        align-items: center;
        height: 3rem;
        border-bottom: 1px solid hsl(var(--input));
        transition: border-color 0.2s ease;
      }

      .PhoneInput.error {
        border-color: hsl(var(--destructive));
      }

      .PhoneInput:focus-within {
        border-color: hsl(var(--primary));
      }

      .PhoneInputCountry {
        position: relative;
        display: flex;
        align-items: center;
        align-self: stretch;
        gap: 0.5rem;
        margin-right: 0.9rem;
      }

      .PhoneInputCountrySelect option {
        background: hsl(var(--popover));
        color: hsl(var(--foreground));
      }

      .PhoneInputCountrySelectArrow {
        color: hsl(var(--primary));
        opacity: 1;
      }

      .PhoneInputNumber {
        flex: 1;
        min-width: 0;
        height: 100%;
        background: none;
        border: none;
        outline: none;
        color: hsl(var(--foreground));
        font-size: 1.125rem;
      }

      .PhoneInputNumber::placeholder {
        color: hsl(var(--muted-foreground));
      }
    `}</style>
    <PhoneInput
      id="contact-phone"
      international
      defaultCountry="RS"
      value={value}
      onChange={(next) => onChange(next, next ? isValidPhoneNumber(next) : false)}
      autoComplete="tel"
      className={`PhoneInput ${hasError ? "error" : ""}`}
      numberInputProps={{
        name: "phone",
        className: "PhoneInputNumber",
      }}
    />
  </>
);

export default PhoneField;
