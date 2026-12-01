(function () {
  var nav = document.getElementById("site-nav");
  var toggle = document.querySelector(".nav-toggle");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
    nav.addEventListener("click", function (event) {
      if (!event.target.closest("a") || !nav.classList.contains("is-open")) return;
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
    document.addEventListener("click", function (event) {
      if (!nav.classList.contains("is-open") || nav.contains(event.target) || toggle.contains(event.target)) return;
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  }

  var path = location.pathname;
  var marks = [
    ["/products/", "/products/"],
    ["/applications/", "/applications/"],
    ["/industries/", "/industries/"],
    ["/about/", "/about/"],
    ["/faq/", "/faq/"]
  ];
  marks.forEach(function (pair) {
    if (path.indexOf(pair[0]) === 0) {
      var link = document.querySelector('#site-nav a[href="' + pair[1] + '"]');
      if (link) link.setAttribute("aria-current", "page");
    }
  });
  if (path === "/quote/" || path === "/quote/index.html") {
    document.querySelectorAll('a.btn-quote').forEach(function (link) {
      link.setAttribute("aria-current", "page");
    });
  }

  var form = document.getElementById("quote-form");
  if (!form) return;

  var params = new URLSearchParams(location.search);
  var need = params.get("need");
  if (need && /^[a-z0-9-]+$/.test(need)) {
    var option = form.querySelector('option[data-slug="' + need + '"]');
    if (option) option.selected = true;
  }

  var errorBox = document.getElementById("form-error");
  function showError(message) {
    if (!errorBox) return;
    errorBox.textContent = message;
    errorBox.classList.add("is-on");
  }

  form.addEventListener("submit", function (event) {
    if (form.dataset.fallback === "1") return;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    event.preventDefault();
    var contact = form.querySelector('[name="email_or_whatsapp"]');
    var reply = form.querySelector('[name="_replyto"]');
    if (reply && contact && contact.value.indexOf("@") !== -1) {
      reply.value = contact.value.trim();
    }
    var subject = form.querySelector('[name="_subject"]');
    var needField = form.querySelector('[name="need"]');
    if (subject && needField && needField.value) {
      subject.value = "Yucore quote inquiry: " + needField.value;
    }
    var source = form.querySelector('[name="source_page"]');
    if (source) source.value = document.referrer || location.href;
    var button = form.querySelector('[type="submit"]');
    var label = button ? button.textContent : "";
    if (button) {
      button.disabled = true;
      button.textContent = "Sending…";
    }
    var action = form.getAttribute("action") || "";
    var ajax = action.replace("://formsubmit.co/", "://formsubmit.co/ajax/");
    fetch(ajax, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    }).then(function (response) {
      return response.json().catch(function () { return {}; }).then(function (data) {
        var ok = response.ok && (data.success === true || data.success === "true");
        if (ok) {
          location.href = "/quote/thanks/";
          return;
        }
        var raw = (data && data.message) ? String(data.message) : "";
        if (raw.toLowerCase().indexOf("activat") !== -1) {
          showError("The on-site form is not delivering to the company mailbox yet. Send this inquiry on WhatsApp or by email so it still reaches Ms. Summer.");
        } else {
          showError("The form service did not accept the inquiry. Send it on WhatsApp or by email and it will still reach Ms. Summer.");
        }
        if (button) {
          button.disabled = false;
          button.textContent = label;
        }
      });
    }).catch(function () {
      form.dataset.fallback = "1";
      form.submit();
    });
  });
})();
