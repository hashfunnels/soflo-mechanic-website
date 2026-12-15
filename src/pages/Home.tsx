import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ClipboardList,
  MapPin,
  MessageSquareText,
  Phone,
  Wrench,
} from "lucide-react";
import Header from "@/components/Header";
import ServiceArea from "@/components/ServiceArea";
import ServiceRequestForm from "@/components/ServiceRequestForm";
import { BUSINESS, SERVICE_ZIPS, type ServiceType } from "@/data/business";
import { LOGO_DATA_URI } from "@/data/logo";

export default function Home() {
  const [selectedService, setSelectedService] =
    useState<ServiceType>("not-sure");

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8%", threshold: 0.08 }
    );
    elements.forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const requestService = (service: ServiceType) => {
    setSelectedService(service);
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    document.getElementById("contact")?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <div id="top">
      <Header />
      <main>
        <section className="hero" aria-labelledby="hero-title">
          <img
            className="hero-image"
            src="https://kimi-web-img.kimi.ai/img/images.unsplash.com/0a890dd579d3da8c0ce8b2f13737dc5be8e5e10c"
            alt="Vehicle with its hood open inside an auto repair workshop"
            width="1800"
            height="1200"
            fetchPriority="high"
          />
          <div className="hero-shade" />
          <div className="hero-content section-shell">
            <div className="hero-copy">
              <p className="eyebrow light">MIAMI TOWING & MECHANIC SERVICE</p>
              <h1 id="hero-title">
                When your car
                <br />
                stops, <em>we start.</em>
              </h1>
              <p className="hero-intro">
                Tell us where your vehicle is and what’s happening. SOFLO
                MECHANIC handles towing and mechanic service inquiries across
                our confirmed Miami-area ZIP codes.
              </p>
              <div className="hero-actions">
                <a className="button button-orange" href="#contact">
                  Request service <ArrowRight aria-hidden="true" />
                </a>
                <a className="button button-ghost" href={BUSINESS.phoneHref}>
                  <Phone aria-hidden="true" size={19} /> {BUSINESS.phoneDisplay}
                </a>
              </div>
            </div>
            <div className="hero-bottom">
              <a href={BUSINESS.mapsHref} target="_blank" rel="noreferrer">
                <MapPin aria-hidden="true" />
                <span>
                  <small>BASED IN MIAMI</small>
                  {BUSINESS.address}
                </span>
                <ArrowUpRight aria-hidden="true" />
              </a>
              <div className="hero-coverage">
                <strong>{SERVICE_ZIPS.length}</strong>
                <span>
                  confirmed
                  <br />
                  service ZIPs
                </span>
              </div>
            </div>
          </div>
          <a
            className="hero-scroll"
            href="#services"
            aria-label="Scroll to services"
          >
            <ArrowDown aria-hidden="true" />
          </a>
        </section>

        <section id="services" className="services section-pad">
          <div className="section-shell">
            <div className="section-heading reveal">
              <div>
                <p className="eyebrow">TWO WAYS TO START</p>
                <h2>Get the right kind of help.</h2>
              </div>
              <p>
                Choose the service that best fits your situation. Not sure? Send
                the details and start the conversation.
              </p>
            </div>
            <div className="service-grid">
              <button
                className="service-card towing-card reveal"
                type="button"
                onClick={() => requestService("towing")}
              >
                <img
                  src="https://kimi-web-img.kimi.ai/img/images.unsplash.com/3b6dd0049b64d3e4777b6bdcb01d696d8156f6ba"
                  alt="Tow truck transporting a vehicle on the road"
                  width="1080"
                  height="449"
                  loading="lazy"
                />
                <span className="service-overlay" />
                <span className="service-card-top">
                  <span>01</span>
                  <ArrowUpRight aria-hidden="true" />
                </span>
                <span className="service-card-copy">
                  <small>VEHICLE TRANSPORT</small>
                  <span className="flip-title">
                    <span>Towing service</span>
                    <span>Request towing</span>
                  </span>
                  <span className="service-description">
                    Tell us the vehicle location, destination if known, and what
                    happened.
                  </span>
                </span>
              </button>
              <button
                className="service-card mechanic-card reveal"
                type="button"
                onClick={() => requestService("mechanic")}
              >
                <img
                  src="https://kimi-web-img.kimi.ai/img/images.unsplash.com/3c6f774281811d778f96708c7d814eaa2c43140e"
                  alt="Vehicle being serviced in a mechanic workshop"
                  width="1400"
                  height="933"
                  loading="lazy"
                />
                <span className="service-overlay" />
                <span className="service-card-top">
                  <span>02</span>
                  <Wrench aria-hidden="true" />
                </span>
                <span className="service-card-copy">
                  <small>VEHICLE CARE</small>
                  <span className="flip-title">
                    <span>Mechanic service</span>
                    <span>Request mechanic</span>
                  </span>
                  <span className="service-description">
                    Share your vehicle details and the issue you’re
                    experiencing.
                  </span>
                </span>
              </button>
            </div>
            <p className="service-note reveal">
              Specific repair and towing capabilities are confirmed when we
              discuss your request.
            </p>
          </div>
        </section>

        <section className="process section-pad">
          <div className="section-shell">
            <div className="process-heading reveal">
              <p className="eyebrow">A CLEAR FIRST STEP</p>
              <h2>
                From vehicle trouble
                <br />
                to a real conversation.
              </h2>
            </div>
            <div className="process-grid">
              <article className="reveal">
                <span className="process-number">01</span>
                <MapPin aria-hidden="true" />
                <h3>Share your location</h3>
                <p>Check your ZIP and tell us where the vehicle is.</p>
              </article>
              <article className="reveal">
                <span className="process-number">02</span>
                <MessageSquareText aria-hidden="true" />
                <h3>Describe the situation</h3>
                <p>Add the vehicle and a few details about what’s going on.</p>
              </article>
              <article className="reveal">
                <span className="process-number">03</span>
                <Phone aria-hidden="true" />
                <h3>Confirm the next step</h3>
                <p>
                  Your request gives us the information needed to follow up.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="about" className="about section-pad">
          <div className="section-shell about-grid">
            <div className="about-statement reveal">
              <p className="eyebrow">LOCAL. DIRECT. PRACTICAL.</p>
              <h2>
                A Miami auto service business built around your next step.
              </h2>
            </div>
            <div className="about-copy reveal">
              <p>
                SOFLO MECHANIC is an automotive services business offering
                towing and mechanic service inquiries in the Miami area. Our
                website keeps the first step simple: call directly or send the
                vehicle details through one straightforward form.
              </p>
              <ul className="about-facts">
                <li>
                  <Check aria-hidden="true" />
                  <span>
                    <small>CALL DIRECTLY</small>
                    <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a>
                  </span>
                </li>
                <li>
                  <MapPin aria-hidden="true" />
                  <span>
                    <small>VISIT OR LOCATE US</small>
                    <a
                      href={BUSINESS.mapsHref}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {BUSINESS.address}
                      <ArrowUpRight aria-hidden="true" size={17} />
                    </a>
                  </span>
                </li>
                <li>
                  <ClipboardList aria-hidden="true" />
                  <span>
                    <small>CONFIRMED CATEGORIES</small>Towing Service & Mechanic
                    Service
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <ServiceArea />

        <section id="contact" className="contact section-pad">
          <div className="section-shell contact-grid">
            <div className="contact-copy reveal">
              <p className="eyebrow">START YOUR REQUEST</p>
              <h2>Let’s talk about your vehicle.</h2>
              <p>
                Send the basics below. For a direct conversation, call us
                instead.
              </p>
              <a className="contact-phone" href={BUSINESS.phoneHref}>
                <Phone aria-hidden="true" />
                <span>
                  <small>CALL SOFLO MECHANIC</small>
                  {BUSINESS.phoneDisplay}
                </span>
              </a>
              <div className="contact-address">
                <MapPin aria-hidden="true" />
                <span>{BUSINESS.address}</span>
              </div>
            </div>
            <div className="form-panel reveal">
              <ServiceRequestForm
                selectedService={selectedService}
                onServiceChange={setSelectedService}
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-shell footer-main">
          <a className="footer-brand" href="#top">
            <img src={LOGO_DATA_URI} alt="" width="64" height="64" />
            <span>
              {BUSINESS.name}
              <small>{BUSINESS.descriptor}</small>
            </span>
          </a>
          <p>
            Towing and mechanic service inquiries for our confirmed Miami-area
            coverage.
          </p>
          <a className="footer-call" href={BUSINESS.phoneHref}>
            <Phone aria-hidden="true" />
            {BUSINESS.phoneDisplay}
          </a>
        </div>
        <div className="section-shell footer-bottom">
          <span>© {new Date().getFullYear()} SOFLO MECHANIC</span>
          <a href={BUSINESS.mapsHref} target="_blank" rel="noreferrer">
            Miami, Florida <ArrowUpRight aria-hidden="true" size={15} />
          </a>
        </div>
      </footer>

      <div className="mobile-action-bar" aria-label="Quick contact actions">
        <a href={BUSINESS.phoneHref}>
          <Phone aria-hidden="true" /> Call now
        </a>
        <a href="#contact">
          Request service <ArrowRight aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
