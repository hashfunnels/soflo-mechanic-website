(() => {
  if (typeof window.SOFLO_LOGO === "string") {
    document.querySelectorAll("img[data-soflo-logo]").forEach(image => {
      image.src = window.SOFLO_LOGO;
    });
    const favicon = document.createElement("link");
    favicon.rel = "icon";
    favicon.type = "image/webp";
    favicon.href = window.SOFLO_LOGO;
    document.head.appendChild(favicon);
  }

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  const menu = document.getElementById("mobile-menu");
  const trigger = document.querySelector(".menu-trigger");
  const closeButton = menu?.querySelector(".menu-close");
  let previousOverflow = "";

  const closeMenu = (restoreFocus = true) => {
    if (!menu || !trigger) return;
    menu.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = previousOverflow;
    if (restoreFocus) trigger.focus();
  };

  const openMenu = () => {
    if (!menu || !trigger || !closeButton) return;
    previousOverflow = document.body.style.overflow;
    menu.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    closeButton.focus();
  };

  trigger?.addEventListener("click", openMenu);
  closeButton?.addEventListener("click", () => closeMenu());
  menu?.querySelectorAll(".mobile-nav a").forEach((link) => {
    link.addEventListener("click", () => closeMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (!menu || menu.hidden) return;
    if (event.key === "Escape") {
      closeMenu();
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = Array.from(
      menu.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  });

  const zipForm = document.querySelector(".zip-form");
  const zipInput = document.getElementById("zip-check");
  const zipResult = document.getElementById("zip-result");
  const serviceZips = new Set([
    "33193",
    "33183",
    "33173",
    "33186",
    "33176",
    "33156",
    "33177",
    "33157",
    "33189",
    "33190",
    "33170",
    "33031",
    "33032",
    "33030",
    "33039",
    "33033",
    "33035",
  ]);

  zipForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!(zipInput instanceof HTMLInputElement) || !zipResult) return;
    const zip = zipInput.value.trim();
    if (!/^\d{5}$/.test(zip)) {
      zipResult.innerHTML =
        '<p class="zip-invalid">Enter a valid five-digit ZIP code.</p>';
      return;
    }
    if (serviceZips.has(zip)) {
      zipResult.innerHTML = `<p class="zip-confirmed"><span><strong>Yes, ${zip} is in our confirmed coverage area.</strong><a href="#contact">Continue to your service request</a></span></p>`;
      return;
    }
    zipResult.innerHTML = `<p><span>${zip} is not on our confirmed list. Call us and we’ll help you confirm the next step.<a href="tel:+13055277233">305-527-7233</a></span></p>`;
  });

  const updateServiceChoice = (service) => {
    document.querySelectorAll('input[name="service"]').forEach((radio) => {
      if (!(radio instanceof HTMLInputElement)) return;
      radio.checked = radio.value === service;
      radio.closest("label")?.classList.toggle("selected", radio.checked);
    });
  };

  const selectService = (service) => {
    updateServiceChoice(service);
    scrollToContact();
  };

  document
    .querySelector(".towing-card")
    ?.addEventListener("click", () => selectService("towing"));
  document
    .querySelector(".mechanic-card")
    ?.addEventListener("click", () => selectService("mechanic"));
  document.querySelectorAll('input[name="service"]').forEach((radio) => {
    radio.addEventListener("change", () => updateServiceChoice(radio.value));
  });

  const formPanel = document.querySelector(".form-panel");
  const originalForm = formPanel?.innerHTML;

  const bindRequestForm = () => {
    const form = formPanel?.querySelector(".request-form");
    if (!(form instanceof HTMLFormElement)) return;
    updateServiceChoice(
      form.querySelector('input[name="service"]:checked')?.value || "not-sure",
    );
    form.querySelectorAll('input[name="service"]').forEach((radio) => {
      radio.addEventListener("change", () => updateServiceChoice(radio.value));
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const submitButton = form.querySelector(".submit-request");
      const value = (id) => form.querySelector(`#${id}`)?.value || "";
      const payload = {
        name: value("request-name"),
        phone: value("request-phone"),
        email: value("request-email").trim() || undefined,
        service:
          form.querySelector('input[name="service"]:checked')?.value ||
          "not-sure",
        zipCode: value("request-zip"),
        vehicle: value("request-vehicle").trim() || undefined,
        details: value("request-details"),
        website: value("request-website") || undefined,
      };

      form.querySelector(".form-error")?.remove();
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Sending request…";
      }

      try {
        const response = await fetch("/api/trpc/serviceRequests.create", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ json: payload }),
        });
        const data = await response.json().catch(() => null);
        const reference = data?.result?.data?.json?.reference;
        if (!response.ok || !reference || !formPanel)
          throw new Error("Request failed");

        formPanel.innerHTML = `<div class="form-success" role="status"><span class="success-icon" aria-hidden="true">OK</span><p class="eyebrow">REQUEST RECEIVED</p><h3>Thanks. Your request is in.</h3><p>Keep this reference for your records: <strong></strong></p><div class="success-actions"><a class="button button-navy" href="tel:+13055277233">Call 305-527-7233</a><button class="text-button" type="button">Send another request</button></div></div>`;
        formPanel.querySelector(".form-success strong").textContent = reference;
        formPanel
          .querySelector(".text-button")
          ?.addEventListener("click", () => {
            if (!originalForm) return;
            formPanel.innerHTML = originalForm;
            bindRequestForm();
          });
      } catch {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = "Send service request";
        }
        const error = document.createElement("div");
        error.className = "form-error";
        error.setAttribute("role", "alert");
        error.innerHTML =
          '<p>We couldn’t send your request. Please try again or call us directly.</p><a href="tel:+13055277233">305-527-7233</a>';
        submitButton?.before(error);
      }
    });
  };

  bindRequestForm();

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8%", threshold: 0.08 },
    );
    document
      .querySelectorAll(".reveal")
      .forEach((element) => observer.observe(element));
  } else {
    document
      .querySelectorAll(".reveal")
      .forEach((element) => element.classList.add("revealed"));
  }
})();
