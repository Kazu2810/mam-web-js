/* ==========================================================================
   GIAO DIỆN DÙNG CHUNG BẢN JAVASCRIPT (Thanh tìm kiếm sống + Giỏ hàng thật + Toast)
   Chạy tự động trên mọi trang của dự án Măm!.
   ========================================================================== */
(function (global) {
  "use strict";

  var DL = global.MAM_DU_LIEU;
  var KHO = global.MAM_KHO;

  document.documentElement.classList.add("js-bat");

  function thoatHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ---- THÔNG BÁO NHANH (TOAST) ----
  var toastTimer = null;
  function hienThongBao(noiDung) {
    var hop = document.getElementById("js-toast");
    if (!hop) {
      hop = document.createElement("div");
      hop.id = "js-toast";
      hop.className = "js-toast";
      hop.setAttribute("role", "status");
      hop.setAttribute("aria-live", "polite");
      document.body.appendChild(hop);
    }
    hop.textContent = noiDung;
    hop.classList.add("js-toast-hien");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      hop.classList.remove("js-toast-hien");
    }, 2400);
  }

  // ---- ĐỒNG BỘ HUY HIỆU GIỎ HÀNG & ĐỊA CHỈ TRÊN HEADER ----
  function capNhatHeader() {
    var tong = KHO.tongSoLuong();
    var badges = document.querySelectorAll(".so-luong-gio");
    for (var i = 0; i < badges.length; i++) {
      badges[i].textContent = String(tong);
    }
    var dc = KHO.layDiaChi();
    var dcEl = document.querySelector(".dau-trang .o-dia-chi strong");
    if (dcEl && dc && dc.diaChi) {
      dcEl.textContent = dc.diaChi;
    }
  }

  function laTrangThanhVien() {
    return !!document.querySelector(".menu-tai-khoan");
  }

  function duongDanXacNhan() {
    if (laTrangThanhVien()) {
      return KHO.duongDan("don-va-thanh-toan (Dũng)/xac-nhan-thanh-vien.html");
    }
    return KHO.duongDan("mon-va-gio-hang (Đức)/xac-nhan-don.html");
  }

  // ---- MODAL GIỎ HÀNG THẬT TOÀN CỤC ----
  var modalGio = null;

  function taoModalGio() {
    if (modalGio) return modalGio;
    var el = document.createElement("div");
    el.id = "js-gio-modal";
    el.className = "js-gio-lop-phu";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML =
      '<div class="js-gio-nen" data-dong-gio="1"></div>' +
      '<div class="hop-noi-trang gio-hop js-gio-hop" role="dialog" aria-modal="true" aria-label="Giỏ hàng của bạn">' +
        '<div class="dau-hop-noi">' +
          '<h2>Giỏ hàng của bạn</h2>' +
          '<button type="button" class="nut-dong-hop js-nut-dong" data-dong-gio="1" aria-label="Đóng giỏ hàng">×</button>' +
        '</div>' +
        '<div id="js-gio-noi-dung"></div>' +
      '</div>';
    document.body.appendChild(el);

    el.addEventListener("click", function (e) {
      var target = e.target;
      if (target.closest("[data-dong-gio]")) {
        dongModalGio();
        return;
      }
      var btnTang = target.closest("[data-gio-tang]");
      if (btnTang) {
        var idT = btnTang.getAttribute("data-gio-tang");
        var gioT = KHO.layGioHang();
        for (var i = 0; i < gioT.length; i++) {
          if (gioT[i].id === idT) {
            KHO.datSoLuong(idT, gioT[i].soLuong + 1);
            break;
          }
        }
        veModalGio();
        phatSuKienGio();
        return;
      }
      var btnGiam = target.closest("[data-gio-giam]");
      if (btnGiam) {
        var idG = btnGiam.getAttribute("data-gio-giam");
        var gioG = KHO.layGioHang();
        for (var j = 0; j < gioG.length; j++) {
          if (gioG[j].id === idG) {
            KHO.datSoLuong(idG, gioG[j].soLuong - 1);
            break;
          }
        }
        veModalGio();
        phatSuKienGio();
        return;
      }
      var btnXoa = target.closest("[data-gio-xoa]");
      if (btnXoa) {
        KHO.xoaKhoiGio(btnXoa.getAttribute("data-gio-xoa"));
        veModalGio();
        phatSuKienGio();
      }
    });

    modalGio = el;
    return el;
  }

  function veModalGio() {
    var box = document.getElementById("js-gio-noi-dung");
    if (!box) return;
    var chiTiet = KHO.layChiTietGio();
    if (chiTiet.length === 0) {
      box.innerHTML =
        '<p class="gio-trong-tieu-de">Bạn chưa chọn món nào.</p>' +
        '<p class="gio-trong-mo-ta">Bấm nút + trên món ăn hoặc tìm nhanh ở thanh tìm kiếm để thêm vào giỏ.</p>' +
        '<div class="gio-nhom-nut">' +
          '<button type="button" class="gio-nut-phu" data-dong-gio="1">Đóng</button>' +
          '<a href="' + thoatHtml(KHO.duongDan("trang-chu-dang-nhap (Hưng)/tim-kiem.html")) + '" class="gio-nut-chinh">Khám phá thực đơn</a>' +
        '</div>';
      return;
    }

    var tamTinh = 0;
    var htmlMon = '<div class="js-gio-ds">';
    for (var i = 0; i < chiTiet.length; i++) {
      var item = chiTiet[i];
      tamTinh += item.thanhTien;
      htmlMon +=
        '<div class="gio-hang-mon">' +
          '<a href="' + thoatHtml(KHO.duongDan(item.mon.chiTiet)) + '">' +
            '<img src="' + thoatHtml(KHO.duongDan(item.mon.anh)) + '" alt="' + thoatHtml(item.mon.ten) + '" class="gio-anh-mon">' +
          '</a>' +
          '<div class="gio-thong-tin-mon">' +
            '<a href="' + thoatHtml(KHO.duongDan(item.mon.chiTiet)) + '" class="gio-ten-mon js-link-ten">' + thoatHtml(item.mon.ten) + '</a>' +
            '<p class="gio-phu-mon">' + thoatHtml(item.mon.quan) + ' · ' + DL.dinhDangTien(item.mon.gia) + '</p>' +
            '<div class="gio-hop-sl">' +
              '<button type="button" class="gio-nut-sl js-btn-sl" data-gio-giam="' + item.id + '" title="Giảm số lượng">−</button>' +
              '<span class="gio-so-sl">' + item.soLuong + '</span>' +
              '<button type="button" class="gio-nut-sl js-btn-sl" data-gio-tang="' + item.id + '" title="Tăng số lượng">+</button>' +
            '</div>' +
          '</div>' +
          '<div class="gio-cot-gia">' +
            '<span class="gia-tien gio-gia-mon">' + DL.dinhDangTien(item.thanhTien) + '</span>' +
            '<button type="button" class="gio-nut-xoa js-btn-xoa" data-gio-xoa="' + item.id + '">Xóa</button>' +
          '</div>' +
        '</div>';
    }
    htmlMon += '</div>';

    var dc = KHO.layDiaChi();
    box.innerHTML =
      htmlMon +
      '<hr class="gio-duong-ke">' +
      '<div class="gio-dong-tong">' +
        '<span>Tạm tính (' + KHO.tongSoLuong() + ' món)</span>' +
        '<span class="gia-tien">' + DL.dinhDangTien(tamTinh) + '</span>' +
      '</div>' +
      '<p class="gio-ghi-chu">Phí giao dự kiến tới ' + thoatHtml(dc.diaChi) + ': ' + DL.dinhDangTien(dc.phiGiao) + '.</p>' +
      '<div class="gio-nhom-nut">' +
        '<button type="button" class="gio-nut-phu" data-dong-gio="1">Chọn thêm</button>' +
        '<a href="' + thoatHtml(duongDanXacNhan()) + '" class="gio-nut-chinh">Tiến hành đặt hàng</a>' +
      '</div>';
  }

  function moModalGio() {
    taoModalGio();
    veModalGio();
    modalGio.classList.add("js-mo");
    modalGio.setAttribute("aria-hidden", "false");
  }

  function dongModalGio() {
    if (!modalGio) return;
    modalGio.classList.remove("js-mo");
    modalGio.setAttribute("aria-hidden", "true");
  }

  function phatSuKienGio() {
    capNhatHeader();
    document.dispatchEvent(new CustomEvent("mam:gio-thay-doi"));
  }

  function khoiTaoGioHangToanCuc() {
    capNhatHeader();
    document.addEventListener("click", function (e) {
      var nutGio = e.target.closest(".nut-gio-header");
      if (nutGio) {
        e.preventDefault();
        moModalGio();
        return;
      }
      var linkGio = e.target.closest('a[href="#gio-06"], a[href="#gio-07"], a[href="#gio-08"], a[href="#gio-09"]');
      if (linkGio && !linkGio.classList.contains("mon-nut-them") && !linkGio.classList.contains("trang-chu-ngay") && !linkGio.classList.contains("trang-chu-yt-nut-them")) {
        e.preventDefault();
        moModalGio();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        dongModalGio();
      }
    });
  }

  // ---- THANH TÌM KIẾM TRỰC TIẾP TRÊN HEADER ----
  function khoiTaoTimKiemHeader() {
    var linkTim = document.querySelector(".dau-trang .o-tim-kiem");
    if (!linkTim) return;

    var form = document.createElement("form");
    form.className = "o-tim-kiem js-o-tim-kiem";
    form.setAttribute("role", "search");
    form.setAttribute("autocomplete", "off");

    var iconSrc = KHO.duongDan("images/dung-chung/tim-a.svg");
    var existingImg = linkTim.querySelector("img");
    if (existingImg && existingImg.getAttribute("src")) {
      iconSrc = existingImg.getAttribute("src");
    }

    var params = new URLSearchParams(global.location.search || "");
    var tuKhoaBanDau = params.get("q") || "";

    form.innerHTML =
      '<img src="' + thoatHtml(iconSrc) + '" alt="" class="js-tim-icon">' +
      '<input type="search" class="js-tim-input" name="q" placeholder="Tìm món hoặc quán..." value="' + thoatHtml(tuKhoaBanDau) + '" aria-label="Tìm món ăn hoặc quán">' +
      '<button type="button" class="js-tim-xoa" aria-label="Xóa từ khóa" title="Xóa">×</button>' +
      '<button type="submit" class="js-tim-gui" aria-label="Tìm kiếm">Tìm</button>' +
      '<div class="js-tim-goi-y" hidden></div>';

    linkTim.parentNode.replaceChild(form, linkTim);

    var input = form.querySelector(".js-tim-input");
    var btnXoa = form.querySelector(".js-tim-xoa");
    var hopGoiY = form.querySelector(".js-tim-goi-y");

    function capNhatNutXoa() {
      btnXoa.style.visibility = input.value ? "visible" : "hidden";
    }
    capNhatNutXoa();

    function veGoiY(tuKhoa) {
      var kw = (tuKhoa || "").trim();
      var ketQua = DL.timKiemMon(kw, 0, 0);
      var hienThi = ketQua.slice(0, 7);

      if (ketQua.length === 0) {
        hopGoiY.innerHTML =
          '<div class="js-goi-y-trong">Không tìm thấy món phù hợp với “' + thoatHtml(kw) + '”.<br>Thử tìm: <strong>burger</strong>, <strong>gà</strong>, <strong>combo</strong>, <strong>KFC</strong>, <strong>trà đào</strong>...</div>';
        hopGoiY.hidden = false;
        return;
      }

      var tieuDe = kw
        ? 'Tìm thấy <strong>' + ketQua.length + ' món</strong> cho “' + thoatHtml(kw) + '”'
        : 'Gợi ý món nổi bật (' + DL.MON_AN.length + ' món)';

      var html = '<div class="js-goi-y-dau">' + tieuDe + '</div><div class="js-goi-y-ds">';
      for (var i = 0; i < hienThi.length; i++) {
        var m = hienThi[i];
        html +=
          '<div class="js-goi-y-dong">' +
            '<a class="js-goi-y-link" href="' + thoatHtml(KHO.duongDan(m.chiTiet)) + '">' +
              '<img src="' + thoatHtml(KHO.duongDan(m.anh)) + '" alt="' + thoatHtml(m.ten) + '">' +
              '<span class="js-goi-y-info"><strong>' + thoatHtml(m.ten) + '</strong><small>' + thoatHtml(m.quan) + ' · ' + thoatHtml(m.loai) + '</small></span>' +
              '<span class="js-goi-y-gia">' + DL.dinhDangTien(m.gia) + '</span>' +
            '</a>' +
            '<button type="button" class="js-goi-y-them" data-tim-them="' + m.id + '" title="Thêm nhanh vào giỏ">+</button>' +
          '</div>';
      }
      html += '</div>';

      var linkTrangTim = KHO.duongDan("trang-chu-dang-nhap (Hưng)/tim-kiem.html") +
        (kw ? "?q=" + encodeURIComponent(kw) : "");
      html +=
        '<a class="js-goi-y-tat-ca" href="' + thoatHtml(linkTrangTim) + '">Xem toàn bộ ' + ketQua.length + ' kết quả trên trang tìm kiếm →</a>';

      hopGoiY.innerHTML = html;
      hopGoiY.hidden = false;
    }

    input.addEventListener("focus", function () {
      veGoiY(input.value);
    });

    input.addEventListener("input", function () {
      capNhatNutXoa();
      veGoiY(input.value);
      document.dispatchEvent(new CustomEvent("mam:tim-kiem", { detail: { tuKhoa: input.value } }));
    });

    btnXoa.addEventListener("click", function () {
      input.value = "";
      capNhatNutXoa();
      input.focus();
      veGoiY("");
      document.dispatchEvent(new CustomEvent("mam:tim-kiem", { detail: { tuKhoa: "" } }));
    });

    hopGoiY.addEventListener("click", function (e) {
      var btnThem = e.target.closest("[data-tim-them]");
      if (!btnThem) return;
      e.preventDefault();
      e.stopPropagation();
      var kq = KHO.themVaoGio(btnThem.getAttribute("data-tim-them"), 1);
      if (kq) {
        phatSuKienGio();
        hienThongBao("✓ Đã thêm " + kq.mon.ten + " vào giỏ (" + kq.tongSoLuong + " món)");
      }
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var kw = input.value.trim();
      var dangOTimKiem = !!document.querySelector(".trang-chu-tim");
      if (dangOTimKiem) {
        hopGoiY.hidden = true;
        document.dispatchEvent(new CustomEvent("mam:tim-kiem", { detail: { tuKhoa: kw } }));
      } else {
        var dich = KHO.duongDan("trang-chu-dang-nhap (Hưng)/tim-kiem.html") +
          (kw ? "?q=" + encodeURIComponent(kw) : "");
        global.location.href = dich;
      }
    });

    document.addEventListener("click", function (e) {
      if (!form.contains(e.target)) {
        hopGoiY.hidden = true;
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        hopGoiY.hidden = true;
      }
    });
  }

  global.MAM_UI = {
    thoatHtml: thoatHtml,
    hienThongBao: hienThongBao,
    capNhatHeader: capNhatHeader,
    moModalGio: moModalGio,
    dongModalGio: dongModalGio,
    phatSuKienGio: phatSuKienGio,
    khoiTaoTimKiemHeader: khoiTaoTimKiemHeader,
    khoiTaoGioHangToanCuc: khoiTaoGioHangToanCuc
  };
})(window);
