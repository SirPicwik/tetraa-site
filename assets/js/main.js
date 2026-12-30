(function () {
  // Passez à false juste avant la mise en ligne officielle (une fois les [À COMPLÉTER] remplacés)
  const SHOW_DRAFT_BANNER = true;

  // Renseignez votre endpoint Formspree / Web3Forms / Google Apps Script ici pour activer l'envoi réel
  // Exemple Formspree : "https://formspree.io/f/xxxxxxxx"
  const FORM_ENDPOINT = "";

  // Bannière V1 Maquette
  const banner = document.querySelector("[data-draft-banner]");
  if (banner && SHOW_DRAFT_BANNER) banner.hidden = false;

  // Menu mobile
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  // Filtre catalogue de formations
  const filterBtns = document.querySelectorAll("[data-filter]");
  const filterCards = document.querySelectorAll("[data-category]");
  if (filterBtns.length && filterCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-filter");
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        filterCards.forEach((card) => {
          const cats = (card.getAttribute("data-category") || "").split(" ");
          card.hidden = val !== "all" && !cats.includes(val);
        });
      });
    });
  }

  // Filtre tableau calendrier des sessions
  const cityFilter = document.querySelector("#filter-city");
  const courseFilter = document.querySelector("#filter-course");
  const sessionRows = document.querySelectorAll("tr[data-session-course]");
  function filterSessions() {
    if (!sessionRows.length) return;
    const c = cityFilter ? cityFilter.value : "all";
    const f = courseFilter ? courseFilter.value : "all";
    sessionRows.forEach((row) => {
      const matchCity = c === "all" || row.getAttribute("data-session-city") === c;
      const matchCourse = f === "all" || row.getAttribute("data-session-course") === f;
      row.hidden = !(matchCity && matchCourse);
    });
  }
  if (cityFilter) cityFilter.addEventListener("change", filterSessions);
  if (courseFilter) courseFilter.addEventListener("change", filterSessions);

  // Pré-remplissage automatique du formulaire (informations.html?mode=...&formation=...&session=...)
  const params = new URLSearchParams(window.location.search);
  const modeField = document.querySelector("#contact-mode");
  const courseField = document.querySelector("#contact-formation");
  const sessionField = document.querySelector("#contact-session");
  if (modeField && params.get("mode")) {
    const val = params.get("mode");
    if ([...modeField.options].some((o) => o.value === val)) modeField.value = val;
  }
  if (courseField && params.get("formation")) {
    const val = params.get("formation");
    if ([...courseField.options].some((o) => o.value === val)) courseField.value = val;
  }
  if (sessionField && params.get("session")) {
    sessionField.value = params.get("session");
  }

  // Gestion formulaires statiques (contact / intra / pré-inscription)
  document.querySelectorAll("form[data-tetraa-form]").forEach((form) => {
    const status = form.querySelector(".form-status");
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      if (!FORM_ENDPOINT) {
        if (status) {
          status.hidden = false;
          status.className = "form-status ok";
          status.textContent = "Mode V1 (démonstration) : votre message est bien formaté. Branchez FORM_ENDPOINT (Formspree, Web3Forms ou Google Apps Script) dans assets/js/main.js pour activer l'envoi vers contact@tetraa.fr.";
        }
        return;
      }
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" }
        });
        if (res.ok) {
          if (status) {
            status.hidden = false;
            status.className = "form-status ok";
            status.textContent = "Merci ! Votre demande a bien été envoyée. Notre équipe vous répondra rapidement.";
          }
          form.reset();
        } else {
          throw new Error("HTTP " + res.status);
        }
      } catch (err) {
        if (status) {
          status.hidden = false;
          status.className = "form-status err";
          status.textContent = "Envoi impossible pour le moment. Contactez-nous directement au 06.18.96.41.34 ou par email à contact@tetraa.fr.";
        }
      }
    });
  });
})();
