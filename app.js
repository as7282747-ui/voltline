// Voltline — minimal cart logic (persists across the two pages)
(function () {
  var KEY = "voltline_cart";

  function getCount() {
    try { return parseInt(localStorage.getItem(KEY) || "0", 10) || 0; }
    catch (e) { return window.__cart || 0; }
  }
  function setCount(n) {
    try { localStorage.setItem(KEY, String(n)); }
    catch (e) { window.__cart = n; }
  }
  function render() {
    var n = getCount();
    document.querySelectorAll("[data-cart-count]").forEach(function (el) {
      el.textContent = n;
    });
  }

  var toastEl, toastTimer;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    // force reflow so the transition replays
    void toastEl.offsetWidth;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2200);
  }

  function add(name) {
    setCount(getCount() + 1);
    render();
    toast((name ? name : "Item") + " added to cart");
  }

  document.addEventListener("DOMContentLoaded", function () {
    render();
    document.querySelectorAll("[data-add]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        add(btn.getAttribute("data-add"));
        var label = btn.querySelector("[data-label]") || btn;
        var original = label.textContent;
        btn.classList.add("added");
        label.textContent = "Added";
        setTimeout(function () {
          btn.classList.remove("added");
          label.textContent = original;
        }, 1400);
      });
    });
  });
})();
