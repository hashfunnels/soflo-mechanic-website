import { useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowRight,
  Check,
  LoaderCircle,
  Phone,
  RotateCcw,
} from "lucide-react";
import { BUSINESS, type ServiceType } from "@/data/business";
import { trpc } from "@/providers/trpc";

type Props = {
  selectedService: ServiceType;
  onServiceChange: (service: ServiceType) => void;
};

const initialFields = {
  name: "",
  phone: "",
  email: "",
  zipCode: "",
  vehicle: "",
  details: "",
  website: "",
};

export default function ServiceRequestForm({
  selectedService,
  onServiceChange,
}: Props) {
  const [fields, setFields] = useState(initialFields);
  const [reference, setReference] = useState<string | null>(null);
  const createRequest = trpc.serviceRequests.create.useMutation();

  const update = (field: keyof typeof initialFields, value: string) => {
    setFields(current => ({ ...current, [field]: value }));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    createRequest.mutate(
      {
        name: fields.name,
        phone: fields.phone,
        email: fields.email.trim() || undefined,
        service: selectedService,
        zipCode: fields.zipCode,
        vehicle: fields.vehicle.trim() || undefined,
        details: fields.details,
        website: fields.website || undefined,
      },
      { onSuccess: data => setReference(data.reference) }
    );
  };

  const reset = () => {
    setFields(initialFields);
    setReference(null);
    createRequest.reset();
    onServiceChange("not-sure");
  };

  if (reference) {
    return (
      <div className="form-success" role="status">
        <span className="success-icon">
          <Check aria-hidden="true" />
        </span>
        <p className="eyebrow">REQUEST RECEIVED</p>
        <h3>Thanks. Your request is in.</h3>
        <p>
          Keep this reference for your records: <strong>{reference}</strong>
        </p>
        <div className="success-actions">
          <a className="button button-navy" href={BUSINESS.phoneHref}>
            <Phone aria-hidden="true" size={18} /> Call {BUSINESS.phoneDisplay}
          </a>
          <button className="text-button" type="button" onClick={reset}>
            <RotateCcw aria-hidden="true" size={17} /> Send another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="request-form" onSubmit={submit}>
      <div className="form-grid two-columns">
        <div className="field">
          <label htmlFor="request-name">
            Name <span>*</span>
          </label>
          <input
            id="request-name"
            autoComplete="name"
            required
            minLength={2}
            maxLength={100}
            value={fields.name}
            onChange={event => update("name", event.target.value)}
            placeholder="Your name"
          />
        </div>
        <div className="field">
          <label htmlFor="request-phone">
            Phone <span>*</span>
          </label>
          <input
            id="request-phone"
            type="tel"
            autoComplete="tel"
            required
            minLength={7}
            maxLength={30}
            pattern="[0-9+()\-\s.]+"
            value={fields.phone}
            onChange={event => update("phone", event.target.value)}
            placeholder="Best number to reach you"
          />
        </div>
      </div>
      <div className="form-grid two-columns">
        <div className="field">
          <label htmlFor="request-email">
            Email <small>Optional</small>
          </label>
          <input
            id="request-email"
            type="email"
            autoComplete="email"
            maxLength={320}
            value={fields.email}
            onChange={event => update("email", event.target.value)}
            placeholder="you@example.com"
          />
        </div>
        <div className="field">
          <label htmlFor="request-zip">
            Vehicle ZIP <span>*</span>
          </label>
          <input
            id="request-zip"
            inputMode="numeric"
            autoComplete="postal-code"
            required
            pattern="[0-9]{5}"
            maxLength={5}
            value={fields.zipCode}
            onChange={event => update("zipCode", event.target.value)}
            placeholder="33186"
          />
        </div>
      </div>
      <fieldset className="service-choice">
        <legend>
          What do you need? <span>*</span>
        </legend>
        <div>
          {(
            [
              ["towing", "Towing service"],
              ["mechanic", "Mechanic service"],
              ["not-sure", "Not sure yet"],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className={selectedService === value ? "selected" : ""}
            >
              <input
                type="radio"
                name="service"
                value={value}
                checked={selectedService === value}
                onChange={() => onServiceChange(value)}
                required
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="field">
        <label htmlFor="request-vehicle">
          Year / make / model <small>Optional</small>
        </label>
        <input
          id="request-vehicle"
          maxLength={120}
          value={fields.vehicle}
          onChange={event => update("vehicle", event.target.value)}
          placeholder="For example: 2018 Honda Accord"
        />
      </div>
      <div className="field">
        <label htmlFor="request-details">
          Tell us what’s happening <span>*</span>
        </label>
        <textarea
          id="request-details"
          required
          minLength={10}
          maxLength={2000}
          rows={5}
          value={fields.details}
          onChange={event => update("details", event.target.value)}
          placeholder="Share the vehicle location and what you’re experiencing."
        />
      </div>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="request-website">Leave this field empty</label>
        <input
          id="request-website"
          tabIndex={-1}
          autoComplete="off"
          value={fields.website}
          onChange={event => update("website", event.target.value)}
        />
      </div>
      {createRequest.isError && (
        <div className="form-error" role="alert">
          <p>
            We couldn’t send your request. Please try again or call us directly.
          </p>
          <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a>
        </div>
      )}
      <button
        className="button button-orange submit-request"
        type="submit"
        disabled={createRequest.isPending}
      >
        {createRequest.isPending ? (
          <>
            <LoaderCircle className="spinner" aria-hidden="true" /> Sending
            request…
          </>
        ) : (
          <>
            Send service request <ArrowRight aria-hidden="true" />
          </>
        )}
      </button>
      <p className="form-note">
        Submitting this form does not confirm an appointment or service
        availability.
      </p>
    </form>
  );
}
