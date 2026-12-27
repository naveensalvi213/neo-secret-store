(() => {
  "use strict";

  const WA_NUMBER = "919358795758";
  const IG_URL = "https://www.instagram.com/neosecret02?jplx=endkYXN6ZHk3M3Fi";
  const BRAND = "Neo Secret";

  const WA_ICON = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.87 11.87 0 0 0 5.73 1.46h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.17-3.44-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.89-9.88 9.89Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z"/></svg>`;
  const IG_ICON = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.22.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.05.41 2.22.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.22-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.05.36-2.22.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.22-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.05-.41-2.22C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.22.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.05-.36 2.22-.41C8.42 2.17 8.8 2.16 12 2.16ZM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.31-1.46.72-2.12 1.38A5.86 5.86 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.12.66.66 1.33 1.07 2.12 1.38.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.86 5.86 0 0 0 2.12-1.38c.66-.66 1.07-1.33 1.38-2.12.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.86 5.86 0 0 0-1.38-2.12A5.86 5.86 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0Zm0 5.84A6.16 6.16 0 1 0 12 18.16 6.16 6.16 0 0 0 12 5.84Zm0 10.16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0Z"/></svg>`;

  function showToast(msg) {
    let el = document.querySelector(".ns-wa-toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "ns-wa-toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), 3200);
  }

  function cleanText(el) {
    if (!el) return "";
    return (el.textContent || "").replace(/\s+/g, " ").trim();
  }

  function getPageProduct() {
    const h1 = document.querySelector("h1");
    if (h1 && cleanText(h1)) return cleanText(h1);
    return (document.title || BRAND).replace(/\s*[·|—-]\s*Neo Secret.*$/i, "").trim();
  }

  function getSelectedOption(scope) {
    const root = scope || document;
    const checked = root.querySelector('.ch-opt input[type="radio"]:checked');
    if (checked) {
      const label = checked.closest(".ch-opt");
      if (label) {
        const titleEl = label.querySelector(".ch-opt-title");
        let title = cleanText(titleEl).replace(/Best value|Better value/gi, "").trim();
        const priceEl = label.querySelector(".ch-opt-price b");
        const wasEl = label.querySelector(".ch-opt-price s");
        const saveEl = label.querySelector(".ch-opt-price > span");
        return {
          id: checked.value || "",
          title: title || "Selected Plan",
          price: cleanText(priceEl),
          was: wasEl ? cleanText(wasEl).replace(/^(?:Was|List price|One by one)\s*/i, "").trim() : "",
          save: saveEl ? cleanText(saveEl) : "",
          label,
        };
      }
    }
    // Fallback from form head
    const formHead = root.querySelector(".st-form-head");
    const b = formHead ? formHead.querySelector("b") : null;
    const s = formHead ? formHead.querySelector("s") : null;
    const strong = formHead ? formHead.querySelector("strong") : null;
    return {
      id: "",
      title: strong ? cleanText(strong) : getPageProduct(),
      price: b ? cleanText(b) : (document.body.dataset.nsPrice || ""),
      was: s ? cleanText(s).replace(/^(?:Was|List price|One by one)\s*/i, "").trim() : "",
      save: "",
      label: null,
    };
  }

  function buildOrderMessage(opts) {
    const lines = [
      `Hi ${BRAND}! I want to order:`,
      ``,
      `Product: ${opts.product || getPageProduct()}`,
    ];
    if (opts.plan && opts.plan !== opts.product) {
      lines.push(`Plan / Option: ${opts.plan}`);
    }
    if (opts.price) {
      lines.push(`Price: ${opts.price} USD${opts.was ? ` (List price: ${opts.was})` : ""}`);
    }
    if (opts.save) {
      lines.push(`Discount: ${opts.save}`);
    }
    if (opts.note) lines.push(`Note: ${opts.note}`);
    lines.push(`Page: ${window.location.href}`);
    lines.push(``);
    lines.push(`Please share payment details & instant download access.`);
    return lines.join("\n");
  }

  function buildWhatsAppUrl(opts) {
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(buildOrderMessage(opts))}`;
  }

  function openWhatsApp(opts) {
    const url = buildWhatsAppUrl(opts);
    showToast(`Redirecting to WhatsApp (${opts.price || "Order"})...`);
    window.location.href = url;
  }

  async function openInstagram(opts) {
    const msg = buildOrderMessage(opts);
    try {
      await navigator.clipboard.writeText(msg);
      showToast(`Order details copied! Opening @neosecret02 on Instagram...`);
    } catch {
      showToast(`Opening @neosecret02 on Instagram...`);
    }
    setTimeout(() => {
      window.open(IG_URL, "_blank", "noopener,noreferrer") || (window.location.href = IG_URL);
    }, 180);
  }

  // 1. Theme toggle (light/dark)
  function initTheme() {
    const root = document.documentElement;
    const saved = localStorage.getItem("ns-theme");
    if (saved === "dark" || saved === "light") {
      root.setAttribute("data-theme", saved);
    }
    const btns = document.querySelectorAll('button[aria-label*="theme" i], button[title*="theme" i]');
    btns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const cur = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", cur);
        localStorage.setItem("ns-theme", cur);
        btn.setAttribute("aria-label", cur === "dark" ? "Switch to light theme" : "Switch to dark theme");
      });
    });
  }

  // 2. Plan / tier radio selection + direct WhatsApp & Instagram buttons (NO form popup!)
  function createDirectBox(extraClass) {
    const box = document.createElement("div");
    box.className = `ns-direct-checkout ${extraClass || ""}`.trim();
    box.innerHTML = `
      <div class="ns-direct-summary">
        <span class="ns-direct-plan"></span>
        <b class="ns-direct-price"></b>
        <s class="ns-direct-was"></s>
        <span class="ns-direct-sub">one-time payment · instant access</span>
      </div>
      <a class="ns-direct-btn ns-wa" href="#" rel="noopener noreferrer">${WA_ICON}<span>Order on WhatsApp</span></a>
      <button type="button" class="ns-direct-btn ns-ig">${IG_ICON}<span>Order on Instagram (@neosecret02)</span></button>
      <p class="ns-wa-note">No form needed — redirects straight to WhatsApp or Instagram with your selected plan & USD price (copied for IG DM).</p>
    `;
    const waBtn = box.querySelector(".ns-wa");
    const igBtn = box.querySelector(".ns-ig");
    waBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const sel = getSelectedOption(document);
      openWhatsApp({
        product: getPageProduct(),
        plan: sel.title,
        price: sel.price,
        was: sel.was,
        save: sel.save,
      });
    });
    igBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const sel = getSelectedOption(document);
      openInstagram({
        product: getPageProduct(),
        plan: sel.title,
        price: sel.price,
        was: sel.was,
        save: sel.save,
      });
    });
    return box;
  }

  function syncPlanUI() {
    const sel = getSelectedOption(document);
    document.querySelectorAll(".ch-opt").forEach((lbl) => {
      const inp = lbl.querySelector('input[type="radio"]');
      lbl.classList.toggle("on", !!(inp && inp.checked));
    });

    const priceLabel = sel.price ? `${sel.price} USD` : "";
    const waUrl = buildWhatsAppUrl({
      product: getPageProduct(),
      plan: sel.title,
      price: sel.price,
      was: sel.was,
      save: sel.save,
    });

    document.querySelectorAll(".ns-direct-checkout").forEach((box) => {
      const planEl = box.querySelector(".ns-direct-plan");
      const priceEl = box.querySelector(".ns-direct-price");
      const wasEl = box.querySelector(".ns-direct-was");
      const waSpan = box.querySelector(".ns-wa span");
      const igSpan = box.querySelector(".ns-ig span");
      const waLink = box.querySelector(".ns-wa");
      if (planEl) planEl.textContent = sel.title || getPageProduct();
      if (priceEl) priceEl.textContent = sel.price || "";
      if (wasEl) {
        wasEl.textContent = sel.was || "";
        wasEl.style.display = sel.was ? "" : "none";
      }
      if (waSpan) waSpan.textContent = priceLabel ? `WhatsApp · ${sel.price} →` : "Order on WhatsApp →";
      if (igSpan) igSpan.textContent = priceLabel ? `Instagram · ${sel.price} →` : "Order on Instagram →";
      if (waLink) waLink.setAttribute("href", waUrl);
    });
  }

  function initPlansAndCheckout() {
    // Inject direct buttons inside every .st-form (replaces the form visually on desktop)
    document.querySelectorAll("form.st-pay-form").forEach((form) => {
      const box = createDirectBox("ns-direct-panel");
      form.insertAdjacentElement("afterend", box);
    });

    // Inject direct inline buttons right where .ch-go sits (for mobile — zero popup!)
    document.querySelectorAll(".ch-go").forEach((btn) => {
      const box = createDirectBox("ns-direct-inline");
      btn.insertAdjacentElement("afterend", box);
    });

    // Radio listeners
    document.querySelectorAll('.ch-opt input[type="radio"]').forEach((inp) => {
      inp.addEventListener("change", syncPlanUI);
    });
    document.querySelectorAll(".ch-opt").forEach((lbl) => {
      lbl.addEventListener("click", () => {
        const inp = lbl.querySelector('input[type="radio"]');
        if (inp) {
          inp.checked = true;
          syncPlanUI();
        }
      });
    });

    syncPlanUI();

    // "Ask for a discount" buttons -> WhatsApp discount message
    document.querySelectorAll(".st-ask").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const sel = getSelectedOption(document);
        openWhatsApp({
          product: getPageProduct(),
          plan: sel.title,
          price: sel.price,
          note: "Hi! Can I ask for a discount on this pack?",
        });
      });
    });

    // Hash links targeting plans (#buy-skill, #buy-characters, #buy-everything, #both)
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        const id = a.getAttribute("href").slice(1);
        if (!id) return;
        const target = document.getElementById(id);
        if (!target) return;
        if (target.classList.contains("ch-opt")) {
          const inp = target.querySelector('input[type="radio"]');
          if (inp) {
            inp.checked = true;
            syncPlanUI();
          }
        }
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
  }

  // 3. Copy prompt buttons + Show whole prompt toggle
  function initPromptControls() {
    document.querySelectorAll("button").forEach((btn) => {
      const t = cleanText(btn);
      if (/^copy the prompt$/i.test(t) || /^copy prompt$/i.test(t)) {
        btn.addEventListener("click", async () => {
          const wrap = btn.closest("li, .fl-film, .fl-card, div") || document;
          const codeEl = wrap.querySelector("code, pre, .fl-prompt, p");
          const promptTxt = codeEl ? cleanText(codeEl) : "";
          try {
            await navigator.clipboard.writeText(promptTxt || document.title);
          } catch {}
          const old = btn.innerHTML;
          btn.textContent = "Copied!";
          setTimeout(() => { btn.innerHTML = old; }, 1600);
        });
      }
      if (/^show the whole prompt$/i.test(t)) {
        btn.addEventListener("click", () => {
          const expanded = btn.getAttribute("aria-expanded") === "true";
          btn.setAttribute("aria-expanded", String(!expanded));
          btn.textContent = expanded ? "Show the whole prompt" : "Hide prompt";
          const ctrl = btn.getAttribute("aria-controls");
          const panel = ctrl ? document.getElementById(ctrl) : btn.previousElementSibling;
          if (panel) {
            panel.classList.toggle("open", !expanded);
            panel.style.maxHeight = expanded ? "" : "none";
            panel.style.webkitLineClamp = expanded ? "" : "unset";
            panel.style.display = expanded ? "" : "block";
          }
        });
      }
    });
  }

  // 4. Video playback & play overlay buttons + hover preview
  function initVideos() {
    const hasSrc = (v) => !!(v.getAttribute("src") || v.querySelector("source[src]"));

    // Wire play overlay buttons
    document.querySelectorAll(".st-cmp-play, button[aria-label*='Play' i]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const box = btn.closest(".st-loop-frame, .fl-pic, .rw-card, .st-cmp, div");
        if (!box) return;
        const vids = box.querySelectorAll("video");
        vids.forEach((v) => {
          if (!hasSrc(v)) return;
          if (v.paused) {
            v.muted = true;
            v.play().catch(() => {});
            btn.style.opacity = "0";
            btn.style.pointerEvents = "none";
          } else {
            v.pause();
            btn.style.opacity = "";
            btn.style.pointerEvents = "";
          }
        });
      });
    });

    // Click any video to toggle play/pause
    document.querySelectorAll("video").forEach((v) => {
      if (!hasSrc(v)) return;
      v.addEventListener("click", () => {
        if (v.paused) {
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      });
      // Character cards: play on hover
      const card = v.closest("li, article, .ch-card, .rw-card");
      if (card) {
        card.addEventListener("mouseenter", () => {
          if (v.paused) v.play().catch(() => {});
        });
      }
    });

    // Autoplay visible muted videos smoothly
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const v = entry.target;
            if (!hasSrc(v)) return;
            if (entry.isIntersecting) {
              v.muted = true;
              if (v.preload === "none") v.preload = "metadata";
              v.play().catch(() => {});
            } else if (!v.controls) {
              v.pause();
            }
          });
        },
        { threshold: 0.25 }
      );
      document.querySelectorAll("video[autoplay], .st-loop-frame video, .fl-pic video, .rw-card video").forEach((v) => {
        if (hasSrc(v)) io.observe(v);
      });
    }
  }

  // 5. Boot
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      initTheme();
      initPlansAndCheckout();
      initPromptControls();
      initVideos();
    });
  } else {
    initTheme();
    initPlansAndCheckout();
    initPromptControls();
    initVideos();
  }
})();
