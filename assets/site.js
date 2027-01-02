(function () {
  "use strict";
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (window.ScrollCraft) window.ScrollCraft.mount(document.body);

  /* đầu trang đặc lại khi đã cuộn; đèn sáng theo tác phẩm đang đứng giữa màn hình */
  var top = document.querySelector("[data-top]");
  var lamps = [].slice.call(document.querySelectorAll("[data-lamp]"));
  var links = [].slice.call(document.querySelectorAll(".rooms-index a"));
  var queued = false;
  function paint() {
    queued = false;
    if (top) top.classList.toggle("solid", window.scrollY > 40);
    var mid = window.innerWidth / 2;
    lamps.forEach(function (el) {
      var box = el.getBoundingClientRect();
      var far = Math.abs(box.left + box.width / 2 - mid) / window.innerWidth;
      var tall = Math.abs(box.top + box.height / 2 - window.innerHeight / 2) / window.innerHeight;
      var lit = 1 - Math.max(0, (el.classList.contains("hang") ? far : tall * .8) - .08) * 1.8;
      el.style.setProperty("--lit", calm ? "1" : Math.max(.15, Math.min(1, lit)).toFixed(3));
    });
    var on = null;
    links.forEach(function (a) {
      var target = document.querySelector(a.getAttribute("href"));
      if (!target) return;
      var host = target.parentElement && target.parentElement.className.indexOf("sc-") === 0 ? target.parentElement : target;
      if (host.getBoundingClientRect().top < window.innerHeight * .5) on = a;
    });
    links.forEach(function (a) { a.classList.toggle("on", a === on); });
  }
  function ask() { if (!queued) { queued = true; window.requestAnimationFrame(paint); } }
  window.addEventListener("scroll", ask, { passive: true });
  window.addEventListener("resize", ask);
  paint();

  /* biển khắc: chữ gõ đến đâu hiện trên biển đến đó, rồi theo sang trang tư vấn */
  var KEY = "vtgold-bien-khac";
  function load() { try { return JSON.parse(window.sessionStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(data) { try { window.sessionStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {} }
  var bench = document.querySelector("[data-engrave]");
  if (bench) {
    var data = load();
    var plate = bench.querySelector(".plate");
    var timer = 0;
    var write = function (key) {
      var out = bench.querySelector('[data-out="' + key + '"]');
      var value = (data[key] || "").trim();
      out.textContent = value || out.getAttribute("data-empty");
      out.classList.toggle("empty", !value);
    };
    [].forEach.call(bench.querySelectorAll("[data-in]"), function (input) {
      var key = input.getAttribute("data-in");
      input.value = data[key] || "";
      write(key);
      input.addEventListener("input", function () {
        data[key] = input.value;
        write(key);
        save(data);
        window.clearTimeout(timer);
        timer = window.setTimeout(function () {
          plate.classList.remove("sweep");
          void plate.offsetWidth;
          plate.classList.add("sweep");
        }, 500);
      });
    });
  }
  /* đổi góc: rê chuột, bấm, dùng phím hoặc vuốt; ảnh mới hoà dần lên trên ảnh cũ */
  [].forEach.call(document.querySelectorAll("[data-viewer]"), function (box) {
    var shots = box.querySelectorAll(".shot");
    var thumbs = box.querySelectorAll(".angle");
    if (thumbs.length < 2) return;
    var current = 0, wanted = 0, wait = 0;
    function apply(i) {
      if (i !== wanted || i === current) return;
      var next = shots[i];
      [].forEach.call(shots, function (s) { s.classList.remove("was"); });
      next.style.transition = "none";
      next.classList.remove("on");
      void next.offsetWidth;
      next.style.transition = "";
      shots[current].classList.remove("on");
      shots[current].classList.add("was");
      next.classList.add("on");
      [].forEach.call(thumbs, function (t, n) {
        t.classList.toggle("on", n === i);
        t.setAttribute("aria-pressed", n === i ? "true" : "false");
      });
      current = i;
    }
    function show(i) {
      wanted = i;
      var img = shots[i];
      img.loading = "eager";
      var ready = function () { apply(i); };
      if (img.decode) img.decode().then(ready, ready); else ready();
    }
    [].forEach.call(thumbs, function (thumb, i) {
      thumb.addEventListener("pointerenter", function (e) {
        if (e.pointerType !== "mouse") return;
        window.clearTimeout(wait);
        wait = window.setTimeout(function () { show(i); }, 90);
      });
      thumb.addEventListener("pointerleave", function () { window.clearTimeout(wait); });
      thumb.addEventListener("focus", function () { show(i); });
      thumb.addEventListener("click", function () { show(i); });
    });
    var main = box.querySelector(".viewer-main");
    var startX = 0, startY = 0, swiped = false;
    main.addEventListener("touchstart", function (e) {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      swiped = false;
    }, { passive: true });
    main.addEventListener("touchend", function (e) {
      var dx = e.changedTouches[0].clientX - startX;
      var dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy)) return;
      swiped = true;
      show((wanted + (dx < 0 ? 1 : shots.length - 1)) % shots.length);
    }, { passive: true });
    main.addEventListener("click", function (e) { if (swiped) { e.preventDefault(); swiped = false; } });
  });

  /* bộ sưu tập: rê vào cửa nào, cửa đó mở; tự mở lần lượt cho đến khi người xem chạm vào */
  var gateway = document.querySelector("[data-gateway]");
  if (gateway) {
    var gates = [].slice.call(gateway.querySelectorAll("[data-gate]"));
    var wide = window.matchMedia("(min-width: 900px)");
    var turn = 0, auto = 0, intent = 0;
    var open = function (gate) {
      turn = gates.indexOf(gate);
      gates.forEach(function (g) { g.classList.toggle("on", g === gate); });
    };
    var stop = function () { window.clearInterval(auto); window.clearTimeout(intent); auto = 0; };
    if (!calm && wide.matches) {
      /* cửa đầu khép lúc mới vào, rồi mở ra */
      gates[0].classList.remove("on");
      intent = window.setTimeout(function () { open(gates[0]); }, 650);
      auto = window.setInterval(function () { open(gates[(turn + 1) % gates.length]); }, 5600);
    }
    gates.forEach(function (gate) {
      var shots = gate.querySelectorAll(".gate-shot");
      var links = [].slice.call(gate.querySelectorAll("[data-shot]"));
      var pick = function (i) {
        [].forEach.call(shots, function (s, n) { s.classList.toggle("on", n === i); });
        links.forEach(function (a, n) { a.classList.toggle("on", n === i); });
      };
      /* chờ một nhịp ngắn để lướt ngang không làm cửa chớp liên tục */
      gate.addEventListener("pointerenter", function (e) {
        if (e.pointerType !== "mouse") return;
        stop();
        intent = window.setTimeout(function () { open(gate); }, 110);
      });
      gate.addEventListener("pointerleave", function () { window.clearTimeout(intent); });
      gate.addEventListener("focusin", function () { stop(); open(gate); });
      gate.addEventListener("click", function (e) {
        if (wide.matches && !gate.classList.contains("on")) { e.preventDefault(); stop(); open(gate); }
      }, true);
      links.forEach(function (a, i) {
        a.addEventListener("pointerenter", function () { pick(i); });
        a.addEventListener("focus", function () { pick(i); });
      });
    });
  }

  /* câu chuyện: máy tính là cuốn sách, cuộn đến đâu lật đến đó */
  var story = document.querySelector("[data-story]");
  if (story) {
    var bookView = window.matchMedia("(min-width: 900px) and (min-height: 560px)");
    var flow = story.querySelector("[data-flow]");
    var steps = [].slice.call(flow.querySelectorAll(".st-row"));
    if (calm) {
      flow.style.setProperty("--p", "1");
      steps.forEach(function (s) { s.classList.add("lit"); });
    } else {
      var bk = story.querySelector("[data-book]");
      var stage = bk.querySelector(".bk-stage");
      var volume = bk.querySelector(".bk-book");
      var leaves = [].slice.call(bk.querySelectorAll(".bk-leaf"));
      var base = bk.querySelector(".bk-base");
      var total = leaves.length, pageNow = -1, bkWait = false, settle = [];
      var bkTop = function () {
        return bk.getBoundingClientRect().top + window.scrollY - (parseFloat(window.getComputedStyle(stage).top) || 0);
      };
      var bkStep = function () { return (bk.offsetHeight - stage.offsetHeight) / total; };
      var bkTurn = function (k) {
        if (k === pageNow) return;
        var first = pageNow < 0, forward = k > pageNow, order = 0;
        var changed = leaves.map(function (l, j) { return j; })
          .filter(function (j) { return leaves[j].classList.contains("turned") !== (j < k); });
        if (!forward) changed.reverse();
        leaves.forEach(function (l, j) { if (changed.indexOf(j) < 0 && !l.classList.contains("turning")) l.style.zIndex = j < k ? j + 1 : total - j; });
        changed.forEach(function (j) {
          var l = leaves[j], delay = first ? 0 : order++ * 90;
          window.clearTimeout(settle[j]);
          l.style.transitionDelay = delay + "ms";
          l.style.zIndex = first ? (j < k ? j + 1 : total - j) : 100 + (forward ? j : total - j);
          l.classList.toggle("turned", j < k);
          if (first) return;
          l.classList.add("turning");
          settle[j] = window.setTimeout(function () {
            l.classList.remove("turning");
            l.style.transitionDelay = "";
            l.style.zIndex = j < pageNow ? j + 1 : total - j;
          }, 1300 + delay);
        });
        pageNow = k;
        stage.classList.toggle("shut", k === 0);
        /* chỉ hai trang đang mở mới bấm và đọc được */
        leaves.forEach(function (l, j) {
          l.querySelector(".bk-front").inert = j !== k;
          l.querySelector(".bk-back").inert = j !== k - 1;
        });
        base.inert = k !== total;
        [].forEach.call(bk.querySelectorAll("[data-prev]"), function (b) { b.disabled = k === 0; });
        [].forEach.call(bk.querySelectorAll(".bk-turn[data-next]"), function (b) { b.disabled = k === total; });
      };
      var bkRead = function () {
        bkWait = false;
        bkTurn(Math.max(0, Math.min(total, Math.round((window.scrollY - bkTop()) / bkStep()))));
      };
      var bkQueue = function () { if (!bkWait) { bkWait = true; window.requestAnimationFrame(bkRead); } };
      var bkGo = function (k) {
        k = Math.max(0, Math.min(total, k));
        window.scrollTo({ top: bkTop() + k * bkStep(), behavior: "smooth" });
      };
      story.classList.add("bk-on");
      if (bookView.matches) {
        bk.addEventListener("click", function (e) {
          var hit = e.target.closest("[data-next],[data-prev],a");
          if (hit && hit.tagName === "A") return;
          if (hit) return bkGo(pageNow + (hit.hasAttribute("data-next") ? 1 : -1));
          if (!volume.contains(e.target)) return;
          var box = volume.getBoundingClientRect();
          bkGo(pageNow + (pageNow === 0 || e.clientX > box.left + box.width / 2 ? 1 : -1));
        });
        document.addEventListener("keydown", function (e) {
          if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
          var box = bk.getBoundingClientRect();
          if (box.top > window.innerHeight / 2 || box.bottom < window.innerHeight / 2) return;
          e.preventDefault();
          bkGo(pageNow + (e.key === "ArrowRight" ? 1 : -1));
        });
        window.addEventListener("scroll", bkQueue, { passive: true });
        window.addEventListener("resize", bkQueue);
        bkRead();
      } else {
        /* màn hẹp: dòng chảy dọc, mỗi mục lật vào như một trang */
        var flowWait = false;
        var flowDraw = function () {
          flowWait = false;
          var box = flow.getBoundingClientRect(), h = window.innerHeight;
          flow.style.setProperty("--p", Math.max(0, Math.min(1, (h * 0.55 - box.top) / box.height)).toFixed(3));
          steps.forEach(function (s) {
            var r = s.getBoundingClientRect();
            if (r.top < h * 0.82) s.classList.add("seen");
            s.classList.toggle("lit", r.top + r.height / 2 < h * 0.58);
          });
        };
        var flowQueue = function () { if (!flowWait) { flowWait = true; window.requestAnimationFrame(flowDraw); } };
        flow.classList.add("armed");
        window.addEventListener("scroll", flowQueue, { passive: true });
        window.addEventListener("resize", flowQueue);
        flowDraw();
      }
    }
  }

  /* phòng tượng: đèn rọi */
  (function () {
    var root = document.querySelector("[data-sp]");
    if (!root) return;
    var items = [].slice.call(root.querySelectorAll(".sp-item"));
    var shots = [].slice.call(root.querySelectorAll(".sp-shot"));
    var at = 0, wait = 0, dim = 0;
    function show(k) {
      k = (k + items.length) % items.length;
      if (k === at) return;
      at = k;
      items.forEach(function (el, i) { el.classList.toggle("on", i === at); });
      shots.forEach(function (el, i) { el.classList.toggle("on", i === at); el.inert = i !== at; });
      window.clearTimeout(dim);
      root.classList.add("sp-dim");
      dim = window.setTimeout(function () { root.classList.remove("sp-dim"); }, 380);
    }
    function hold() { root.classList.remove("sp-auto"); }
    root.classList.add("sp-on");
    window.setTimeout(function () { root.classList.add("sp-ready"); }, 60);
    shots.forEach(function (el, i) { el.inert = i !== 0; });
    items.forEach(function (el, i) {
      var name = el.querySelector(".sp-name");
      name.addEventListener("click", function () { hold(); show(i); });
      name.addEventListener("focus", function () { hold(); show(i); });
      el.addEventListener("pointerenter", function (e) {
        if (e.pointerType !== "mouse") return;
        wait = window.setTimeout(function () { hold(); show(i); }, 120);
      });
      el.addEventListener("pointerleave", function () { window.clearTimeout(wait); });
      el.querySelector(".sp-time").addEventListener("animationend", function () { show(at + 1); });
    });
    if (!calm) {
      new IntersectionObserver(function (list, watch) {
        if (!list[0].isIntersecting) return;
        root.classList.add("sp-auto");
        watch.disconnect();
      }, { threshold: .4 }).observe(root.querySelector(".sp-grid"));
    }
  })();

  /* trang Tư vấn: ráp bộ quà từng bước */
  (function () {
    var root = document.querySelector("[data-kit]");
    if (!root) return;
    var stage = root.querySelector(".kit-stage");
    var say = root.querySelector(".kit-say");
    var buttons = [].slice.call(root.querySelectorAll("[data-step]"));
    var name = root.querySelector(".kit-name");
    var plate = root.querySelector(".kit-plate");
    var input = root.querySelector("#k-the");
    var waits = [0, 2900, 5500, 9000, 11900, 15000], timers = [];
    function at(step) {
      for (var i = 1; i <= buttons.length; i++) root.classList.toggle("k" + i, i <= step);
      buttons.forEach(function (b, n) {
        b.classList.toggle("done", n < step);
        if (n === step - 1) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
      });
      say.textContent = step ? buttons[step - 1].getAttribute("data-say") : "";
    }
    function stop() { timers.forEach(window.clearTimeout); timers = []; }
    function rewind() {
      stop();
      root.classList.remove("kit-go");
      root.classList.add("kit-run");
      at(0);
      void stage.offsetWidth;
      root.classList.add("kit-go");
    }
    function play() {
      rewind();
      waits.forEach(function (ms, i) { timers.push(window.setTimeout(function () { at(i + 1); }, ms + 150)); });
    }
    function tag() {
      var text = input.value.trim() || "Nội dung đề tặng";
      name.textContent = text;
      plate.textContent = text;
      if (text.length > 26) { name.setAttribute("textLength", "246"); name.setAttribute("lengthAdjust", "spacingAndGlyphs"); }
      else { name.removeAttribute("textLength"); name.removeAttribute("lengthAdjust"); }
    }
    var kept = load();
    if (kept.loi) input.value = kept.loi.slice(0, 40);
    tag();
    input.addEventListener("input", function () {
      tag();
      var data = load();
      data.loi = input.value;
      save(data);
      if (!root.classList.contains("k3")) { stop(); at(3); }
    });
    buttons.forEach(function (b, n) {
      b.addEventListener("click", function () {
        stop();
        root.classList.add("kit-run", "kit-go");
        at(n + 1);
      });
    });
    root.querySelector("[data-replay]").addEventListener("click", play);
    var art = root.querySelector(".kit-art");
    var narrow = window.matchMedia("(max-width: 640px)");
    function frame() { art.setAttribute("viewBox", narrow.matches ? "250 90 800 540" : "0 0 1200 660"); }
    narrow.addEventListener("change", frame);
    frame();
    if (!calm) {
      stage.addEventListener("pointermove", function (e) {
        if (e.pointerType !== "mouse") return;
        var box = stage.getBoundingClientRect();
        stage.style.setProperty("--px", (((e.clientX - box.left) / box.width) * 2 - 1).toFixed(3));
      });
      stage.addEventListener("pointerleave", function () { stage.style.setProperty("--px", "0"); });
    }
    if (calm) { at(buttons.length); return; }
    rewind();
    new IntersectionObserver(function (list, watch) {
      if (!list[0].isIntersecting) return;
      watch.disconnect();
      play();
    }, { threshold: .45 }).observe(stage);
  })();

  (function () {
    var dial = document.querySelector("[data-dial]");
    if (!dial) return;
    var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var all = function (q) { return [].slice.call(dial.querySelectorAll(q)); };
    var face = dial.querySelector(".dial-face");
    var groups = [all(".dial-item"), all(".dial-mark"), all(".dial-core img")];
    var count = groups[0].length;
    var waiting = false;
    function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
    all("[data-go]").forEach(function (button) {
      button.addEventListener("click", function () {
        var box = dial.getBoundingClientRect();
        var at = Number(button.getAttribute("data-go")) / (count - 1);
        window.scrollTo({ top: window.pageYOffset + box.top + at * (box.height - window.innerHeight), behavior: calm ? "auto" : "smooth" });
      });
    });
    function draw() {
      waiting = false;
      var alt = calm || window.innerHeight < 560;
      dial.classList.toggle("alt", alt);
      if (alt) return;
      var box = dial.getBoundingClientRect();
      var f = clamp(-box.top / (box.height - window.innerHeight)) * (count - 1);
      var i = Math.min(Math.floor(f), count - 2);
      var t = clamp((f - i - 0.2) / 0.6);
      var at = i + t * t * (3 - 2 * t);
      var on = Math.round(at);
      face.style.setProperty("--r", (-at * 60) + "deg");
      groups.forEach(function (group) {
        group.forEach(function (el, n) { el.classList.toggle("on", n === on); });
      });
    }
    function ask() { if (!waiting) { waiting = true; window.requestAnimationFrame(draw); } }
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    draw();
  })();

  (function () {
    var wall = document.querySelector("[data-cw]");
    if (!wall) return;
    var items = [].slice.call(wall.querySelectorAll("[data-lit]"));
    var light = function (el) { el.classList.add("lit"); };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.IntersectionObserver) {
      items.forEach(light);
      return;
    }
    var seer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { light(e.target); seer.unobserve(e.target); } });
    }, { threshold: 0.35 });
    items.forEach(function (el) { seer.observe(el); });
  })();

  var note = document.getElementById("f-loi-nhan");
  if (note && !note.value) {
    var kept = load();
    var lines = [];
    if (kept.ten) lines.push("Tên người nhận: " + kept.ten);
    if (kept.loi) lines.push("Lời đề tặng: " + kept.loi);
    if (kept.tu) lines.push("Người tặng: " + kept.tu);
    if (lines.length) note.value = lines.join(String.fromCharCode(10));
  }


  /* Bộ sưu tập: mỗi lượt một phòng. Không có JavaScript thì hiện đủ. */
  var holder = document.querySelector("[data-rooms]");
  if (holder) {
    var rooms = holder.querySelectorAll("[data-room]");
    if (rooms.length > 1) {
      var current = 0;
      var bar = document.createElement("div");
      bar.className = "pager";
      var prev = makeButton("Lượt trước");
      var label = document.createElement("span");
      label.setAttribute("aria-live", "polite");
      var next = makeButton("Lượt tiếp");
      bar.appendChild(prev);
      bar.appendChild(label);
      bar.appendChild(next);
      holder.appendChild(bar);
      var show = function (index, scroll) {
        current = index;
        for (var i = 0; i < rooms.length; i++) rooms[i].hidden = i !== index;
        label.textContent = "Lượt " + (index + 1) + " / " + rooms.length;
        prev.disabled = index === 0;
        next.disabled = index === rooms.length - 1;
        if (scroll) holder.scrollIntoView();
      };
      prev.addEventListener("click", function () { show(current - 1, true); });
      next.addEventListener("click", function () { show(current + 1, true); });
      show(0, false);
    }
  }

  function makeButton(text) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "button";
    b.textContent = text;
    return b;
  }

  /* Biểu mẫu tư vấn: gửi thẳng vào Hộp thư đến của CRM để VT Gold duyệt. */
  var form = document.getElementById("tu-van");
  if (form) {
    var LEADS_URL = "https://crm-qtdv.vercel.app/api/leads/vtgold";
    var ketQua = document.getElementById("ket-qua");
    var nutGui = document.getElementById("gui");

    var guiTuVan = function (event) {
      event.preventDefault();

      var ten = document.getElementById("f-ten").value.trim();
      var lienHe = document.getElementById("f-lien-he").value.trim();
      if (!ten || !lienHe) {
        ketQua.className = "result is-error";
        ketQua.textContent = "Vui lòng nhập tên và số điện thoại hoặc email.";
        return;
      }

      var loaiSelect = document.getElementById("f-loai");
      var tacPhamSelect = document.getElementById("f-tac-pham");
      var loiNhan = document.getElementById("f-loi-nhan").value.trim();
      var gia = function (id) { var o = document.getElementById(id); return o ? o.value.trim() : ""; };
      var them = [];
      if (lienHe.length > 30) them.push("Liên hệ: " + lienHe);
      if (gia("f-don-vi")) them.push("Đơn vị: " + gia("f-don-vi"));
      if (gia("f-so-luong")) them.push("Số lượng: " + gia("f-so-luong"));
      if (gia("f-ngan-sach")) them.push("Ngân sách mỗi món: " + gia("f-ngan-sach"));
      if (gia("f-ngay")) them.push("Cần trước: " + gia("f-ngay").split("-").reverse().join("/"));
      if (them.length) loiNhan = them.join(" · ") + (loiNhan ? "\n" + loiNhan : "");
      var tacPhamText = tacPhamSelect.value ? tacPhamSelect.options[tacPhamSelect.selectedIndex].text : "";
      var interest = loaiSelect.options[loaiSelect.selectedIndex].text + (tacPhamText ? " · " + tacPhamText : "");

      if (window.VTG_ZALO) VTG_ZALO.bo();
      nutGui.disabled = true;
      ketQua.className = "result";
      ketQua.textContent = "Đang gửi...";

      fetch(LEADS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: ten,
          phone: lienHe,
          interest: interest,
          message: loiNhan,
          hp: document.getElementById("f-hp").value,
        }),
      })
        .then(function (res) {
          if (!res.ok) throw new Error("request failed");
          ketQua.className = "result";
          ketQua.textContent = "Đã gửi. VT Gold sẽ liên hệ lại sớm.";
          form.reset();
        })
        .catch(function () {
          ketQua.className = "result is-error";
          ketQua.textContent = "Gửi chưa thành công, vui lòng gọi trực tiếp 0904 866 869.";
          if (window.VTG_ZALO) VTG_ZALO.mo(ketQua, "Yêu cầu tư vấn quà tặng\nTên: " + ten + "\nLiên hệ: " + lienHe + "\nQuan tâm: " + interest + (loiNhan ? "\n" + loiNhan : ""));
        })
        .finally(function () {
          nutGui.disabled = false;
        });
    };

    form.addEventListener("submit", guiTuVan);
    nutGui.addEventListener("click", guiTuVan);
    var match = /[?&]tac-pham=([a-z0-9-]+)/.exec(window.location.search);
    if (match) {
      var select = document.getElementById("f-tac-pham");
      select.value = match[1];
      if (select.selectedIndex < 0) select.selectedIndex = 0;
    }
  }
})();

(function () {
  var box = document.querySelector("[data-tim]");
  if (!box) return;
  var o = box.querySelector("input"), kq = box.querySelector(".hd-kq"), up = box.getAttribute("data-up"), at = -1;
  function bo(s) {
    return " " + s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/[^a-z0-9]+/g, " ");
  }
  function co(chu, tu) { return tu.every(function (w) { return chu.indexOf(" " + w) > -1; }); }
  function dong() { kq.hidden = true; at = -1; }
  function ghi(cha, ten, chu) { var e = document.createElement(ten); e.textContent = chu || ""; cha.appendChild(e); return e; }
  function ve() {
    var tu = bo(o.value).split(" ").filter(Boolean);
    kq.textContent = "";
    at = -1;
    if (!tu.length) { kq.hidden = true; return; }
    var ds = (window.VTG_TIM || []).filter(function (m) { return co(bo(m.n + " " + m.v + " " + m.g + " " + (m.k || "")), tu); });
    ds.sort(function (a, b) { return (!!b.k - !!a.k) || (co(bo(b.n), tu) - co(bo(a.n), tu)) || (!!b.i - !!a.i); });
    ds.slice(0, 8).forEach(function (m) {
      var a = document.createElement("a");
      a.href = up + m.h;
      if (m.i) { var h = document.createElement("img"); h.src = m.i; h.alt = ""; a.appendChild(h); } else ghi(a, "i");
      var s = ghi(a, "span");
      ghi(s, "b", m.n);
      ghi(s, "small", m.v);
      kq.appendChild(a);
    });
    if (!ds.length) ghi(kq, "p", "Chưa thấy tác phẩm phù hợp. Gọi 0904 866 869 để được tư vấn.");
    else if (ds.length > 8) ghi(kq, "p", "Còn " + (ds.length - 8) + " mẫu khác. Gõ thêm để thu hẹp.");
    kq.hidden = false;
  }
  o.addEventListener("input", ve);
  o.addEventListener("focus", ve);
  o.addEventListener("keydown", function (e) {
    var a = kq.querySelectorAll("a");
    if (e.key === "Escape") { o.value = ""; dong(); o.blur(); return; }
    if ((e.key === "ArrowDown" || e.key === "ArrowUp") && a.length) {
      e.preventDefault();
      at = (at + (e.key === "ArrowDown" ? 1 : a.length - (at < 0 ? 0 : 1))) % a.length;
      [].forEach.call(a, function (x, i) { x.classList.toggle("on", i === at); });
      a[at].scrollIntoView({ block: "nearest" });
    }
    if (e.key === "Enter") { e.preventDefault(); if (a.length) a[at < 0 ? 0 : at].click(); }
  });
  box.addEventListener("submit", function (e) { e.preventDefault(); });
  kq.addEventListener("click", function (e) {
    if (e.target.closest("a")) { o.value = ""; dong(); o.blur(); }
  });
  document.addEventListener("click", function (e) { if (!box.contains(e.target)) dong(); });
})();

;(function(){var n=document.querySelector(".noi");if(!n)return;function x(){n.classList.toggle("xa",window.scrollY>500)}addEventListener("scroll",x,{passive:true});x()})();

(function(){var n=document.querySelector('.ns');if(!n)return;var b=n.querySelector('button'),p=n.querySelector('.ns-b');function mo(x){p.hidden=!x;b.setAttribute('aria-expanded',x)}
b.onclick=function(){mo(p.hidden)};p.addEventListener('click',function(e){if(e.target.closest('a'))mo(false)});document.addEventListener('click',function(e){if(!n.contains(e.target))mo(false)});document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!p.hidden){mo(false);b.focus()}})})();
