/* CLTAP site script: mobile menu, scroll reveal, enrol form. */
(function () {
  document.documentElement.classList.remove("no-js");

  /* Mobile menu */
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".menu-toggle");
  if (header && toggle) {
    toggle.addEventListener("click", function () {
      var open = header.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    header.querySelectorAll(".nav-links a").forEach(function (a) {
      a.addEventListener("click", function () {
        header.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Deeper header shadow once the page scrolls */
  if (header) {
    var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 10); };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }

  /* Reveal on scroll */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  /* Year in footer */
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* Enrol form */
  var form = document.getElementById("enrol-form");
  if (!form) return;

  var msg = form.querySelector("#interest");
  var counter = form.querySelector("[data-counter]");
  if (msg && counter) {
    var update = function () { counter.textContent = msg.value.length + " / " + msg.maxLength; };
    msg.addEventListener("input", update); update();
  }

  var status = document.getElementById("form-status");
  function show(type, text) {
    status.className = "form-status show " + type;
    status.textContent = text;
  }

  function validate() {
    var ok = true;
    form.querySelectorAll("[required], input[type=url]").forEach(function (input) {
      var field = input.closest(".field");
      var valid = input.checkValidity();
      field.classList.toggle("invalid", !valid);
      if (!valid) ok = false;
    });
    return ok;
  }

  form.querySelectorAll("input, select, textarea").forEach(function (input) {
    input.addEventListener("input", function () {
      var field = input.closest(".field");
      if (field.classList.contains("invalid") && input.checkValidity()) field.classList.remove("invalid");
    });
  });

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    if (!validate()) {
      show("err", "Please check the highlighted fields.");
      var first = form.querySelector(".invalid input, .invalid select, .invalid textarea");
      if (first) first.focus();
      return;
    }

    var data = new FormData(form);
    var endpoint = form.getAttribute("data-endpoint");

    /* With a form service set in data-endpoint (e.g. Formspree), send it there. */
    if (endpoint) {
      var btn = form.querySelector("button[type=submit]");
      btn.disabled = true;
      fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
        .then(function (r) {
          if (!r.ok) throw new Error();
          form.reset(); if (counter) counter.textContent = "0 / " + msg.maxLength;
          show("ok", "Thank you — your expression of interest has been received. We will be in touch soon.");
        })
        .catch(function () { show("err", "Sorry, something went wrong. Please email us at info@cltap.cy."); })
        .finally(function () { btn.disabled = false; });
      return;
    }

    /* Otherwise, open the visitor's email app with the details filled in. */
    var body =
      "Name: " + data.get("name") + "\n" +
      "Email: " + data.get("email") + "\n" +
      "Current stage: " + (data.get("stage") || "—") + "\n" +
      "LinkedIn: " + (data.get("linkedin") || "—") + "\n\n" +
      "Why I am interested in CLTAP:\n" + (data.get("interest") || "—");
    window.location.href = "mailto:info@cltap.cy?subject=" +
      encodeURIComponent("CLTAP expression of interest — " + data.get("name")) +
      "&body=" + encodeURIComponent(body);
    show("ok", "Your email app should now open with your details filled in. Press send to complete your expression of interest.");
  });
})();
