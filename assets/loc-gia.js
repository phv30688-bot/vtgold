/* Lọc theo ngân sách, dùng chung cho sách, dịp tặng, trang nhóm, Quà Tết, Quà doanh nghiệp (31/12/2026).
   Giá nằm ở data-g do gia.py gắn lúc đóng gói. Mức đã chọn được nhớ trong lần xem này. */
(function () {
  var thanh = document.querySelector("[data-loc-gia]");
  if (!thanh) return;
  var nut = [].slice.call(thanh.querySelectorAll("button")), sach = document.querySelector("[data-sach]"),
    mon = [].slice.call(document.querySelectorAll("[data-g]")), bao = thanh.querySelector("[data-lg-bao]"), ket;
  function nho(v) { try { if (v === undefined) return sessionStorage.getItem("vtg-gia"); sessionStorage.setItem("vtg-gia", v); } catch (e) { return null; } }
  function hop(el, b) {
    if (!b.dataset.muc) return true;
    return el.dataset.g.split(",").some(function (g) { return +g > +b.dataset.tu && +g <= +b.dataset.den; });
  }
  function tien(g) { return String(g).replace(/\B(?=(\d{3})+$)/g, ".") + "₫"; }

  function locSach(b) {
    var dk = document.querySelector(".bst-nut"), tat = !b.dataset.muc;
    if (!ket) { ket = document.createElement("div"); ket.className = "lg-ket"; sach.parentNode.insertBefore(ket, sach); }
    ket.textContent = "";
    ket.hidden = tat; sach.classList.toggle("lg-an", !tat); if (dk) dk.classList.toggle("lg-an", !tat);
    if (tat) return 0;
    var co = {}, chon = mon.filter(function (a) { var h = a.getAttribute("href"); if (co[h] || !hop(a, b)) return false; return co[h] = true; })
      .sort(function (x, y) { return x.dataset.g - y.dataset.g; });
    chon.forEach(function (a) {
      var c = a.cloneNode(true), g = document.createElement("em"); g.textContent = tien(a.dataset.g); c.appendChild(g); ket.appendChild(c);
    });
    return chon.length;
  }
  function locTrang(b) {
    var so = 0;
    mon.forEach(function (el) { var ok = hop(el, b); el.classList.toggle("lg-an", !ok); if (ok) so++; });
    [].forEach.call(document.querySelectorAll("[data-lg-khoi]"), function (k) { var an = !k.querySelector("[data-g]:not(.lg-an)"), dan = k.id && document.querySelector('.dn1-idx a[href="#' + k.id + '"]');
      k.classList.toggle("lg-an", an); if (dan) dan.classList.toggle("lg-an", an); });
    var dang = document.querySelector('.model[aria-pressed="true"]');
    if (dang && dang.classList.contains("lg-an")) document.querySelector(".model:not(.lg-an)").click();
    return so;
  }
  function chon(b, luu) {
    nut.forEach(function (n) { n.setAttribute("aria-pressed", n === b); });
    var so = sach ? locSach(b) : locTrang(b);
    if (bao) bao.textContent = b.dataset.muc ? so + (thanh.dataset.don ? " " + thanh.dataset.don : " tác phẩm") : "";
    if (luu) nho(b.dataset.muc);
    var d = b.parentNode; d.scrollLeft = b.offsetLeft - d.offsetLeft - (d.clientWidth - b.offsetWidth) / 2;
  }
  nut.forEach(function (b) { b.addEventListener("click", function () { chon(b, true); }); });
  function tim(v) { return nut.filter(function (n) { return n.dataset.muc === v; })[0]; }
  /* vào trang: dùng mức khách đã chọn, trừ khi đang mở đúng một mẫu ngoài mức đó */
  function theoMau() {
    var m = /^#m(\d+)$/.exec(location.hash), el = m && document.querySelector('[data-pick="' + m[1] + '"]'), dang = nut.filter(function (n) { return n.getAttribute("aria-pressed") === "true"; })[0];
    if (el && !hop(el, dang)) { chon(nut[0], false); el.click(); }
  }
  var cu = nho() && tim(nho()), m0 = /^#m(\d+)$/.exec(location.hash), el0 = m0 && document.querySelector('[data-pick="' + m0[1] + '"]');
  if (cu && !(el0 && !hop(el0, cu)) && !(sach && location.hash)) chon(cu, false);
  addEventListener("hashchange", function () { if (!sach) theoMau(); });
})();
