/* ==========================================================================
   KHO LƯU TRỮ & TÍNH TOÁN GIÁ (localStorage + tính giá động)
   Đồng bộ giỏ hàng, món yêu thích, địa chỉ, mã giảm giá và đơn hàng giữa mọi trang.
   ========================================================================== */
(function (global) {
  "use strict";

  var DL = global.MAM_DU_LIEU;
  var boNhoTam = {};

  var KHOA = {
    GIO: "mam_js_gio_hang_v1",
    YEU_THICH: "mam_js_yeu_thich_v1",
    DON_HANG: "mam_js_don_hang_v1",
    DIA_CHI: "mam_js_dia_chi_v1",
    MA_GIAM: "mam_js_ma_giam_v1",
    THANH_TOAN: "mam_js_thanh_toan_v1",
    DANH_GIA: "mam_js_danh_gia_v1"
  };

  function docJson(key, macDinh) {
    try {
      var raw = global.localStorage.getItem(key);
      if (raw !== null) return JSON.parse(raw);
    } catch (e) {
      if (Object.prototype.hasOwnProperty.call(boNhoTam, key)) {
        return JSON.parse(boNhoTam[key]);
      }
    }
    return JSON.parse(JSON.stringify(macDinh));
  }

  function ghiJson(key, val) {
    var str = JSON.stringify(val);
    boNhoTam[key] = str;
    try {
      global.localStorage.setItem(key, str);
    } catch (e) {
      // Môi trường chặn localStorage vẫn chạy bằng bộ nhớ tạm
    }
  }

  // Tự động xác định tiền tố đường dẫn gốc ("", "../", hoặc "../../") dựa vào thẻ <script src="...js/du-lieu.js">
  function layTienToGoc() {
    var scripts = document.getElementsByTagName("script");
    for (var i = 0; i < scripts.length; i++) {
      var src = scripts[i].getAttribute("src") || "";
      var idx = src.indexOf("js/du-lieu.js");
      if (idx !== -1) {
        return src.slice(0, idx);
      }
    }
    return "";
  }

  var TIEN_TO = layTienToGoc();

  function duongDan(relTuGoc) {
    return TIEN_TO + relTuGoc;
  }

  // ---- GIỎ HÀNG ----
  function layGioHang() {
    var gio = docJson(KHOA.GIO, []);
    if (!Array.isArray(gio)) return [];
    return gio.filter(function (item) {
      return item && DL.timMonTheoId(item.id) && Number(item.soLuong) > 0;
    });
  }

  function luuGioHang(gio) {
    ghiJson(KHOA.GIO, gio);
  }

  function themVaoGio(id, soLuongThem) {
    var mon = DL.timMonTheoId(id);
    if (!mon) return null;
    var sl = Math.max(1, Number(soLuongThem) || 1);
    var gio = layGioHang();
    var daCo = false;
    for (var i = 0; i < gio.length; i++) {
      if (gio[i].id === id) {
        gio[i].soLuong = Math.min(99, Number(gio[i].soLuong) + sl);
        daCo = true;
        break;
      }
    }
    if (!daCo) {
      gio.push({ id: id, soLuong: Math.min(99, sl) });
    }
    luuGioHang(gio);
    return { mon: mon, gio: gio, tongSoLuong: tongSoLuong(gio) };
  }

  function datSoLuong(id, soLuongMoi) {
    var gio = layGioHang();
    var sl = Number(soLuongMoi) || 0;
    var ketQua = [];
    for (var i = 0; i < gio.length; i++) {
      if (gio[i].id === id) {
        if (sl > 0) ketQua.push({ id: id, soLuong: Math.min(99, sl) });
      } else {
        ketQua.push(gio[i]);
      }
    }
    luuGioHang(ketQua);
    return ketQua;
  }

  function xoaKhoiGio(id) {
    return datSoLuong(id, 0);
  }

  function xoaSachGio() {
    luuGioHang([]);
  }

  function tongSoLuong(gio) {
    var ds = gio || layGioHang();
    var tong = 0;
    for (var i = 0; i < ds.length; i++) {
      tong += Number(ds[i].soLuong) || 0;
    }
    return tong;
  }

  function layChiTietGio(gio) {
    var ds = gio || layGioHang();
    var kq = [];
    for (var i = 0; i < ds.length; i++) {
      var mon = DL.timMonTheoId(ds[i].id);
      if (!mon) continue;
      var sl = Number(ds[i].soLuong) || 1;
      kq.push({
        id: mon.id,
        mon: mon,
        soLuong: sl,
        thanhTien: mon.gia * sl
      });
    }
    return kq;
  }

  // ---- ĐỊA CHỈ & MÃ GIẢM GIÁ & PHƯƠNG THỨC THANH TOÁN ----
  function layDiaChi() {
    return docJson(KHOA.DIA_CHI, DL.DIA_CHI_MAC_DINH[0]);
  }

  function luuDiaChi(dc) {
    if (dc) ghiJson(KHOA.DIA_CHI, dc);
  }

  function layMaGiam() {
    var ma = docJson(KHOA.MA_GIAM, "");
    return typeof ma === "string" ? ma.toUpperCase() : "";
  }

  function luuMaGiam(ma) {
    ghiJson(KHOA.MA_GIAM, (ma || "").toUpperCase().trim());
  }

  function layThanhToan() {
    return docJson(KHOA.THANH_TOAN, "Tiền mặt");
  }

  function luuThanhToan(pt) {
    ghiJson(KHOA.THANH_TOAN, pt || "Tiền mặt");
  }

  // ---- TÍNH TOÁN GIÁ CHÍNH XÁC ----
  function tinhToanDon(gio, diaChi, maCode) {
    var chiTiet = layChiTietGio(gio);
    var dc = diaChi || layDiaChi();
    var code = (typeof maCode === "string" ? maCode : layMaGiam()).toUpperCase().trim();
    var tamTinh = 0;
    for (var i = 0; i < chiTiet.length; i++) {
      tamTinh += chiTiet[i].thanhTien;
    }
    var phiGiao = chiTiet.length > 0 ? (Number(dc.phiGiao) || 15000) : 0;
    var thongTinMa = DL.MA_GIAM_GIA[code] || null;
    var giamGia = 0;
    var canhBaoMa = "";
    var maHopLe = false;

    if (code && !thongTinMa) {
      canhBaoMa = "Mã \"" + code + "\" không tồn tại. Thử MAM10, FREESHIP, COMBO20 hoặc MAM30.";
    } else if (thongTinMa && code) {
      if (tamTinh < thongTinMa.toiThieu) {
        canhBaoMa = "Mã " + code + " áp dụng cho đơn từ " + DL.dinhDangTien(thongTinMa.toiThieu) +
          " (cần thêm " + DL.dinhDangTien(thongTinMa.toiThieu - tamTinh) + ").";
      } else {
        maHopLe = true;
        if (thongTinMa.kieu === "phanTram") {
          giamGia = Math.round(tamTinh * thongTinMa.giaTri / 100);
          if (thongTinMa.toiDa && giamGia > thongTinMa.toiDa) giamGia = thongTinMa.toiDa;
        } else if (thongTinMa.kieu === "freeship") {
          giamGia = phiGiao;
        } else if (thongTinMa.kieu === "tien") {
          giamGia = thongTinMa.giaTri;
        }
      }
    }

    var tongCong = Math.max(0, tamTinh + phiGiao - giamGia);
    return {
      chiTiet: chiTiet,
      tamTinh: tamTinh,
      phiGiao: phiGiao,
      giamGia: giamGia,
      tongCong: tongCong,
      maCode: code,
      thongTinMa: thongTinMa,
      maHopLe: maHopLe,
      canhBaoMa: canhBaoMa
    };
  }

  // ---- MÓN YÊU THÍCH ----
  function layYeuThich() {
    return docJson(KHOA.YEU_THICH, ["m1", "m2", "m14", "m4"]);
  }

  function laYeuThich(id) {
    return layYeuThich().indexOf(id) !== -1;
  }

  function batTatYeuThich(id) {
    var ds = layYeuThich();
    var idx = ds.indexOf(id);
    if (idx === -1) {
      ds.unshift(id);
    } else {
      ds.splice(idx, 1);
    }
    ghiJson(KHOA.YEU_THICH, ds);
    return { danhSach: ds, daThich: idx === -1 };
  }

  // ---- ĐƠN HÀNG & TRA CỨU ĐƠN ----
  function layDanhSachDon() {
    var donMoi = docJson(KHOA.DON_HANG, []);
    if (!Array.isArray(donMoi)) donMoi = [];
    return donMoi.concat(DL.DON_HANG_MAU);
  }

  function taoDonHangMoi(tuyChon) {
    var opts = tuyChon || {};
    var gio = layGioHang();
    if (gio.length === 0) {
      gio = [{ id: "m1", soLuong: 1 }];
    }
    var dc = opts.diaChi || layDiaChi();
    var ma = typeof opts.maGiam === "string" ? opts.maGiam : layMaGiam();
    var kq = tinhToanDon(gio, dc, ma);
    var donCu = docJson(KHOA.DON_HANG, []);
    var soThuTu = 827 + donCu.length;
    var now = new Date();
    var pad = function (n) { return n < 10 ? "0" + n : "" + n; };
    var thoiGian = pad(now.getDate()) + "/" + pad(now.getMonth() + 1) + "/" + now.getFullYear() +
      " " + pad(now.getHours()) + ":" + pad(now.getMinutes());

    var donMoi = {
      maDon: "#MAM0" + soThuTu,
      thoiGian: thoiGian,
      trangThai: "dang-xu-ly",
      nhanTrangThai: "Đang chuẩn bị",
      buoc: 2,
      duKien: dc.thoiGian || "20–30 phút",
      nguoiNhan: dc.nguoiNhan || "Nguyễn Minh Anh",
      sdt: dc.sdt || "0901 234 567",
      diaChi: dc.diaChi + (dc.ghiChu ? " (" + dc.ghiChu + ")" : ""),
      ghiChuTaiXe: opts.ghiChu || "",
      phuongThuc: opts.phuongThuc || layThanhToan(),
      maGiam: kq.maHopLe ? kq.maCode : "",
      tamTinh: kq.tamTinh,
      phiGiao: kq.phiGiao,
      giamGia: kq.giamGia,
      tongCong: kq.tongCong,
      cacMon: kq.chiTiet.map(function (c) {
        return {
          id: c.id,
          ten: c.mon.ten,
          quan: c.mon.quan,
          gia: c.mon.gia,
          soLuong: c.soLuong
        };
      })
    };

    donCu.unshift(donMoi);
    ghiJson(KHOA.DON_HANG, donCu);
    xoaSachGio();
    luuMaGiam("");
    return donMoi;
  }

  function traCuuDon(tuKhoa) {
    var kw = DL.boDau(tuKhoa).replace(/^#/, "");
    var tatCa = layDanhSachDon();
    if (!kw) return tatCa;
    return tatCa.filter(function (d) {
      var tenMon = d.cacMon.map(function (c) { return c.ten + " " + c.quan; }).join(" ");
      var hay = DL.boDau(d.maDon + " " + d.maDon.replace(/^#/, "") + " " + d.sdt + " " + d.nguoiNhan + " " + tenMon + " " + d.diaChi);
      return hay.indexOf(kw) !== -1;
    });
  }

  // ---- ĐÁNH GIÁ MÓN ----
  function layDanhGia(monId) {
    var tatCa = docJson(KHOA.DANH_GIA, {});
    return Array.isArray(tatCa[monId]) ? tatCa[monId] : [];
  }

  function themDanhGia(monId, sao, noiDung) {
    var tatCa = docJson(KHOA.DANH_GIA, {});
    if (!Array.isArray(tatCa[monId])) tatCa[monId] = [];
    tatCa[monId].unshift({
      ten: "Nguyễn Minh Anh",
      sao: Math.min(5, Math.max(1, Number(sao) || 5)),
      noiDung: noiDung || "Món ngon, giao nhanh!"
    });
    ghiJson(KHOA.DANH_GIA, tatCa);
    return tatCa[monId];
  }

  global.MAM_KHO = {
    duongDan: duongDan,
    layGioHang: layGioHang,
    luuGioHang: luuGioHang,
    themVaoGio: themVaoGio,
    datSoLuong: datSoLuong,
    xoaKhoiGio: xoaKhoiGio,
    xoaSachGio: xoaSachGio,
    tongSoLuong: tongSoLuong,
    layChiTietGio: layChiTietGio,
    layDiaChi: layDiaChi,
    luuDiaChi: luuDiaChi,
    layMaGiam: layMaGiam,
    luuMaGiam: luuMaGiam,
    layThanhToan: layThanhToan,
    luuThanhToan: luuThanhToan,
    tinhToanDon: tinhToanDon,
    layYeuThich: layYeuThich,
    laYeuThich: laYeuThich,
    batTatYeuThich: batTatYeuThich,
    layDanhSachDon: layDanhSachDon,
    taoDonHangMoi: taoDonHangMoi,
    traCuuDon: traCuuDon,
    layDanhGia: layDanhGia,
    themDanhGia: themDanhGia
  };
})(window);
