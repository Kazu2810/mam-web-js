/* ==========================================================================
   BỘ ĐIỀU KHIỂN ỨNG DỤNG MĂM! (PHIÊN BẢN JAVASCRIPT)
   Liên kết dữ liệu món, tính toán giá, lọc 3 chiều, yêu thích, đặt hàng & tra cứu đơn.
   ========================================================================== */
(function (global) {
  "use strict";

  var DL = global.MAM_DU_LIEU;
  var KHO = global.MAM_KHO;
  var UI = global.MAM_UI;

  // ---- 1. TRANG CHỦ (index.html & trang-chu-thanh-vien.html) ----
  function khoiTaoTrangChu() {
    var main = document.querySelector(".trang-chu-nha");
    if (!main) return;

    var cards = main.querySelectorAll(".trang-chu-the-mon");
    for (var i = 0; i < cards.length; i++) {
      (function (card) {
        var link = card.querySelector("a.trang-chu-xem");
        var mon = DL.timMonTheoHref(link ? link.getAttribute("href") : "");
        if (!mon) return;
        card.setAttribute("data-mon-id", mon.id);

        // Chặn bấm nút + của bộ radio CSS cũ để thêm vào giỏ hàng thật (localStorage)
        var labels = card.querySelectorAll("label.trang-chu-them");
        for (var j = 0; j < labels.length; j++) {
          labels[j].addEventListener("click", function (e) {
            e.preventDefault();
            var kq = KHO.themVaoGio(mon.id, 1);
            if (kq) {
              UI.phatSuKienGio();
              UI.hienThongBao("✓ Đã thêm " + mon.ten + " vào giỏ (" + kq.tongSoLuong + " món)");
            }
          });
        }
      })(cards[i]);
    }

    var nutDatNgay = main.querySelector(".trang-chu-ngay");
    if (nutDatNgay) {
      nutDatNgay.addEventListener("click", function (e) {
        e.preventDefault();
        KHO.themVaoGio("m1", 1);
        UI.phatSuKienGio();
        UI.moModalGio();
      });
    }
  }

  // ---- 2. TRANG TÌM KIẾM & LỌC 3 CHIỀU (tim-kiem.html) ----
  function khoiTaoTimKiem() {
    var form = document.querySelector(".trang-chu-tim");
    if (!form) return;

    var cards = form.querySelectorAll(".trang-chu-the-mon");
    var boxDem = form.querySelector(".trang-chu-dem");
    var grid = form.querySelector(".trang-chu-luoi");
    var params = new URLSearchParams(global.location.search || "");
    var tuKhoaHienTai = (params.get("q") || "").trim();
    var hangParam = DL.boDau(params.get("hang") || "");
    var danhMucParam = DL.boDau(params.get("danh-muc") || "");

    // Hỗ trợ mở link theo ?hang=KFC hoặc ?danh-muc=Burger giống ABOPC
    if (hangParam) {
      var mapHang = { "mam": 1, "mam!": 1, "kfc": 2, "mcdonalds": 3, "mcdonald's": 3, "burger king": 4, "jollibee": 5 };
      var hid = mapHang[hangParam] || Number(hangParam) || 0;
      if (hid) {
        var rHang = document.getElementById("tc-q" + hid);
        if (rHang) rHang.checked = true;
      }
    }
    if (danhMucParam) {
      var mapLoai = { "combo": 1, "burger": 2, "ga ran": 3, "an kem": 4, "do uong": 5 };
      var lid = mapLoai[danhMucParam] || Number(danhMucParam) || 0;
      if (lid) {
        var rLoai = document.getElementById("tc-m" + lid);
        if (rLoai) rLoai.checked = true;
      }
    }

    // Tạo ô hiển thị kết quả đếm động và khung không tìm thấy
    var demDong = document.createElement("div");
    demDong.className = "js-tim-dem";
    if (boxDem) {
      boxDem.style.display = "none";
      boxDem.parentNode.insertBefore(demDong, boxDem.nextSibling);
    }

    var hopTrong = document.createElement("div");
    hopTrong.className = "js-tim-trong";
    hopTrong.hidden = true;
    hopTrong.innerHTML =
      '<h3>Không tìm thấy món ăn phù hợp</h3>' +
      '<p>Thử đổi từ khóa khác hoặc bấm <strong>Xóa bộ lọc</strong> để xem đủ 32 món.</p>';
    if (grid) {
      grid.parentNode.insertBefore(hopTrong, grid.nextSibling);
    }

    // Gắn data-mon-id, đồng bộ tim yêu thích và nút Đặt hàng cho từng thẻ món
    var danhSachThe = [];
    for (var i = 0; i < cards.length; i++) {
      (function (card) {
        var link = card.querySelector("a.trang-chu-xem");
        var mon = DL.timMonTheoHref(link ? link.getAttribute("href") : "");
        if (!mon) return;
        card.setAttribute("data-mon-id", mon.id);
        danhSachThe.push({ card: card, mon: mon });

        // Đồng bộ trạng thái yêu thích ♥
        var cbTim = card.querySelector("input.trang-chu-thich");
        if (cbTim) {
          cbTim.checked = KHO.laYeuThich(mon.id);
          cbTim.addEventListener("change", function () {
            var kq = KHO.batTatYeuThich(mon.id);
            UI.hienThongBao(kq.daThich
              ? "♥ Đã lưu " + mon.ten + " vào Món yêu thích"
              : "Đã bỏ " + mon.ten + " khỏi Món yêu thích");
          });
        }

        // Nút Đặt hàng thêm trực tiếp vào giỏ hàng thật
        var datLabels = card.querySelectorAll("label.trang-chu-dat");
        for (var j = 0; j < datLabels.length; j++) {
          datLabels[j].addEventListener("click", function (e) {
            e.preventDefault();
            var kq = KHO.themVaoGio(mon.id, 1);
            if (kq) {
              UI.phatSuKienGio();
              UI.hienThongBao("✓ Đã thêm " + mon.ten + " vào giỏ (" + kq.tongSoLuong + " món)");
            }
          });
        }
      })(cards[i]);
    }

    function layLoaiDangChon() {
      for (var n = 1; n <= 5; n++) {
        var r = document.getElementById("tc-m" + n);
        if (r && r.checked) return n;
      }
      return 0;
    }

    function layHangDangChon() {
      for (var n = 1; n <= 5; n++) {
        var r = document.getElementById("tc-q" + n);
        if (r && r.checked) return n;
      }
      return 0;
    }

    function locDanhSach() {
      var loaiId = layLoaiDangChon();
      var hangId = layHangDangChon();
      var khop = DL.timKiemMon(tuKhoaHienTai, loaiId, hangId);
      var mapKhop = {};
      for (var k = 0; k < khop.length; k++) mapKhop[khop[k].id] = true;

      var soHien = 0;
      for (var i = 0; i < danhSachThe.length; i++) {
        var ok = !!mapKhop[danhSachThe[i].mon.id];
        danhSachThe[i].card.classList.toggle("js-an-the", !ok);
        if (ok) soHien++;
      }

      var moTa = soHien + " món";
      if (tuKhoaHienTai) {
        moTa += ' khớp với “' + tuKhoaHienTai + '”';
      }
      demDong.textContent = moTa;
      hopTrong.hidden = soHien > 0;
    }

    // Lắng nghe thay đổi từ thanh tìm kiếm trên header
    document.addEventListener("mam:tim-kiem", function (e) {
      tuKhoaHienTai = (e.detail && e.detail.tuKhoa ? e.detail.tuKhoa : "").trim();
      locDanhSach();
    });

    // Lắng nghe thay đổi danh mục & quán
    var radios = form.querySelectorAll('input[name="m"], input[name="q"]');
    for (var r = 0; r < radios.length; r++) {
      radios[r].addEventListener("change", locDanhSach);
    }

    // Nút Xóa bộ lọc: đặt lại cả từ khóa, danh mục và quán
    var nutReset = form.querySelector('button[type="reset"]');
    if (nutReset) {
      nutReset.addEventListener("click", function () {
        tuKhoaHienTai = "";
        var headerInput = document.querySelector(".js-tim-input");
        if (headerInput) {
          headerInput.value = "";
          var btnXoa = document.querySelector(".js-tim-xoa");
          if (btnXoa) btnXoa.style.visibility = "hidden";
        }
        setTimeout(locDanhSach, 0);
      });
    }

    locDanhSach();
  }

  // ---- 3. TRANG CHI TIẾT MÓN (35 trang trong mon-va-gio-hang (Đức)/chi-tiet/) ----
  function khoiTaoChiTietMon() {
    var sec = document.querySelector(".mon-chi-tiet");
    if (!sec) return;

    var file = (global.location.pathname || "").split("/").pop();
    var mon = DL.timMonTheoFile(file);
    if (!mon) {
      var tenH1 = sec.querySelector(".mon-ten-mon");
      if (tenH1) {
        var tim = DL.timKiemMon(tenH1.textContent, 0, 0);
        if (tim.length > 0) mon = tim[0];
      }
    }
    if (!mon) return;

    // 3a. Thêm nút yêu thích ♥ ngay góc trên bên phải khối thông tin món
    var cotInfo = sec.querySelector(".mon-cot-thong-tin");
    var danhMucEl = sec.querySelector(".mon-danh-muc");
    if (cotInfo && danhMucEl) {
      var hangDau = document.createElement("div");
      hangDau.className = "js-ct-hang-dau";
      danhMucEl.parentNode.insertBefore(hangDau, danhMucEl);
      hangDau.appendChild(danhMucEl);
      danhMucEl.textContent = mon.loai + " · " + mon.quan;

      var nutTim = document.createElement("button");
      nutTim.type = "button";
      nutTim.className = "js-ct-yeu-thich";
      function capNhatTim() {
        var co = KHO.laYeuThich(mon.id);
        nutTim.classList.toggle("js-da-thich", co);
        nutTim.textContent = co ? "♥ Đã thích" : "♡ Yêu thích";
      }
      capNhatTim();
      nutTim.addEventListener("click", function () {
        var kq = KHO.batTatYeuThich(mon.id);
        capNhatTim();
        UI.hienThongBao(kq.daThich ? "♥ Đã lưu vào Món yêu thích" : "Đã bỏ khỏi Món yêu thích");
      });
      hangDau.appendChild(nutTim);
    }

    // 3b. Bộ chọn số lượng động (1–20) + tính tiền trực tiếp trên nút Thêm vào giỏ
    var soLuong = 1;
    var hopSl = sec.querySelector(".mon-hop-sl");
    var nutThem = sec.querySelector(".mon-nut-them");
    var oGiaNut = nutThem ? nutThem.lastElementChild : null;

    function capNhatGiaChiTiet() {
      if (oGiaNut) {
        oGiaNut.textContent = DL.dinhDangTien(mon.gia * soLuong);
      }
    }

    if (hopSl) {
      hopSl.innerHTML =
        '<button type="button" class="mon-nut-sl js-ct-giam" aria-label="Giảm số lượng">−</button>' +
        '<span class="mon-so-sl js-ct-so">1</span>' +
        '<button type="button" class="mon-nut-sl js-ct-tang" aria-label="Tăng số lượng">+</button>';

      var btnGiam = hopSl.querySelector(".js-ct-giam");
      var btnTang = hopSl.querySelector(".js-ct-tang");
      var spanSo = hopSl.querySelector(".js-ct-so");

      function veSo() {
        spanSo.textContent = String(soLuong);
        btnGiam.disabled = soLuong <= 1;
        btnGiam.classList.toggle("mon-sl-khoa", soLuong <= 1);
        btnTang.disabled = soLuong >= 20;
        btnTang.classList.toggle("mon-sl-khoa", soLuong >= 20);
        capNhatGiaChiTiet();
      }
      veSo();

      btnGiam.addEventListener("click", function () {
        if (soLuong > 1) { soLuong--; veSo(); }
      });
      btnTang.addEventListener("click", function () {
        if (soLuong < 20) { soLuong++; veSo(); }
      });
    }

    if (nutThem) {
      nutThem.addEventListener("click", function (e) {
        e.preventDefault();
        var kq = KHO.themVaoGio(mon.id, soLuong);
        if (kq) {
          UI.phatSuKienGio();
          UI.hienThongBao("✓ Đã thêm " + soLuong + " × " + mon.ten + " vào giỏ");
          UI.moModalGio();
        }
      });
    }

    // 3c. Gửi đánh giá thật và lưu theo từng món
    var cotTraiDg = document.querySelector(".mon-cot-dg-trai");
    var cotPhaiDg = document.querySelector(".mon-cot-dg-phai");
    if (cotTraiDg && cotPhaiDg) {
      var diemEl = cotTraiDg.querySelector(".mon-diem-so");
      var demBlEl = cotTraiDg.querySelector(".mon-chu-phu");

      function veDanhGiaLuu() {
        var cu = cotTraiDg.querySelectorAll(".js-bl-moi");
        for (var i = 0; i < cu.length; i++) cu[i].remove();

        var ds = KHO.layDanhGia(mon.id);
        var tongSao = 5 + 4; // 2 bình luận gốc (5★ và 4★)
        var tongBl = 2 + ds.length;
        var dauDg = cotTraiDg.querySelector(".mon-dau-dg");

        for (var j = ds.length - 1; j >= 0; j--) {
          var dg = ds[j];
          tongSao += dg.sao;
          var art = document.createElement("article");
          art.className = "mon-binh-luan js-bl-moi";
          var saoVang = new Array(dg.sao + 1).join("★");
          var saoXam = new Array(6 - dg.sao).join("★");
          art.innerHTML =
            '<div class="mon-bl-dau">' +
              '<strong class="mon-ten-khach">' + UI.thoatHtml(dg.ten) + '</strong>' +
              '<span class="mon-bl-sao"><span class="mon-sao-vang">' + saoVang + '</span>' +
              (saoXam ? '<span class="mon-sao-xam">' + saoXam + '</span>' : '') + '</span>' +
            '</div>' +
            '<p class="mon-bl-noi-dung">' + UI.thoatHtml(dg.noiDung) + '</p>';
          if (dauDg && dauDg.nextSibling) {
            cotTraiDg.insertBefore(art, dauDg.nextSibling);
          } else {
            cotTraiDg.appendChild(art);
          }
        }

        if (diemEl) {
          var tb = (tongSao / tongBl).toFixed(1).replace(".", ",");
          diemEl.innerHTML = '<span class="mon-sao-vang">★</span> ' + tb + '/5';
        }
        if (demBlEl) {
          demBlEl.textContent = tongBl + " bình luận";
        }
      }
      veDanhGiaLuu();

      var nutGui = cotPhaiDg.querySelector("label.mon-nut-gui");
      if (nutGui) {
        nutGui.addEventListener("click", function (e) {
          e.preventDefault();
          var saoChon = 5;
          for (var s = 1; s <= 5; s++) {
            var rs = document.getElementById("mon-sao-" + s);
            if (rs && rs.checked) saoChon = s;
          }
          var nxText = "Món ngon, đóng gói kỹ!";
          var nxLabels = ["Ngon", "Gói kỹ", "Giao nhanh", "Cần cải thiện"];
          for (var n = 1; n <= 4; n++) {
            var rn = document.getElementById("mon-nx-" + n);
            if (rn && rn.checked) nxText = nxLabels[n - 1] + " — Đánh giá từ khách hàng.";
          }
          KHO.themDanhGia(mon.id, saoChon, nxText);
          veDanhGiaLuu();
          UI.hienThongBao("✓ Đã gửi đánh giá " + saoChon + " sao cho " + mon.ten);
        });
      }
    }
  }

  // ---- 4. TRANG MÓN YÊU THÍCH (trang-chu-dang-nhap (Hưng)/yeu-thich.html) ----
  function khoiTaoYeuThich() {
    var trang = document.querySelector(".trang-chu-yt-trang");
    if (!trang) return;

    var luoi = trang.querySelector(".trang-chu-yt-luoi");
    var trong = trang.querySelector(".trang-chu-yt-trong");
    if (!luoi) return;

    function veYeuThich() {
      var ids = KHO.layYeuThich();
      if (ids.length === 0) {
        luoi.innerHTML = "";
        if (trong) trong.style.display = "block";
        return;
      }
      if (trong) trong.style.display = "none";

      var html = "";
      for (var i = 0; i < ids.length; i++) {
        var m = DL.timMonTheoId(ids[i]);
        if (!m) continue;
        html +=
          '<article class="trang-chu-yt-the">' +
            '<a href="' + UI.thoatHtml(KHO.duongDan(m.chiTiet)) + '">' +
              '<img class="trang-chu-yt-anh" src="' + UI.thoatHtml(KHO.duongDan(m.anh)) + '" alt="' + UI.thoatHtml(m.ten) + '">' +
            '</a>' +
            '<div class="trang-chu-yt-than">' +
              '<span class="trang-chu-yt-quan">' + UI.thoatHtml(m.quan + " · " + m.loai) + '</span>' +
              '<a href="' + UI.thoatHtml(KHO.duongDan(m.chiTiet)) + '" class="trang-chu-yt-ten">' + UI.thoatHtml(m.ten) + '</a>' +
              '<div class="trang-chu-yt-gia">' + DL.dinhDangTien(m.gia) + '</div>' +
              '<div class="trang-chu-yt-nut-nhom">' +
                '<button type="button" class="trang-chu-yt-nut-them js-yt-them" data-yt-them="' + m.id + '">Thêm vào giỏ</button>' +
                '<button type="button" class="trang-chu-yt-nut-bo js-yt-bo" data-yt-bo="' + m.id + '" title="Bỏ yêu thích">Bỏ ♥</button>' +
              '</div>' +
            '</div>' +
          '</article>';
      }
      luoi.innerHTML = html;
    }

    luoi.addEventListener("click", function (e) {
      var btnThem = e.target.closest("[data-yt-them]");
      if (btnThem) {
        var kq = KHO.themVaoGio(btnThem.getAttribute("data-yt-them"), 1);
        if (kq) {
          UI.phatSuKienGio();
          UI.hienThongBao("✓ Đã thêm " + kq.mon.ten + " vào giỏ (" + kq.tongSoLuong + " món)");
        }
        return;
      }
      var btnBo = e.target.closest("[data-yt-bo]");
      if (btnBo) {
        var id = btnBo.getAttribute("data-yt-bo");
        var mon = DL.timMonTheoId(id);
        KHO.batTatYeuThich(id);
        veYeuThich();
        if (mon) UI.hienThongBao("Đã bỏ " + mon.ten + " khỏi danh sách yêu thích");
      }
    });

    veYeuThich();
  }

  // ---- 5. CÁC TRANG XÁC NHẬN ĐƠN HÀNG (tính toán giá, SL, phí giao, mã giảm giá, tạo đơn thật) ----
  function khoiTaoXacNhanDon() {
    var hopGio = document.querySelector(".don-hang-gio") || document.querySelector(".xac-nhan-tom-tat");
    if (!hopGio) return;

    // Nếu trang hiện tại là bản Công ty thì mặc định địa chỉ Công ty (25.000đ) nếu người dùng chưa đổi
    var path = (global.location.pathname || "").toLowerCase();
    if (path.indexOf("cong-ty") !== -1) {
      KHO.luuDiaChi(DL.DIA_CHI_MAC_DINH[1]);
    }

    // Nếu giỏ hàng đang trống khi mở thẳng trang xác nhận từ mục lục, tự nạp sẵn 1 Combo bò đôi để dễ thử
    if (KHO.layGioHang().length === 0) {
      KHO.themVaoGio("m1", 1);
      UI.capNhatHeader();
    }

    // Tìm liên kết đích khi bấm Đặt hàng
    var nutDatGoc = hopGio.querySelector('a.nut-chinh, a.xac-nhan-nut-dat');
    var dichDatHang = nutDatGoc ? nutDatGoc.getAttribute("href") : KHO.duongDan("don-va-thanh-toan (Dũng)/dat-hang-thanh-cong.html");

    // Ẩn khung chọn mã cũ bên dưới (nếu có) vì bản JS gắn ô nhập + chọn mã trực tiếp trong khối tính tiền
    var hopMaCu = document.querySelector(".don-hang-hop-chon-ma");
    if (hopMaCu) hopMaCu.style.display = "none";

    // Đồng bộ khối địa chỉ bên trái (nếu có) và thêm nút đổi nhanh Nhà riêng / Công ty
    var oDiaChi = document.querySelector(".don-hang-o-dia-chi");
    function capNhatDiaChiTrai() {
      if (!oDiaChi) return;
      var dc = KHO.layDiaChi();
      var tenEl = oDiaChi.querySelector(".don-hang-nguoi-nhan-ten");
      var loaiEl = oDiaChi.querySelector(".don-hang-loai-dia-chi");
      var pList = oDiaChi.querySelectorAll("p");
      if (tenEl) tenEl.textContent = dc.nguoiNhan;
      if (loaiEl) loaiEl.textContent = dc.nhan;
      if (pList[0]) pList[0].textContent = dc.diaChi;
      if (pList[1] && pList[1].classList.contains("don-hang-ghi-chu-dia-chi")) {
        pList[1].textContent = dc.ghiChu || "";
      }
      var tgEl = oDiaChi.querySelector(".don-hang-thoi-gian strong");
      if (tgEl) tgEl.textContent = dc.thoiGian || "20–30 phút";
      UI.capNhatHeader();
    }

    if (oDiaChi && !oDiaChi.querySelector(".js-doi-dc-nhanh")) {
      var barDc = document.createElement("div");
      barDc.className = "js-doi-dc-nhanh";
      barDc.innerHTML =
        '<span>Chuyển nhanh nơi giao:</span>' +
        '<button type="button" class="js-dc-chip" data-chon-dc="0">Nhà riêng · 15.000đ</button>' +
        '<button type="button" class="js-dc-chip" data-chon-dc="1">Công ty · 25.000đ</button>';
      oDiaChi.appendChild(barDc);
      barDc.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-chon-dc]");
        if (!btn) return;
        var idx = Number(btn.getAttribute("data-chon-dc"));
        KHO.luuDiaChi(DL.DIA_CHI_MAC_DINH[idx]);
        capNhatDiaChiTrai();
        veXacNhan();
        UI.hienThongBao("✓ Đã đổi địa chỉ giao sang " + DL.DIA_CHI_MAC_DINH[idx].nhan);
      });
    }

    // Tạo vùng nhập/chọn mã giảm giá và tóm tắt đơn động ngay trong hopGio
    function veXacNhan() {
      var dc = KHO.layDiaChi();
      var kq = KHO.tinhToanDon(KHO.layGioHang(), dc, KHO.layMaGiam());

      // Đánh dấu chip địa chỉ đang chọn
      var dcChips = document.querySelectorAll("[data-chon-dc]");
      for (var c = 0; c < dcChips.length; c++) {
        var idx = Number(dcChips[c].getAttribute("data-chon-dc"));
        dcChips[c].classList.toggle("js-dc-active", DL.DIA_CHI_MAC_DINH[idx].id === dc.id);
      }

      var htmlMon = "";
      if (kq.chiTiet.length === 0) {
        htmlMon =
          '<div class="js-xn-trong">' +
            '<p>Giỏ hàng đang trống.</p>' +
            '<a href="' + UI.thoatHtml(KHO.duongDan("index.html")) + '" class="nut nut-phu">← Quay lại chọn món</a>' +
          '</div>';
      } else {
        for (var i = 0; i < kq.chiTiet.length; i++) {
          var item = kq.chiTiet[i];
          htmlMon +=
            '<div class="don-hang-gio-mon js-xn-mon">' +
              '<img class="don-hang-gio-anh" src="' + UI.thoatHtml(KHO.duongDan(item.mon.anh)) + '" alt="' + UI.thoatHtml(item.mon.ten) + '">' +
              '<div class="js-xn-mon-info">' +
                '<h3 class="don-hang-gio-ten">' + UI.thoatHtml(item.mon.ten) + '</h3>' +
                '<div class="js-xn-mon-phu">' + UI.thoatHtml(item.mon.quan) + ' · ' + DL.dinhDangTien(item.mon.gia) + '</div>' +
                '<div class="don-hang-sl-nho">' +
                  '<button type="button" class="don-hang-sl-nut js-xn-giam" data-xn-giam="' + item.id + '" title="Giảm số lượng">−</button>' +
                  '<span class="don-hang-sl-so">' + item.soLuong + '</span>' +
                  '<button type="button" class="don-hang-sl-nut js-xn-tang" data-xn-tang="' + item.id + '" title="Tăng số lượng">+</button>' +
                '</div>' +
              '</div>' +
              '<div class="js-xn-mon-phai">' +
                '<strong>' + DL.dinhDangTien(item.thanhTien) + '</strong>' +
                '<button type="button" class="js-xn-xoa" data-xn-xoa="' + item.id + '">Xóa</button>' +
              '</div>' +
            '</div>';
        }
      }

      var dongGiamHtml = "";
      if (kq.maHopLe && kq.giamGia > 0) {
        dongGiamHtml =
          '<div class="don-hang-dong js-dong-giam">' +
            '<span>Giảm giá (' + UI.thoatHtml(kq.maCode) + ')</span>' +
            '<span>−' + DL.dinhDangTien(kq.giamGia) + '</span>' +
          '</div>';
      }

      var canhBaoHtml = kq.canhBaoMa
        ? '<p class="js-canh-bao-ma">' + UI.thoatHtml(kq.canhBaoMa) + '</p>'
        : '';

      var dsMa = ["MAM10", "FREESHIP", "COMBO20", "MAM30"];
      var chipMaHtml = '<div class="js-ma-chips">';
      for (var m = 0; m < dsMa.length; m++) {
        var code = dsMa[m];
        var dangChon = kq.maCode === code;
        chipMaHtml +=
          '<button type="button" class="js-ma-chip' + (dangChon ? ' js-ma-active' : '') + '" data-chon-ma="' + (dangChon ? '' : code) + '">' +
            code +
          '</button>';
      }
      chipMaHtml += '</div>';

      hopGio.innerHTML =
        '<div class="don-hang-dong">' +
          '<h2 class="don-hang-tieu-de-muc">Đơn hàng (' + KHO.tongSoLuong() + ' món)</h2>' +
          '<button type="button" class="don-hang-chu-do js-link-nut" data-mo-gio="1">Sửa giỏ hàng</button>' +
        '</div>' +
        htmlMon +
        '<div class="js-hop-nhap-ma">' +
          '<label for="js-o-ma-giam"><strong>Mã giảm giá</strong></label>' +
          '<div class="js-nhap-ma-hang">' +
            '<input id="js-o-ma-giam" type="text" class="o-nhap" placeholder="Nhập mã (VD: MAM10)" value="' + UI.thoatHtml(kq.maCode) + '">' +
            '<button type="button" class="nut nut-phu js-ap-ma">Áp dụng</button>' +
          '</div>' +
          chipMaHtml +
          canhBaoHtml +
        '</div>' +
        '<div class="don-hang-gio-tien">' +
          '<div class="don-hang-dong"><span>Tạm tính</span><span>' + DL.dinhDangTien(kq.tamTinh) + '</span></div>' +
          '<div class="don-hang-dong"><span>Phí giao hàng (' + UI.thoatHtml(dc.nhan) + ')</span><span>' + DL.dinhDangTien(kq.phiGiao) + '</span></div>' +
          dongGiamHtml +
        '</div>' +
        '<div class="don-hang-dong don-hang-tong-cong">' +
          '<span>Tổng cộng</span>' +
          '<span class="don-hang-tong-cong-tien">' + DL.dinhDangTien(kq.tongCong) + '</span>' +
        '</div>' +
        '<button type="button" class="nut nut-chinh don-hang-nut don-hang-nut-rong js-nut-dat-hang"' + (kq.chiTiet.length === 0 ? ' disabled' : '') + '>' +
          'Đặt hàng · ' + DL.dinhDangTien(kq.tongCong) + ' →' +
        '</button>';
    }

    hopGio.addEventListener("click", function (e) {
      if (e.target.closest("[data-mo-gio]")) {
        UI.moModalGio();
        return;
      }
      var btnTang = e.target.closest("[data-xn-tang]");
      if (btnTang) {
        var idT = btnTang.getAttribute("data-xn-tang");
        var gioT = KHO.layGioHang();
        for (var i = 0; i < gioT.length; i++) {
          if (gioT[i].id === idT) { KHO.datSoLuong(idT, gioT[i].soLuong + 1); break; }
        }
        UI.phatSuKienGio();
        veXacNhan();
        return;
      }
      var btnGiam = e.target.closest("[data-xn-giam]");
      if (btnGiam) {
        var idG = btnGiam.getAttribute("data-xn-giam");
        var gioG = KHO.layGioHang();
        for (var j = 0; j < gioG.length; j++) {
          if (gioG[j].id === idG) { KHO.datSoLuong(idG, gioG[j].soLuong - 1); break; }
        }
        UI.phatSuKienGio();
        veXacNhan();
        return;
      }
      var btnXoa = e.target.closest("[data-xn-xoa]");
      if (btnXoa) {
        KHO.xoaKhoiGio(btnXoa.getAttribute("data-xn-xoa"));
        UI.phatSuKienGio();
        veXacNhan();
        return;
      }
      var btnChip = e.target.closest("[data-chon-ma]");
      if (btnChip) {
        var code = btnChip.getAttribute("data-chon-ma");
        KHO.luuMaGiam(code);
        veXacNhan();
        if (code) UI.hienThongBao("Đã chọn mã " + code);
        return;
      }
      if (e.target.closest(".js-ap-ma")) {
        var inputMa = hopGio.querySelector("#js-o-ma-giam");
        KHO.luuMaGiam(inputMa ? inputMa.value : "");
        veXacNhan();
        return;
      }
      if (e.target.closest(".js-nut-dat-hang")) {
        var ghiChuEl = document.getElementById("ghi-chu");
        var donMoi = KHO.taoDonHangMoi({
          ghiChu: ghiChuEl ? ghiChuEl.value.trim() : "",
          phuongThuc: KHO.layThanhToan()
        });
        UI.phatSuKienGio();
        var sep = dichDatHang.indexOf("?") === -1 ? "?" : "&";
        global.location.href = dichDatHang + sep + "don=" + encodeURIComponent(donMoi.maDon.replace(/^#/, ""));
      }
    });

    document.addEventListener("mam:gio-thay-doi", veXacNhan);
    capNhatDiaChiTrai();
    veXacNhan();
  }

  // ---- 6. TRANG ĐẶT HÀNG THÀNH CÔNG ----
  function khoiTaoThanhCong() {
    var path = (global.location.pathname || "").toLowerCase();
    if (path.indexOf("thanh-cong") === -1) return;

    var params = new URLSearchParams(global.location.search || "");
    var maParam = params.get("don");
    var dsDon = KHO.layDanhSachDon();
    var don = dsDon[0];
    if (maParam) {
      for (var i = 0; i < dsDon.length; i++) {
        if (dsDon[i].maDon.replace(/^#/, "").toLowerCase() === maParam.toLowerCase()) {
          don = dsDon[i];
          break;
        }
      }
    }
    if (!don) return;

    var main = document.querySelector("main");
    if (!main) return;
    var hopTomTat = document.createElement("div");
    hopTomTat.className = "js-tc-tom-tat";
    var tenMon = don.cacMon.map(function (c) { return c.soLuong + " × " + c.ten; }).join(", ");
    hopTomTat.innerHTML =
      '<div><strong>Mã đơn vừa đặt:</strong> <span class="js-tc-ma">' + UI.thoatHtml(don.maDon) + '</span> · ' + UI.thoatHtml(don.thoiGian) + '</div>' +
      '<div><strong>Món ăn:</strong> ' + UI.thoatHtml(tenMon) + '</div>' +
      '<div><strong>Giao đến:</strong> ' + UI.thoatHtml(don.diaChi) + '</div>' +
      '<div><strong>Tổng thanh toán:</strong> <strong class="js-tc-tien">' + DL.dinhDangTien(don.tongCong) + '</strong>' +
      (don.maGiam ? ' (đã áp mã ' + UI.thoatHtml(don.maGiam) + ' −' + DL.dinhDangTien(don.giamGia) + ')' : '') + '</div>' +
      '<div class="js-tc-link"><a href="' + UI.thoatHtml(KHO.duongDan("don-va-thanh-toan (Dũng)/tra-cuu-don.html?ma=" + encodeURIComponent(don.maDon.replace(/^#/, "")))) + '">Tra cứu tiến trình đơn ' + UI.thoatHtml(don.maDon) + ' →</a></div>';

    var h1 = main.querySelector("h1");
    if (h1 && h1.parentNode) {
      h1.parentNode.insertBefore(hopTomTat, h1.nextSibling);
    }
  }

  // ---- 7. DANH SÁCH ĐƠN HÀNG (don-hang-cua-toi.html & don-hang-thanh-vien.html) ----
  function khoiTaoDanhSachDon() {
    var tabBox = document.querySelector(".don-hang-cac-tab");
    if (!tabBox) return;

    var main = tabBox.parentNode;
    var locHienTai = "tat-ca";

    // Xóa các thẻ đơn tĩnh cũ và thay bằng danh sách động gồm cả đơn mới đặt
    var donCu = main.querySelectorAll("article.don-hang-don");
    for (var i = 0; i < donCu.length; i++) donCu[i].remove();

    var danhSachWrap = document.createElement("div");
    danhSachWrap.className = "js-ds-don";
    tabBox.parentNode.insertBefore(danhSachWrap, tabBox.nextSibling);

    function veDanhSachDon() {
      var tatCa = KHO.layDanhSachDon();
      var loc = tatCa.filter(function (d) {
        if (locHienTai === "dang-xu-ly") return d.trangThai === "dang-xu-ly";
        if (locHienTai === "hoan-thanh") return d.trangThai === "hoan-thanh";
        return true;
      });

      var html = "";
      for (var i = 0; i < loc.length; i++) {
        var d = loc[i];
        var clsTrangThai = d.trangThai === "dang-xu-ly" ? "don-hang-trang-thai-chuan-bi" : "don-hang-trang-thai-xong";
        var monHtml = "";
        for (var j = 0; j < d.cacMon.length; j++) {
          var cm = d.cacMon[j];
          monHtml +=
            '<div class="don-hang-don-mon">' +
              '<span class="don-hang-don-so-luong">' + cm.soLuong + ' ×</span>' +
              '<span>' + UI.thoatHtml(cm.ten + " · " + cm.quan) + '</span>' +
              '<span class="don-hang-don-gia">' + DL.dinhDangTien(cm.gia * cm.soLuong) + '</span>' +
            '</div>';
        }
        var linkTraCuu = KHO.duongDan("don-va-thanh-toan (Dũng)/tra-cuu-don.html?ma=" + encodeURIComponent(d.maDon.replace(/^#/, "")));
        html +=
          '<article class="don-hang-don">' +
            '<div class="don-hang-don-dau">' +
              '<h2 class="don-hang-don-ma">' + UI.thoatHtml(d.maDon) + '</h2>' +
              '<span class="don-hang-trang-thai ' + clsTrangThai + '">' + UI.thoatHtml(d.nhanTrangThai) + '</span>' +
              (d.trangThai === "dang-xu-ly" ? '<span class="don-hang-cho-giao">' + UI.thoatHtml(d.duKien) + '</span>' : '') +
            '</div>' +
            '<p class="don-hang-don-ngay">' + UI.thoatHtml(d.thoiGian) + (d.maGiam ? ' · Mã ' + UI.thoatHtml(d.maGiam) : '') + '</p>' +
            monHtml +
            '<div class="don-hang-don-cuoi">' +
              '<div><p class="don-hang-don-nhan">Địa chỉ giao hàng</p><p class="don-hang-don-dia-chi">' + UI.thoatHtml(d.diaChi) + '</p></div>' +
              '<div class="so-phai"><p class="don-hang-don-nhan">Tổng cộng</p><p class="don-hang-don-tong">' + DL.dinhDangTien(d.tongCong) + '</p></div>' +
            '</div>' +
            '<div class="don-hang-don-nut">' +
              '<a class="nut nut-chinh don-hang-nut" href="' + UI.thoatHtml(linkTraCuu) + '">Theo dõi / Tra cứu</a>' +
              '<button type="button" class="nut nut-vien don-hang-nut don-hang-nut-vien-do js-dat-lai-don" data-dat-lai="' + UI.thoatHtml(d.maDon) + '">Đặt lại</button>' +
            '</div>' +
          '</article>';
      }
      danhSachWrap.innerHTML = html || '<p class="js-khong-co-don">Không có đơn hàng ở trạng thái này.</p>';
    }

    var rTatCa = document.getElementById("dh-loc-tat-ca");
    var rDang = document.getElementById("dh-loc-dang-xu-ly");
    var rXong = document.getElementById("dh-loc-hoan-thanh");
    if (rTatCa) rTatCa.addEventListener("change", function () { locHienTai = "tat-ca"; veDanhSachDon(); });
    if (rDang) rDang.addEventListener("change", function () { locHienTai = "dang-xu-ly"; veDanhSachDon(); });
    if (rXong) rXong.addEventListener("change", function () { locHienTai = "hoan-thanh"; veDanhSachDon(); });

    danhSachWrap.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-dat-lai]");
      if (!btn) return;
      var ma = btn.getAttribute("data-dat-lai");
      var tatCa = KHO.layDanhSachDon();
      for (var i = 0; i < tatCa.length; i++) {
        if (tatCa[i].maDon === ma) {
          for (var j = 0; j < tatCa[i].cacMon.length; j++) {
            KHO.themVaoGio(tatCa[i].cacMon[j].id, tatCa[i].cacMon[j].soLuong);
          }
          UI.phatSuKienGio();
          UI.hienThongBao("✓ Đã thêm lại các món từ đơn " + ma + " vào giỏ");
          UI.moModalGio();
          break;
        }
      }
    });

    veDanhSachDon();
  }

  // ---- 8. TRANG TRA CỨU ĐƠN HÀNG THẬT (don-va-thanh-toan (Dũng)/tra-cuu-don.html) ----
  function khoiTaoTraCuuDon() {
    var khung = document.querySelector(".don-hang-tc-khung");
    if (!khung) return;

    var oNhap = document.getElementById("o-ma-don");
    var goiY = khung.querySelector(".don-hang-tc-goi-y");
    if (!oNhap) return;

    // Ẩn 3 khối kết quả tĩnh cũ
    var cuList = khung.querySelectorAll(".don-hang-tc-ket-qua");
    for (var i = 0; i < cuList.length; i++) cuList[i].style.display = "none";

    var hopKetQua = document.createElement("div");
    hopKetQua.className = "js-tc-ket-qua-ds";
    khung.appendChild(hopKetQua);

    var params = new URLSearchParams(global.location.search || "");
    var maBanDau = params.get("ma") || "";
    oNhap.value = maBanDau ? "#" + maBanDau.replace(/^#/, "") : "";
    oNhap.placeholder = "Nhập mã đơn (#MAM0826), tên món hoặc SĐT (0901...)";

    function veChipGoiY() {
      if (!goiY) return;
      var ds = KHO.layDanhSachDon().slice(0, 6);
      var html = '<span>Chọn nhanh mã đơn:</span>';
      for (var i = 0; i < ds.length; i++) {
        html +=
          '<button type="button" class="don-hang-tc-chip js-tc-chip" data-ma-chip="' + UI.thoatHtml(ds[i].maDon) + '">' +
            UI.thoatHtml(ds[i].maDon + " · " + ds[i].nhanTrangThai) +
          '</button>';
      }
      goiY.innerHTML = html;
    }

    function veKetQuaTraCuu() {
      var kw = oNhap.value.trim();
      var ds = KHO.traCuuDon(kw);

      var chips = khung.querySelectorAll(".js-tc-chip");
      for (var c = 0; c < chips.length; c++) {
        var maChip = chips[c].getAttribute("data-ma-chip");
        chips[c].classList.toggle("js-tc-chip-active", DL.boDau(kw) === DL.boDau(maChip));
      }

      if (ds.length === 0) {
        hopKetQua.innerHTML =
          '<section class="don-hang-tc-ket-qua js-hien-kq">' +
            '<h3>Không tìm thấy đơn hàng khớp với “' + UI.thoatHtml(kw) + '”</h3>' +
            '<p>Bạn có thể nhập <strong>#MAM0826</strong>, <strong>#MAM0825</strong>, <strong>#MAM0824</strong> hoặc mã đơn mới vừa đặt.</p>' +
          '</section>';
        return;
      }

      var html = "";
      for (var i = 0; i < ds.length; i++) {
        var d = ds[i];
        var b1 = d.buoc >= 1 ? "don-hang-tc-xong" : "";
        var b2 = d.buoc > 2 ? "don-hang-tc-xong" : (d.buoc === 2 ? "don-hang-tc-dang" : "");
        var b3 = d.buoc > 3 ? "don-hang-tc-xong" : (d.buoc === 3 ? "don-hang-tc-dang" : "");
        var b4 = d.buoc >= 4 ? "don-hang-tc-xong" : "";
        var badgeCls = d.trangThai === "dang-xu-ly" ? "don-hang-nhan-vang" : "don-hang-nhan-xanh";

        var monStr = d.cacMon.map(function (c) {
          return c.soLuong + " × " + c.ten + " (" + c.quan + ")";
        }).join(", ");

        var chiTietGia = "Tạm tính " + DL.dinhDangTien(d.tamTinh) +
          " + phí giao " + DL.dinhDangTien(d.phiGiao) +
          (d.giamGia > 0 ? " − giảm " + DL.dinhDangTien(d.giamGia) + " (" + d.maGiam + ")" : "") +
          " = <strong>" + DL.dinhDangTien(d.tongCong) + "</strong>";

        html +=
          '<section class="don-hang-tc-ket-qua js-hien-kq">' +
            '<div class="don-hang-don-dau">' +
              '<div><strong>Đơn hàng ' + UI.thoatHtml(d.maDon) + '</strong> · ' + UI.thoatHtml(d.thoiGian) + '</div>' +
              '<span class="' + badgeCls + '">' + UI.thoatHtml(d.nhanTrangThai + (d.trangThai === "dang-xu-ly" ? " · " + d.duKien : "")) + '</span>' +
            '</div>' +
            '<div class="don-hang-tc-buoc">' +
              '<div class="don-hang-tc-o-buoc ' + b1 + '"><strong>1. Đã xác nhận</strong>Quán đã nhận đơn</div>' +
              '<div class="don-hang-tc-o-buoc ' + b2 + '"><strong>2. Đang chuẩn bị</strong>' + (d.buoc === 2 ? 'Đang chế biến món' : 'Đã hoàn tất') + '</div>' +
              '<div class="don-hang-tc-o-buoc ' + b3 + '"><strong>3. Đang giao</strong>' + (d.buoc >= 3 ? 'Tài xế đã nhận món' : 'Chờ tài xế nhận') + '</div>' +
              '<div class="don-hang-tc-o-buoc ' + b4 + '"><strong>4. Giao thành công</strong>' + (d.buoc >= 4 ? 'Đã giao tận nơi' : 'Chờ xác nhận') + '</div>' +
            '</div>' +
            '<p><strong>Món:</strong> ' + UI.thoatHtml(monStr) + '</p>' +
            '<p><strong>Thanh toán (' + UI.thoatHtml(d.phuongThuc) + '):</strong> ' + chiTietGia + '</p>' +
            '<p><strong>Giao đến:</strong> ' + UI.thoatHtml(d.nguoiNhan + " · " + d.sdt + " · " + d.diaChi) + '</p>' +
            '<div class="don-hang-don-nut">' +
              '<button type="button" class="nut nut-chinh js-tc-dat-lai" data-tc-dat-lai="' + UI.thoatHtml(d.maDon) + '">Đặt lại đơn này</button>' +
              '<a href="don-hang-cua-toi.html" class="nut nut-vien">Xem tất cả đơn</a>' +
            '</div>' +
          '</section>';
      }
      hopKetQua.innerHTML = html;
    }

    oNhap.addEventListener("input", veKetQuaTraCuu);

    if (goiY) {
      goiY.addEventListener("click", function (e) {
        var chip = e.target.closest("[data-ma-chip]");
        if (!chip) return;
        oNhap.value = chip.getAttribute("data-ma-chip");
        veKetQuaTraCuu();
      });
    }

    hopKetQua.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-tc-dat-lai]");
      if (!btn) return;
      var ma = btn.getAttribute("data-tc-dat-lai");
      var ds = KHO.layDanhSachDon();
      for (var i = 0; i < ds.length; i++) {
        if (ds[i].maDon === ma) {
          for (var j = 0; j < ds[i].cacMon.length; j++) {
            KHO.themVaoGio(ds[i].cacMon[j].id, ds[i].cacMon[j].soLuong);
          }
          UI.phatSuKienGio();
          UI.hienThongBao("✓ Đã thêm lại món từ " + ma + " vào giỏ");
          UI.moModalGio();
          break;
        }
      }
    });

    veChipGoiY();
    veKetQuaTraCuu();
  }

  // ---- 9. TRANG GIỎ HÀNG ĐỘC LẬP (gio-hang*.html) ----
  function khoiTaoTrangGioHangDocLap() {
    var path = (global.location.pathname || "").toLowerCase();
    if (path.indexOf("gio-hang") === -1) return;
    var hopGio = document.querySelector("main .gio-hop, main.gio-hop, .hop-noi-trang.gio-hop");
    if (!hopGio || hopGio.closest("#js-gio-modal")) return;

    function veTrangGio() {
      var chiTiet = KHO.layChiTietGio();
      var noiDungCu = hopGio.querySelector(".js-gio-doc-lap");
      if (!noiDungCu) {
        var dau = hopGio.querySelector(".dau-hop-noi");
        var giuDau = dau ? dau.outerHTML : '<div class="dau-hop-noi"><h1>Giỏ hàng của bạn</h1></div>';
        hopGio.innerHTML = giuDau + '<div class="js-gio-doc-lap"></div>';
        noiDungCu = hopGio.querySelector(".js-gio-doc-lap");
      }

      if (chiTiet.length === 0) {
        noiDungCu.innerHTML =
          '<p class="gio-trong-tieu-de">Bạn chưa chọn món nào.</p>' +
          '<p class="gio-trong-mo-ta">Chọn món trong thực đơn để thêm vào giỏ.</p>' +
          '<a href="' + UI.thoatHtml(KHO.duongDan("index.html")) + '" class="gio-nut-chinh gio-nut-day">Tiếp tục chọn món</a>';
        return;
      }

      var tamTinh = 0;
      var html = '<div class="js-gio-ds">';
      for (var i = 0; i < chiTiet.length; i++) {
        var item = chiTiet[i];
        tamTinh += item.thanhTien;
        html +=
          '<div class="gio-hang-mon">' +
            '<img src="' + UI.thoatHtml(KHO.duongDan(item.mon.anh)) + '" alt="' + UI.thoatHtml(item.mon.ten) + '" class="gio-anh-mon">' +
            '<div class="gio-thong-tin-mon">' +
              '<p class="gio-ten-mon">' + UI.thoatHtml(item.mon.ten) + '</p>' +
              '<p class="gio-phu-mon">' + UI.thoatHtml(item.mon.quan) + ' · ' + DL.dinhDangTien(item.mon.gia) + '</p>' +
              '<div class="gio-hop-sl">' +
                '<button type="button" class="gio-nut-sl js-btn-sl" data-dl-giam="' + item.id + '">−</button>' +
                '<span class="gio-so-sl">' + item.soLuong + '</span>' +
                '<button type="button" class="gio-nut-sl js-btn-sl" data-dl-tang="' + item.id + '">+</button>' +
              '</div>' +
            '</div>' +
            '<div class="gio-cot-gia">' +
              '<span class="gia-tien gio-gia-mon">' + DL.dinhDangTien(item.thanhTien) + '</span>' +
              '<button type="button" class="gio-nut-xoa js-btn-xoa" data-dl-xoa="' + item.id + '">Xóa</button>' +
            '</div>' +
          '</div>';
      }
      html += '</div><hr class="gio-duong-ke">' +
        '<div class="gio-dong-tong"><span>Tạm tính</span><span class="gia-tien">' + DL.dinhDangTien(tamTinh) + '</span></div>' +
        '<p class="gio-ghi-chu">Phí giao hàng được tính theo địa chỉ nhận.</p>' +
        '<div class="gio-nhom-nut">' +
          '<a href="' + UI.thoatHtml(KHO.duongDan("index.html")) + '" class="gio-nut-phu">Chọn thêm</a>' +
          '<a href="' + UI.thoatHtml(KHO.duongDan("mon-va-gio-hang (Đức)/xac-nhan-don.html")) + '" class="gio-nut-chinh">Tiến hành đặt hàng</a>' +
        '</div>';
      noiDungCu.innerHTML = html;
    }

    hopGio.addEventListener("click", function (e) {
      var t = e.target.closest("[data-dl-tang]");
      if (t) {
        var idT = t.getAttribute("data-dl-tang");
        var gioT = KHO.layGioHang();
        for (var i = 0; i < gioT.length; i++) if (gioT[i].id === idT) { KHO.datSoLuong(idT, gioT[i].soLuong + 1); break; }
        UI.phatSuKienGio();
        veTrangGio();
        return;
      }
      var g = e.target.closest("[data-dl-giam]");
      if (g) {
        var idG = g.getAttribute("data-dl-giam");
        var gioG = KHO.layGioHang();
        for (var j = 0; j < gioG.length; j++) if (gioG[j].id === idG) { KHO.datSoLuong(idG, gioG[j].soLuong - 1); break; }
        UI.phatSuKienGio();
        veTrangGio();
        return;
      }
      var x = e.target.closest("[data-dl-xoa]");
      if (x) {
        KHO.xoaKhoiGio(x.getAttribute("data-dl-xoa"));
        UI.phatSuKienGio();
        veTrangGio();
      }
    });

    veTrangGio();
  }

  // ---- 10. CHỌN ĐỊA CHỈ & KHUYẾN MÃI ----
  function khoiTaoDiaChiVaKhuyenMai() {
    // Lưu địa chỉ khi chọn Nhà riêng / Công ty
    var linksDc = document.querySelectorAll('a[href*="xac-nhan-khach"], a[href*="xac-nhan-thanh-vien"]');
    for (var i = 0; i < linksDc.length; i++) {
      linksDc[i].addEventListener("click", function () {
        var href = this.getAttribute("href") || "";
        if (href.indexOf("cong-ty") !== -1) {
          KHO.luuDiaChi(DL.DIA_CHI_MAC_DINH[1]);
        } else if (this.closest(".dia-chi-the, .hop-noi-trang")) {
          KHO.luuDiaChi(DL.DIA_CHI_MAC_DINH[0]);
        }
      });
    }

    // Lưu mã giảm giá khi bấm dùng mã ở trang Khuyến mãi / Kho Voucher
    var btnMa = document.querySelectorAll(".khuyen-mai-the a, .voucher-ve a");
    for (var j = 0; j < btnMa.length; j++) {
      btnMa[j].addEventListener("click", function () {
        var box = this.closest(".khuyen-mai-the, .voucher-ve");
        var txt = box ? box.textContent.toUpperCase() : "";
        if (txt.indexOf("COMBO20") !== -1) KHO.luuMaGiam("COMBO20");
        else if (txt.indexOf("FREESHIP") !== -1) KHO.luuMaGiam("FREESHIP");
        else if (txt.indexOf("MAM10") !== -1) KHO.luuMaGiam("MAM10");
        else if (txt.indexOf("MAM30") !== -1) KHO.luuMaGiam("MAM30");
      });
    }
  }

  // ---- KHỞI CHẠY TOÀN BỘ ----
  document.addEventListener("DOMContentLoaded", function () {
    UI.khoiTaoTimKiemHeader();
    UI.khoiTaoGioHangToanCuc();
    khoiTaoTrangChu();
    khoiTaoTimKiem();
    khoiTaoChiTietMon();
    khoiTaoYeuThich();
    khoiTaoXacNhanDon();
    khoiTaoThanhCong();
    khoiTaoDanhSachDon();
    khoiTaoTraCuuDon();
    khoiTaoTrangGioHangDocLap();
    khoiTaoDiaChiVaKhuyenMai();
  });
})(window);
