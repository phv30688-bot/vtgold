/* Quà đã chọn và đặt hàng. Danh sách chỉ lưu mã mẫu và số lượng trên máy khách; tên, giá luôn lấy từ assets/mau.js. */
(function () {
  "use strict";
  var KHOA = "vtg_da_chon", TOI_DA = 12, SL_TOI_DA = 999;
  var CONG = "https://crm-qtdv.vercel.app/api/leads/vtgold";
  var THU = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  var nay = document.currentScript, goc = nay.src.replace(/assets\/dat-hang\.js.*$/, "");
  var tam = [];

  function doc() {
    try { tam = JSON.parse(localStorage.getItem(KHOA) || "[]"); } catch (e) {}
    if (!Array.isArray(tam)) tam = [];
    tam = tam.filter(function (x) { return x && typeof x.m === "string" && x.q >= 1; });
    return tam;
  }
  function ghi(ds) {
    tam = ds;
    try { localStorage.setItem(KHOA, JSON.stringify(ds)); } catch (e) {}
    veNut();
  }
  function tong(ds) { return ds.reduce(function (t, x) { return t + x.q; }, 0); }
  function tien(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, ".") + "₫"; }
  function the(ten, lop, chu) {
    var e = document.createElement(ten);
    if (lop) e.className = lop;
    if (chu != null) e.textContent = chu;
    return e;
  }
  function id(x) { return document.getElementById(x); }

  /* đường dự phòng khi CRM không nhận: chép nội dung rồi mở Zalo để khách dán gửi */
  function quaZalo(sau, noiDung) {
    boZalo();
    var h = the("div", "dc-zalo"), o = the("textarea"), a = the("a", "button", "Chép nội dung và mở Zalo"), b = the("p", "dc-zalo-bao");
    h.appendChild(the("p", "", "Bạn có thể gửi ngay qua Zalo 0904 866 869. Nội dung đã soạn sẵn, bạn chỉ cần dán vào khung chat và gửi."));
    o.readOnly = true; o.value = noiDung; o.rows = Math.min(10, noiDung.split("\n").length + 1);
    o.setAttribute("aria-label", "Nội dung gửi qua Zalo");
    a.href = "https://zalo.me/0904866869"; a.target = "_blank"; a.rel = "noopener";
    b.setAttribute("role", "status");
    a.addEventListener("click", function () {
      var duoc = false;
      o.focus(); o.select(); o.setSelectionRange(0, noiDung.length);
      try { duoc = document.execCommand("copy"); } catch (e) {}
      b.textContent = duoc ? "Đã chép. Trong Zalo, bạn bấm giữ khung chat, chọn Dán rồi gửi." : "Máy chưa cho chép tự động. Bạn bấm giữ khung nội dung ở trên để chép, rồi dán vào Zalo.";
    });
    [o, a, b].forEach(function (e) { h.appendChild(e); });
    sau.parentNode.insertBefore(h, sau.nextSibling);
  }
  function boZalo() { var cu = document.querySelector(".dc-zalo"); if (cu) cu.parentNode.removeChild(cu); }
  window.VTG_ZALO = { mo: quaZalo, bo: boZalo };

  /* nút nổi, chỉ hiện khi đã chọn */
  var trangDat = id("dat-hang"), noi = null;
  function veNut() {
    if (trangDat) return;
    var n = tong(doc());
    if (!noi) {
      if (!n) return;
      noi = the("a", "dc-noi");
      noi.href = goc + "dat-hang";
      document.body.appendChild(noi);
    }
    noi.hidden = !n;
    noi.textContent = "Quà đã chọn (" + n + ")";
  }
  veNut();
  window.addEventListener("storage", veNut);
  window.addEventListener("pageshow", veNut);

  /* trang tác phẩm */
  var nut = document.querySelector("[data-chon]");
  if (nut) {
    var bao = document.querySelector("[data-chon-bao]");
    var dangXem = function () {
      var b = document.querySelector('.model[aria-pressed="true"]');
      return b ? b.getAttribute("data-pick") : nut.getAttribute("data-chon");
    };
    var hoi = document.querySelector("[data-hoi]");
    var doiMau = function () {
      bao.hidden = true;
      if (hoi && document.querySelector(".model")) hoi.href = hoi.href.replace(/\?.*$/, "") + "?mau=" + dangXem();
    };
    doiMau();
    document.addEventListener("click", function (e) { if (e.target.closest(".model")) setTimeout(doiMau, 0); });
    window.addEventListener("hashchange", function () { setTimeout(doiMau, 0); });
    nut.addEventListener("click", function () {
      var ma = dangXem(), ds = doc(), co = ds.filter(function (x) { return x.m === ma; })[0];
      bao.textContent = "";
      if (!co && ds.length >= TOI_DA) {
        bao.textContent = "Danh sách đã đủ " + TOI_DA + " mẫu. Đơn nhiều mẫu hơn, mời bạn nhận tư vấn.";
      } else {
        if (!co) { ds.push({ m: ma, q: 1 }); ghi(ds); }
        bao.appendChild(document.createTextNode(co ? "Mẫu này đã có trong danh sách. " : "Đã thêm vào danh sách. "));
        var a = the("a", "", "Xem và đặt hàng");
        a.href = goc + "dat-hang";
        bao.appendChild(a);
      }
      bao.hidden = false;
    });
  }

  /* trang tư vấn: đủ mẫu, và nhớ mẫu khách vừa xem */
  var chon = id("f-tac-pham");
  if (chon && window.VTG_MAU) {
    var nhom = {};
    Object.keys(VTG_MAU).forEach(function (k) {
      if (!/^\d+$/.test(k)) return;
      var x = VTG_MAU[k];
      if (!nhom[x.n]) { nhom[x.n] = the("optgroup"); nhom[x.n].label = x.n; }
      var o = the("option", "", x.n + (x.v ? ", mẫu " + x.v : "") + " (" + tien(x.g) + ")");
      o.value = "mau-" + k;
      nhom[x.n].appendChild(o);
    });
    Object.keys(nhom).sort(function (a, b) { return a.localeCompare(b, "vi"); }).forEach(function (t) { chon.appendChild(nhom[t]); });
    var hoiMau = /[?&]mau=(\d+)/.exec(location.search);
    if (hoiMau && VTG_MAU[hoiMau[1]]) chon.value = "mau-" + hoiMau[1];
  }

  /* trang đặt hàng */
  if (!trangDat || !window.VTG_MAU) return;
  var khung = id("dh-ds"), trong = id("dh-trong"), phan = id("dh-phan"), xong = id("dh-xong"), kq = id("dh-kq"), gui = id("dh-gui");

  function hop() { return doc().filter(function (x) { return VTG_MAU[x.m]; }); }
  function tinh(ds) { return ds.reduce(function (t, x) { return t + VTG_MAU[x.m].g * x.q; }, 0); }
  function doi(ma, q) {
    ghi(hop().map(function (x) { return x.m === ma ? { m: ma, q: Math.min(SL_TOI_DA, Math.max(1, q || 1)) } : x; }));
    soTien();
  }
  function soTien() {
    var ds = hop();
    ds.forEach(function (x) {
      var o = khung.querySelector('[data-tt="' + x.m + '"]');
      if (o) o.textContent = tien(VTG_MAU[x.m].g * x.q);
    });
    id("dh-mon").textContent = tong(ds) + " món";
    id("dh-tong").textContent = tien(tinh(ds));
  }
  function ve() {
    var ds = hop();
    khung.textContent = "";
    trong.hidden = !!ds.length;
    phan.hidden = !ds.length;
    ds.forEach(function (x) {
      var m = VTG_MAU[x.m], ten = m.n + (m.v ? ", mẫu " + m.v : "");
      var li = the("li"), a = the("a", "dh-anh"), img = the("img");
      a.href = goc + m.h; img.src = /^https?:/.test(m.i) ? m.i : goc + m.i; img.alt = ""; img.width = 96; img.height = 96;
      a.setAttribute("aria-label", "Xem lại " + ten);
      a.appendChild(img);
      var chu = the("div", "dh-chu");
      chu.appendChild(the("b", "", m.n));
      if (m.v) chu.appendChild(the("span", "", "Mẫu " + m.v));
      chu.appendChild(the("span", "", tien(m.g)));
      var sl = the("div", "dh-sl"), o = the("input");
      o.type = "number"; o.min = 1; o.max = SL_TOI_DA; o.value = x.q; o.inputMode = "numeric";
      o.setAttribute("aria-label", "Số lượng " + ten);
      function bam(dau, nhan, buoc) {
        var b = the("button", "", dau);
        b.type = "button"; b.setAttribute("aria-label", nhan + " " + ten);
        b.addEventListener("click", function () { doi(x.m, (parseInt(o.value, 10) || 1) + buoc); o.value = hop().filter(function (y) { return y.m === x.m; })[0].q; });
        return b;
      }
      o.addEventListener("input", function () { if (parseInt(o.value, 10) >= 1) doi(x.m, parseInt(o.value, 10)); });
      o.addEventListener("change", function () { doi(x.m, parseInt(o.value, 10)); o.value = hop().filter(function (y) { return y.m === x.m; })[0].q; });
      sl.appendChild(bam("−", "Bớt một", -1)); sl.appendChild(o); sl.appendChild(bam("+", "Thêm một", 1));
      var tt = the("strong", "dh-tt"); tt.setAttribute("data-tt", x.m);
      var bo = the("button", "dh-bo", "Bỏ"); bo.type = "button"; bo.setAttribute("aria-label", "Bỏ " + ten);
      bo.addEventListener("click", function () { ghi(hop().filter(function (y) { return y.m !== x.m; })); ve(); });
      [a, chu, sl, tt, bo].forEach(function (e) { li.appendChild(e); });
      khung.appendChild(li);
    });
    soTien();
  }
  ve();
  window.addEventListener("storage", function () { if (xong.hidden) ve(); });

  var hd = id("dh-hd"), hdPhan = id("dh-hd-phan");
  function doiHd() { hdPhan.hidden = !hd.checked; }
  hd.addEventListener("change", doiHd);
  doiHd();

  function gt(x) { return id(x).value.trim(); }
  function maDon() {
    var d = new Date(), c = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", r = "", s = new Uint8Array(5);
    crypto.getRandomValues(s);
    for (var i = 0; i < 5; i++) r += c[s[i] % 32];
    return "VT" + String(d.getFullYear()).slice(2) + ("0" + (d.getMonth() + 1)).slice(-2) + ("0" + d.getDate()).slice(-2) + "-" + r;
  }
  function loi(chu, o) {
    kq.className = "result is-error"; kq.textContent = chu;
    if (o) { id(o).setAttribute("aria-invalid", "true"); id(o).focus(); }
  }
  var ma = "";
  gui.addEventListener("click", function () {
    [].forEach.call(phan.querySelectorAll("[aria-invalid]"), function (e) { e.removeAttribute("aria-invalid"); });
    var ds = hop();
    if (!ds.length) { ve(); return; }
    if (!gt("dh-ten")) return loi("Vui lòng nhập họ tên người đặt.", "dh-ten");
    var so = gt("dh-dt").replace(/[\s.()-]/g, "");
    if (!/^(\+?\d{9,15})$/.test(so)) return loi("Vui lòng nhập đúng số điện thoại để VT Gold gọi xác nhận.", "dh-dt");
    var thu = gt("dh-email");
    if (thu && !/^\S+@\S+\.\S+$/.test(thu)) return loi("Email chưa đúng. Bạn kiểm tra lại, hoặc để trống.", "dh-email");
    if (!gt("dh-dc")) return loi("Vui lòng nhập địa chỉ nhận hàng.", "dh-dc");
    if (hd.checked && (!gt("dh-ct") || !/^\d{10}(-?\d{3})?$/.test(gt("dh-mst").replace(/\s/g, "")))) return loi("Vui lòng nhập tên công ty và mã số thuế gồm 10 hoặc 13 số để xuất hóa đơn.", gt("dh-ct") ? "dh-mst" : "dh-ct");
    var tra = document.querySelector('input[name="dh-tra"]:checked').value;
    ma = ma || maDon();
    var sotien = tien(tinh(ds)), dong = ["ĐƠN ĐẶT HÀNG " + ma];
    ds.forEach(function (x) { var m = VTG_MAU[x.m]; dong.push(x.q + " x " + m.n + (m.v ? ", mẫu " + m.v : "") + " [" + x.m + "]: " + tien(m.g * x.q)); });
    dong.push("Tạm tính: " + sotien, "Thanh toán: " + tra, "Giao tới: " + gt("dh-dc"));
    if (thu) dong.push("Email: " + thu);
    if (gt("dh-ngay")) dong.push("Cần trước: " + gt("dh-ngay").split("-").reverse().join("/"));
    if (hd.checked) dong.push("Hóa đơn: " + gt("dh-ct") + ", MST " + gt("dh-mst"));
    if (gt("dh-de")) dong.push("Khắc: " + gt("dh-de"));
    if (gt("dh-ghi")) dong.push("Ghi chú: " + gt("dh-ghi"));
    var tin = dong.join("\n");
    if (tin.length > 1950) return loi("Nội dung đơn hơi dài. Bạn rút ngắn ghi chú hoặc lời đề, phần còn lại VT Gold sẽ ghi khi gọi.", "dh-ghi");

    boZalo();
    gui.disabled = true; kq.className = "result"; kq.textContent = "Đang gửi đơn...";
    var hen = window.AbortController ? new AbortController() : null;
    var gio = hen && setTimeout(function () { hen.abort(); }, 20000);
    (THU ? Promise.resolve({ ok: !/[?&]loi=1/.test(location.search) }) : fetch(CONG, {
      method: "POST", headers: { "Content-Type": "application/json" }, signal: hen ? hen.signal : undefined,
      body: JSON.stringify({ name: gt("dh-ten"), phone: so, interest: "Đơn đặt hàng " + ma + " · " + tong(ds) + " món · " + sotien, message: tin, hp: id("dh-hp").value })
    })).then(function (r) {
      if (!r.ok) throw new Error("loi");
      id("dh-ma").textContent = ma;
      id("dh-tom").textContent = dong.slice(1).join("\n");
      id("dh-ck").hidden = tra.indexOf("Chuyển khoản") !== 0;
      id("dh-thu").hidden = !THU;
      phan.hidden = true; id("dh-dau").hidden = true; xong.hidden = false; kq.textContent = "";
      ghi([]); ma = "";
      xong.focus(); window.scrollTo(0, 0);
    }).catch(function () {
      loi("Đơn chưa gửi được. Danh sách của bạn vẫn còn đây.");
      quaZalo(kq, dong[0] + "\nTên: " + gt("dh-ten") + "\nĐiện thoại: " + so + "\n" + dong.slice(1).join("\n"));
    }).then(function () { clearTimeout(gio); gui.disabled = false; });
  });
})();
