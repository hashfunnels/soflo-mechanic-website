import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight, Check, MapPin, Phone } from "lucide-react";
import { BUSINESS, SERVICE_ZIPS } from "@/data/business";

type ZipResult =
  | { kind: "confirmed"; zip: string }
  | { kind: "unlisted"; zip: string }
  | { kind: "invalid" };

export default function ServiceArea() {
  const [zip, setZip] = useState("");
  const [result, setResult] = useState<ZipResult | null>(null);

  const checkZip = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalized = zip.trim();
    if (!/^\d{5}$/.test(normalized)) {
      setResult({ kind: "invalid" });
      return;
    }
    setResult({
      kind: SERVICE_ZIPS.includes(normalized as (typeof SERVICE_ZIPS)[number])
        ? "confirmed"
        : "unlisted",
      zip: normalized,
    });
  };

  return (
    <section id="service-area" className="service-area section-pad">
      <div className="section-shell area-grid">
        <div className="area-copy reveal">
          <p className="eyebrow light">LOCAL COVERAGE</p>
          <h2>Start with your ZIP.</h2>
          <p>
            We serve drivers across our confirmed Miami-area coverage. Check
            your ZIP, then tell us what your vehicle needs.
          </p>
          <form className="zip-form" onSubmit={checkZip} noValidate>
            <label htmlFor="zip-check">Vehicle ZIP code</label>
            <div className="zip-input-row">
              <input
                id="zip-check"
                name="zip"
                type="text"
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={5}
                placeholder="33186"
                value={zip}
                onChange={event => setZip(event.target.value)}
                aria-describedby="zip-result"
              />
              <button type="submit" className="button button-orange">
                Check ZIP <ArrowRight aria-hidden="true" size={19} />
              </button>
            </div>
          </form>
          <div id="zip-result" className="zip-message" aria-live="polite">
            {result?.kind === "confirmed" && (
              <p className="zip-confirmed">
                <Check aria-hidden="true" />
                <span>
                  <strong>
                    Yes, {result.zip} is in our confirmed coverage area.
                  </strong>
                  <a href="#contact">Continue to your service request</a>
                </span>
              </p>
            )}
            {result?.kind === "unlisted" && (
              <p>
                <MapPin aria-hidden="true" />
                <span>
                  {result.zip} is not on our confirmed list. Call us and we’ll
                  help you confirm the next step.
                  <a href={BUSINESS.phoneHref}>
                    <Phone aria-hidden="true" size={16} />{" "}
                    {BUSINESS.phoneDisplay}
                  </a>
                </span>
              </p>
            )}
            {result?.kind === "invalid" && (
              <p className="zip-invalid">Enter a valid five-digit ZIP code.</p>
            )}
          </div>
        </div>
        <div className="zip-directory reveal">
          <div className="zip-directory-heading">
            <span>CONFIRMED ZIP DIRECTORY</span>
            <strong>17 Miami-area ZIP codes</strong>
          </div>
          <ul aria-label="Confirmed service area ZIP codes">
            {SERVICE_ZIPS.map(code => (
              <li key={code}>
                <MapPin aria-hidden="true" size={16} /> {code}
              </li>
            ))}
          </ul>
          <p>Don’t see your ZIP? Call to confirm your location.</p>
        </div>
      </div>
    </section>
  );
}
