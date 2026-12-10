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
  }

  var path = location.pathname;
  var marks = [
    ["/products/", "/products/"],
    ["/applications/", "/applications/"],
    ["/industries/", "/industries/"],
    ["/about/", "/about/"],
    ["/faq/", "/faq/"],
    ["/business-scope/", "/business-scope/"]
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
  var modelParam = params.get("model");
  if (modelParam && /^[A-Za-z0-9][A-Za-z0-9 ._-]{0,79}$/.test(modelParam)) {
    var modelInput = form.querySelector('[name="model"]');
    if (modelInput && !modelInput.value) modelInput.value = modelParam;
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
      var modelNow = form.querySelector('[name="model"]');
      var modelBit = modelNow && modelNow.value ? " / " + modelNow.value.trim() : "";
      subject.value = "Yucore quote inquiry: " + needField.value + modelBit;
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

(function () {
  var root = document.querySelector("[data-showcase]");
  if (!root) return;
  var slides = Array.prototype.slice.call(root.querySelectorAll(".showcase-slide"));
  var dots = Array.prototype.slice.call(root.querySelectorAll("[data-dot]"));
  var lineLink = root.querySelector("[data-showcase-line]");
  var slogan = root.querySelector(".showcase-slogan");
  var frame = root.querySelector(".hero-frame");
  var prev = root.querySelector("[data-showcase-prev]");
  var next = root.querySelector("[data-showcase-next]");
  var index = 0;
  var timer = 0;
  var hoverPaused = false;
  var focusPaused = false;
  var pointerDown = false;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var hold = 5500;

  function show(n) {
    var nextIndex = (n + slides.length) % slides.length;
    var prevIndex = index;
    var changed = nextIndex !== prevIndex;
    index = nextIndex;
    slides.forEach(function (slide, i) {
      var on = i === index;
      slide.classList.toggle("is-current", on);
      slide.classList.toggle("is-leaving", changed && !reduce.matches && i === prevIndex && !on);
      if (on) {
        slide.removeAttribute("aria-hidden");
        slide.removeAttribute("inert");
      } else {
        slide.setAttribute("aria-hidden", "true");
        slide.setAttribute("inert", "");
      }
    });
    dots.forEach(function (dot, i) {
      var on = i === index;
      dot.setAttribute("aria-selected", on ? "true" : "false");
      if (on) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
    var current = slides[index];
    var sloganOn = !!(current && current.hasAttribute("data-slogan"));
    if (frame) frame.classList.toggle("is-slogan", sloganOn);
    if (slogan) slogan.setAttribute("aria-hidden", sloganOn ? "false" : "true");
    if (lineLink && current) {
      if (sloganOn) {
        lineLink.textContent = "";
        lineLink.setAttribute("hidden", "");
        lineLink.setAttribute("tabindex", "-1");
      } else {
        lineLink.removeAttribute("hidden");
        lineLink.removeAttribute("tabindex");
        lineLink.textContent = current.getAttribute("data-line") || "";
        lineLink.setAttribute("href", current.getAttribute("href") || "#");
      }
    }
    if (frame && current) {
      frame.setAttribute("data-ink", current.getAttribute("data-ink") || "paper");
      var scrim = current.getAttribute("data-scrim");
      if (scrim) frame.setAttribute("data-scrim", scrim);
      else frame.removeAttribute("data-scrim");
    }
  }

  function stop() {
    if (timer) {
      window.clearInterval(timer);
      timer = 0;
    }
  }

  function start() {
    stop();
    if (reduce.matches || hoverPaused || focusPaused) return;
    timer = window.setInterval(function () {
      show(index + 1);
    }, hold);
  }

  dots.forEach(function (dot, i) {
    dot.addEventListener("click", function () {
      show(i);
      start();
    });
  });
  if (prev) prev.addEventListener("click", function () { show(index - 1); start(); });
  if (next) next.addEventListener("click", function () { show(index + 1); start(); });

  root.addEventListener("mouseenter", function () {
    hoverPaused = true;
    stop();
  });
  root.addEventListener("mouseleave", function () {
    hoverPaused = false;
    start();
  });
  root.addEventListener("pointerdown", function () {
    pointerDown = true;
  });
  root.addEventListener("pointerup", function () {
    window.setTimeout(function () { pointerDown = false; }, 0);
  });
  root.addEventListener("pointercancel", function () {
    pointerDown = false;
  });
  root.addEventListener("focusin", function () {
    if (pointerDown) return;
    focusPaused = true;
    stop();
  });
  root.addEventListener("focusout", function (event) {
    if (root.contains(event.relatedTarget)) return;
    focusPaused = false;
    start();
  });
  root.addEventListener("keydown", function (event) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    var tag = event.target && event.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    event.preventDefault();
    show(index + (event.key === "ArrowRight" ? 1 : -1));
    start();
  });
  if (typeof reduce.addEventListener === "function") {
    reduce.addEventListener("change", function () {
      if (reduce.matches) {
        slides.forEach(function (slide) { slide.classList.remove("is-leaving"); });
        stop();
      } else {
        start();
      }
    });
  }

  show(0);
  start();
})();

(function () {
  var frame = document.querySelector(".home-bridge-frame");
  if (!frame) return;
  var video = frame.querySelector(".home-bridge-video");
  var button = frame.querySelector(".home-bridge-toggle");
  if (!video || !button) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  function paint() {
    var paused = video.paused;
    button.textContent = paused ? "Play" : "Pause";
    button.setAttribute("aria-pressed", paused ? "false" : "true");
  }
  function setPaused(paused) {
    if (paused) video.pause();
    else {
      var pending = video.play();
      if (pending && typeof pending.catch === "function") pending.catch(function () {});
    }
  }
  function applyMotion() {
    if (reduce.matches) {
      video.removeAttribute("autoplay");
      video.pause();
      try { video.currentTime = 0; } catch (e) {}
      paint();
      return;
    }
    video.setAttribute("autoplay", "");
    setPaused(false);
  }

  button.addEventListener("click", function () {
    setPaused(!video.paused);
  });
  video.addEventListener("click", function () {
    setPaused(!video.paused);
  });
  video.addEventListener("play", paint);
  video.addEventListener("pause", paint);
  frame.addEventListener("keydown", function (event) {
    if (event.key !== " " && event.key !== "Enter") return;
    if (event.target === button) return;
    event.preventDefault();
    setPaused(!video.paused);
  });
  if (typeof reduce.addEventListener === "function") {
    reduce.addEventListener("change", applyMotion);
  }
  applyMotion();
})();
