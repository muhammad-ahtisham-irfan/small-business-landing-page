// Noor Home Services — sample demo landing page behaviour.
// Vanilla JavaScript only: mobile nav toggle, footer year, demo form handling.

(function () {
  "use strict";

  // Mobile navigation toggle (with aria-expanded kept in sync).
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close the menu after choosing a link on small screens.
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Keep the footer year current.
  var year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  // Demo form: validate in the browser, then show a confirmation.
  // Nothing is sent to a server and nothing is stored.
  var form = document.getElementById("demo-form");
  var status = document.getElementById("form-status");

  if (form && status) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!form.checkValidity()) {
        status.textContent = "Please fill in every field so the demo can continue.";
        form.reportValidity();
        return;
      }

      var name = document.getElementById("name").value.trim();
      status.textContent =
        "Thanks" + (name ? ", " + name : "") +
        " — this is a demo, so your request was not sent anywhere. " +
        "On a live site, this is where the business would receive it.";
      form.reset();
    });
  }
})();
