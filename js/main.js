(function () {
  if (document.querySelector(".mail-float")) return;
  var address = "summer@yucore.ltd";
  var wrap = document.createElement("div");
  wrap.className = "mail-float-wrap";

  var panel = document.createElement("div");
  panel.className = "mail-float-panel";
  panel.id = "mail-float-panel";
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Email address");

  var addressEl = document.createElement("span");
  addressEl.className = "mail-float-address";
  addressEl.textContent = address;

  var copyBtn = document.createElement("button");
  copyBtn.type = "button";
  copyBtn.className = "mail-float-copy";
  copyBtn.textContent = "Copy";

  var status = document.createElement("span");
  status.className = "mail-float-status";
  status.setAttribute("aria-live", "polite");

  panel.appendChild(addressEl);
  panel.appendChild(copyBtn);
  panel.appendChild(status);

  var button = document.createElement("button");
  button.type = "button";
  button.className = "mail-float";
  button.setAttribute("aria-label", "Email");
  button.setAttribute("aria-expanded", "false");
  button.setAttribute("aria-controls", "mail-float-panel");
  button.setAttribute("aria-haspopup", "dialog");
  button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3.25" y="5.5" width="17.5" height="13" rx="0.4" fill="none" stroke="#ffffff" stroke-width="3.6"/><path d="M3.6 6.35 12 12.7 20.4 6.35" fill="none" stroke="#ffffff" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/><rect x="3.25" y="5.5" width="17.5" height="13" rx="0.4" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M3.6 6.35 12 12.7 20.4 6.35" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/></svg>';

  wrap.appendChild(panel);
  wrap.appendChild(button);
  document.body.appendChild(wrap);

  var copyTimer = 0;

  function isOpen() {
    return !panel.hidden;
  }

  function setOpen(open) {
    panel.hidden = !open;
    button.setAttribute("aria-expanded", open ? "true" : "false");
    if (!open) {
      copyBtn.textContent = "Copy";
      status.textContent = "";
      if (copyTimer) {
        window.clearTimeout(copyTimer);
        copyTimer = 0;
      }
    }
  }

  function showCopied() {
    copyBtn.textContent = "Copied";
    status.textContent = "Copied";
    if (copyTimer) window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(function () {
      copyBtn.textContent = "Copy";
      status.textContent = "";
      copyTimer = 0;
    }, 2000);
  }

  function fallbackCopy() {
    var field = document.createElement("textarea");
    field.value = address;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.left = "-9999px";
    document.body.appendChild(field);
    field.select();
    try {
      if (document.execCommand("copy")) showCopied();
    } catch (e) {}
    document.body.removeChild(field);
  }

  function copyAddress() {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(address).then(showCopied).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  }

  button.addEventListener("click", function (event) {
    event.preventDefault();
    event.stopPropagation();
    setOpen(!isOpen());
  });

  copyBtn.addEventListener("click", function (event) {
    event.preventDefault();
    event.stopPropagation();
    copyAddress();
  });

  panel.addEventListener("click", function (event) {
    event.stopPropagation();
  });

  document.addEventListener("click", function (event) {
    if (!isOpen()) return;
    if (wrap.contains(event.target)) return;
    setOpen(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isOpen()) {
      setOpen(false);
      button.focus();
    }
  });

  var navToggle = document.querySelector(".nav-toggle");
  if (navToggle) {
    navToggle.addEventListener("click", function () {
      setOpen(false);
    });
  }
})();

(function () {
  if (document.querySelector(".wa-float")) return;
  var link = document.createElement("a");
  link.className = "wa-float";
  link.href = "https://wa.me/8615018485957";
  link.rel = "noopener";
  link.setAttribute("aria-label", "Chat on WhatsApp, +86 150 1848 5957");
  link.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12.04 2C6.5 2 2.01 6.48 2.01 12c0 1.77.46 3.45 1.28 4.91L2 22l5.23-1.37A9.96 9.96 0 0 0 12.04 22C17.56 22 22 17.52 22 12S17.56 2 12.04 2zm0 18.15c-1.64 0-3.18-.44-4.51-1.21l-.32-.19-3.1.81.83-3.02-.21-.33A8.12 8.12 0 0 1 3.9 12c0-4.49 3.66-8.14 8.14-8.14 4.49 0 8.14 3.65 8.14 8.14 0 4.48-3.65 8.15-8.14 8.15z"/><path d="M17.47 14.38c-.28-.14-1.64-.81-1.9-.9-.25-.1-.44-.14-.62.14-.18.27-.71.9-.87 1.08-.16.18-.32.2-.6.07-.28-.14-1.17-.43-2.23-1.37-.82-.73-1.38-1.64-1.54-1.92-.16-.27-.02-.42.12-.56.13-.12.28-.32.42-.48.14-.16.18-.27.28-.45.09-.18.05-.34-.02-.48-.07-.14-.62-1.49-.85-2.04-.22-.53-.45-.46-.62-.47h-.53c-.18 0-.48.07-.73.34-.25.27-.96.94-.96 2.3s.98 2.67 1.12 2.85c.14.18 1.93 2.95 4.68 4.14.65.28 1.16.45 1.56.58.65.21 1.25.18 1.72.11.52-.08 1.64-.67 1.87-1.32.23-.65.23-1.2.16-1.32-.07-.11-.25-.18-.53-.32z"/></svg>';
  document.body.appendChild(link);
})();

(function () {
  var nav = document.getElementById("site-nav");
  var toggle = document.querySelector(".nav-toggle");
  if (toggle && nav) {
    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("nav-open", open);
    }
    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("is-open"));
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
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
