/* Nút Xoay 3D trên trang xem sản phẩm: chỉ tải mô hình khi người xem bấm */
(function () {
  function dong(v) {
    var f = v.querySelector("iframe.khung3d");
    if (!f) return;
    f.remove();
    var b = v.querySelector(".xoay3d");
    b.textContent = "Xoay 3D";
    b.setAttribute("aria-pressed", "false");
  }
  document.addEventListener("click", function (e) {
    var nut = e.target.closest(".xoay3d"), v;
    if (nut) {
      v = nut.closest("[data-viewer]");
      if (v.querySelector("iframe.khung3d")) return dong(v);
      var f = document.createElement("iframe");
      f.className = "khung3d";
      f.src = nut.getAttribute("data-3d");
      f.title = "Mô hình 3D: " + v.querySelector(".shot").alt;
      v.querySelector(".frame").appendChild(f);
      nut.textContent = "Xem ảnh";
      nut.setAttribute("aria-pressed", "true");
      return;
    }
    if (e.target.closest(".angle")) { v = e.target.closest("[data-viewer]"); if (v) dong(v); }
    if (e.target.closest("[data-pick]")) [].forEach.call(document.querySelectorAll("[data-viewer]"), dong);
  }, true);
})();
