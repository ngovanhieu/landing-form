/* ===============================
   GALLERY THUMBNAILS
================================ */
(() => {
  const thumbs = document.querySelectorAll(".media__thumbs .thumb");
  const mainImg = document.getElementById("main-img");
  if (!thumbs.length || !mainImg) return;
  thumbs.forEach((t) =>
    t.addEventListener("click", () => {
      mainImg.src = t.src;
      thumbs.forEach((x) => x.classList.remove("is-active"));
      t.classList.add("is-active");
    })
  );
})();

/* ===============================
   COMBO → CẬP NHẬT GIÁ
================================ */
(() => {
  const combos = {
    2: { price: 99000, compare_at: 250000, label: "Combo 2 đôi – 99.000đ" },
    4: { price: 160000, compare_at: 360000, label: "Combo 4 đôi – 160.000đ" },
  };
  const form = document.getElementById("purchase-form");
  const salePriceEl = document.getElementById("sale-price");
  const origPriceEl = document.getElementById("orig-price");
  const money = (v) => (v || 0).toLocaleString("vi-VN") + "đ";

  function updatePrices() {
    if (!form || !salePriceEl || !origPriceEl) return;
    const cfg = combos[form.combo?.value] || combos[2];
    salePriceEl.textContent = money(cfg.price);
    origPriceEl.textContent = money(cfg.compare_at);
  }

  if (form) {
    form.addEventListener("change", updatePrices);
    updatePrices();
  }
})();

/* ===============================
   CTA → CUỘN ĐẾN KHU FORM (nếu dùng)
================================ */
(() => {
  const smoothToForm = () =>
    document.getElementById("gform")?.scrollIntoView({ behavior: "smooth", block: "start" });

  document.getElementById("buy-now")?.addEventListener("click", smoothToForm);
  document.getElementById("sticky-buy")?.addEventListener("click", smoothToForm);
})();

/* ===============================
   COUNTDOWN FLASH SALE (24h)
================================ */
(() => {
  const dd = document.getElementById("cd-days");
  const hh = document.getElementById("cd-hours");
  const mm = document.getElementById("cd-mins");
  const ss = document.getElementById("cd-secs");
  const sticky = document.getElementById("sticky-cta");
  const stickyCd = document.getElementById("sticky-countdown");
  if (!dd || !hh || !mm || !ss) return;

  const KEY = "deal-end";
  let end = Number(localStorage.getItem(KEY));
  if (!end || end < Date.now()) {
    end = Date.now() + 24 * 60 * 60 * 1000;
    localStorage.setItem(KEY, String(end));
  }
  const z = (n) => String(n).padStart(2, "0");

  function tick() {
    const t = end - Date.now();
    if (t <= 0) {
      dd.textContent = hh.textContent = mm.textContent = ss.textContent = "00";
      sticky?.setAttribute("aria-hidden", "true");
      return;
    }
    const d = Math.floor(t / 86400000);
    const h = Math.floor(t / 3600000) % 24;
    const m = Math.floor(t / 60000) % 60;
    const s = Math.floor(t / 1000) % 60;

    dd.textContent = z(d);
    hh.textContent = z(h);
    mm.textContent = z(m);
    ss.textContent = z(s);
    if (stickyCd) stickyCd.textContent = `${z(h + d * 24)}:${z(m)}:${z(s)}`;
    sticky?.removeAttribute("aria-hidden");
  }
  tick();
  setInterval(tick, 1000);
})();

/* ===============================
   COUNTDOWN TRONG Ô ĐẶT HÀNG (12h – nếu có)
   (các span có id: d, h, m, s)
================================ */
(() => {
  const d = document.getElementById("d");
  const h = document.getElementById("h");
  const m = document.getElementById("m");
  const s = document.getElementById("s");
  if (!d || !h || !m || !s) return;

  const KEY = "order-timer-end";
  let end = Number(localStorage.getItem(KEY));
  if (!end || end < Date.now()) {
    end = Date.now() + 12 * 60 * 60 * 1000;
    localStorage.setItem(KEY, String(end));
  }
  const z = (n) => String(n).padStart(2, "0");

  function tick() {
    const t = end - Date.now();
    if (t <= 0) {
      d.textContent = h.textContent = m.textContent = s.textContent = "00";
      return;
    }
    const dd = Math.floor(t / 86400000);
    const hh = Math.floor(t / 3600000) % 24;
    const mm = Math.floor(t / 60000) % 60;
    const ss = Math.floor(t / 1000) % 60;

    d.textContent = z(dd);
    h.textContent = z(hh);
    m.textContent = z(mm);
    s.textContent = z(ss);
  }
  tick();
  setInterval(tick, 1000);
})();

/* ===============================
   GẮN NGUỒN (nếu có input hidden #ref-source)
================================ */
(() => {
  const ref = document.getElementById("ref-source");
  if (ref) ref.value = window.location.href;
})();

/* ===============================
   SUBMIT GOOGLE FORM BẰNG AJAX (không chuyển trang)
   - HTML cần: <form id="order-form" action=".../formResponse" method="POST">
               <button id="submit-btn" type="submit">...</button>
               <div id="success-msg" style="display:none">...</div>
================================ */
(() => {
  const form = document.getElementById("order-form");
  const btn = document.getElementById("submit-btn");
  const ok = document.getElementById("success-msg");

  if (!form || !btn) return; // Thiếu phần tử → bỏ qua

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // ❗ Chặn redirect mặc định

    // Kiểm tra các field required theo HTML5
    if (!form.reportValidity()) return;

    btn.disabled = true;
    btn.textContent = "Đang gửi...";

    const data = new FormData(form);

    fetch(form.action, {
      method: "POST",
      body: data,
      mode: "no-cors", // bắt buộc khi POST sang Google Forms
    })
      .then(() => {
        form.reset();
        if (ok) ok.style.display = "block"; // ✅ Thông báo thành công
      })
      .catch(() => {
        alert("Có lỗi mạng, vui lòng thử lại!");
      })
      .finally(() => {
        btn.disabled = false;
        btn.textContent = "Hoàn thành đặt hàng";
      });
  });
})();
