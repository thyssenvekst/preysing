/* Relocation Preysing – Verhalten ohne Bibliotheken, ohne Tracking */
(function () {
  "use strict";
  var d = document;
  d.documentElement.classList.add("js");

  /* Kopfzeile: Linie nach dem Scrollen */
  var hdr = d.querySelector(".hdr");
  if (hdr) {
    var onScroll = function () { hdr.classList.toggle("is-scrolled", window.scrollY > 8); };
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* Untermenüs (Desktop) */
  var btns = d.querySelectorAll(".nav__btn");
  function closeAll(except) {
    btns.forEach(function (b) {
      if (b === except) return;
      b.setAttribute("aria-expanded", "false");
      var p = d.getElementById(b.getAttribute("aria-controls")); if (p) p.classList.remove("is-open");
    });
  }
  btns.forEach(function (b) {
    b.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = b.getAttribute("aria-expanded") === "true";
      closeAll(b);
      b.setAttribute("aria-expanded", String(!open));
      d.getElementById(b.getAttribute("aria-controls")).classList.toggle("is-open", !open);
    });
  });
  d.addEventListener("click", function (e) { if (!e.target.closest(".nav__item")) closeAll(); });
  d.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var openBtn = d.querySelector('.nav__btn[aria-expanded="true"]');
    closeAll(); if (openBtn) openBtn.focus();
    if (mbtn && mbtn.getAttribute("aria-expanded") === "true") { toggleMenu(false); mbtn.focus(); }
  });

  /* Vollbild-Menü (Mobil) */
  var mbtn = d.querySelector(".menu-btn"), mnav = d.getElementById("mnav");
  function toggleMenu(open) {
    mbtn.setAttribute("aria-expanded", String(open));
    mbtn.querySelector(".t").textContent = open ? "Schließen" : "Menü";
    mnav.classList.toggle("is-open", open);
    d.body.classList.toggle("menu-open", open);
  }
  if (mbtn && mnav) mbtn.addEventListener("click", function () { toggleMenu(mbtn.getAttribute("aria-expanded") !== "true"); });

  /* Filter (Angebote, Referenzen) */
  d.querySelectorAll("[data-filter-group]").forEach(function (group) {
    var target = d.getElementById(group.getAttribute("data-filter-group"));
    var status = d.getElementById(group.getAttribute("data-status"));
    var chips = group.querySelectorAll(".chip");
    function apply(val) {
      var n = 0;
      target.querySelectorAll("[data-kind]").forEach(function (el) {
        var show = val === "alle" || el.getAttribute("data-kind").split(" ").indexOf(val) > -1;
        el.hidden = !show; if (show) n++;
      });
      chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c.getAttribute("data-value") === val)); });
      if (status) status.textContent = n + (n === 1 ? " Eintrag" : " Einträge");
    }
    chips.forEach(function (c) { c.addEventListener("click", function () { apply(c.getAttribute("data-value")); }); });
  });

  /* Formulare: Prüfung + E-Mail im eigenen Mailprogramm vorbereiten (kein Server-Versand) */
  function fieldWrap(el) { return el.closest(".field") || el.closest(".check") || el.parentNode; }
  function setErr(el, msg) {
    var w = fieldWrap(el), e = w.querySelector(".err");
    if (!e) { e = d.createElement("p"); e.className = "err"; e.id = (el.id || el.name) + "-err"; w.appendChild(e); }
    e.textContent = msg || "";
    w.classList.toggle("has-error", !!msg);
    if (msg) { el.setAttribute("aria-invalid", "true"); el.setAttribute("aria-describedby", e.id); }
    else { el.removeAttribute("aria-invalid"); }
  }
  function validate(scope) {
    var first = null;
    scope.querySelectorAll("[required]").forEach(function (el) {
      var msg = "";
      if (el.type === "checkbox" && !el.checked) msg = el.getAttribute("data-msg") || "Bitte bestätigen.";
      else if (el.type !== "checkbox" && !el.value.trim()) msg = el.getAttribute("data-msg") || "Bitte ausfüllen.";
      else if (el.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim())) msg = "Bitte eine gültige E-Mail-Adresse angeben.";
      setErr(el, msg);
      if (msg && !first) first = el;
    });
    scope.querySelectorAll("[data-need-one]").forEach(function (fs) {
      var ok = fs.querySelector("input:checked");
      var e = fs.querySelector(".err");
      e.textContent = ok ? "" : fs.getAttribute("data-need-one");
      if (!ok && !first) first = fs.querySelector("input");
    });
    if (first) first.focus();
    return !first;
  }
  function collect(form) {
    var lines = [];
    form.querySelectorAll("[data-q]").forEach(function (el) {
      var v;
      if (el.matches("fieldset")) {
        v = Array.prototype.map.call(el.querySelectorAll("input:checked"), function (i) { return i.value; }).join(", ");
      } else if (el.type === "checkbox") { v = el.checked ? "ja" : ""; }
      else v = el.value.trim();
      if (v) lines.push(el.getAttribute("data-q") + ": " + v);
    });
    return lines.join("\n");
  }
  d.querySelectorAll("form[data-mailto]").forEach(function (form) {
    var status = form.querySelector(".form-status");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate(form)) return;
      var subj = form.getAttribute("data-subject") || "Anfrage über die Website";
      var sel = form.querySelector("[data-subject-from]");
      if (sel && sel.value) subj += " – " + sel.value;
      var href = "mailto:" + form.getAttribute("data-mailto") + "?subject=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent(collect(form) + "\n");
      window.location.href = href;
      if (status) status.textContent = "Ihr E-Mail-Programm öffnet sich mit der fertigen Nachricht. Bitte dort absenden. Falls sich nichts öffnet: info@relo-muc.de";
    });
    form.querySelectorAll("input,textarea,select").forEach(function (el) {
      el.addEventListener("input", function () { if (fieldWrap(el).classList.contains("has-error")) setErr(el, ""); });
    });
  });

  /* Anliegen per ?anliegen= vorbelegen */
  var q = new URLSearchParams(location.search).get("anliegen");
  var anl = d.getElementById("anliegen");
  if (q && anl) { Array.prototype.forEach.call(anl.options, function (o) { if (o.value.toLowerCase().indexOf(q.toLowerCase()) === 0) anl.value = o.value; }); }

  /* Suchauftrag: vier Schritte wie bisher */
  var wiz = d.querySelector("[data-wizard]");
  if (wiz) {
    var steps = wiz.querySelectorAll(".wizard__step"), bar = wiz.querySelectorAll(".wizard__bar li"), now = 0;
    var live = wiz.querySelector(".wizard__live");
    function show(i, init) {
      now = i;
      steps.forEach(function (s, k) { s.hidden = k !== i; });
      bar.forEach(function (b, k) { b.className = k < i ? "is-done" : (k === i ? "is-now" : ""); if (k === i) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
      if (live) live.textContent = "Schritt " + (i + 1) + " von " + steps.length;
      if (init) return;
      var h = steps[i].querySelector("h3"); if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
      wiz.scrollIntoView({ block: "start", behavior: "smooth" });
    }
    wiz.querySelectorAll("[data-next]").forEach(function (b) { b.addEventListener("click", function () { if (validate(steps[now])) show(now + 1); }); });
    wiz.querySelectorAll("[data-prev]").forEach(function (b) { b.addEventListener("click", function () { show(now - 1); }); });
    show(0, true);
  }

  /* Selbstauskunft: drucken / als PDF sichern */
  d.querySelectorAll("[data-print]").forEach(function (b) { b.addEventListener("click", function () { window.print(); }); });
})();
