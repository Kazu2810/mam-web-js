/* ==========================================================================
   DỮ LIỆU TRUNG TÂM DỰ ÁN MĂM! (PHIÊN BẢN JAVASCRIPT)
   Chứa đủ 32 món ăn, 5 thương hiệu, mã giảm giá, địa chỉ và đơn hàng mẫu.
   ========================================================================== */
(function (global) {
  "use strict";

  var TEN_HANG = {
    1: "Măm!",
    2: "KFC",
    3: "McDonald’s",
    4: "Burger King",
    5: "Jollibee"
  };

  var TEN_LOAI = {
    1: "Combo",
    2: "Burger",
    3: "Gà rán",
    4: "Ăn kèm",
    5: "Đồ uống"
  };

  var MON_AN = [
    { id: "m1", loaiId: 1, hangId: 1, ten: "Combo bò đôi", gia: 79000, giaCu: 99000, anh: "images/mon-an/21-mam-combo-bo-doi.jpg", chiTiet: "mon-va-gio-hang (Đức)/chi-tiet/combo-bo-doi.html", moTa: "Burger bò đôi, khoai tây và Coca" },
    { id: "m2", loaiId: 3, hangId: 1, ten: "Gà giòn nguyên vị", gia: 69000, giaCu: 0, anh: "images/mon-an/22-mam-ga-gion-nguyen-vi.jpg", chiTiet: "mon-va-gio-hang (Đức)/chi-tiet/ga-gion-nguyen-vi.html", moTa: "3 miếng gà rán giòn, kèm tương cà" },
    { id: "m3", loaiId: 2, hangId: 1, ten: "Burger gà giòn", gia: 45000, giaCu: 0, anh: "images/mon-an/23-mam-burger-ga-gion.jpg", chiTiet: "mon-va-gio-hang (Đức)/chi-tiet/burger-ga-gion.html", moTa: "Gà rán, xà lách, cà chua và xốt mayo" },
    { id: "m4", loaiId: 4, hangId: 1, ten: "Khoai tây phủ phô mai", gia: 29000, giaCu: 0, anh: "images/mon-an/24-mam-khoai-tay-phu-pho-mai.jpg", chiTiet: "mon-va-gio-hang (Đức)/chi-tiet/khoai-tay-phu-pho-mai.html", moTa: "Khoai chiên giòn phủ xốt cheddar" },
    { id: "m5", loaiId: 2, hangId: 1, ten: "Burger bò phô mai", gia: 59000, giaCu: 0, anh: "images/mon-an/25-mam-burger-bo-pho-mai.jpg", chiTiet: "mon-va-gio-hang (Đức)/chi-tiet/burger-bo-pho-mai.html", moTa: "Bò nướng, phô mai và xà lách" },
    { id: "m6", loaiId: 3, hangId: 1, ten: "Cánh gà xốt cay", gia: 65000, giaCu: 0, anh: "images/mon-an/26-mam-canh-ga-xot-cay.jpg", chiTiet: "mon-va-gio-hang (Đức)/chi-tiet/canh-ga-xot-cay.html", moTa: "Cánh gà giòn phủ xốt cay" },
    { id: "m7", loaiId: 1, hangId: 1, ten: "Combo gà giòn", gia: 75000, giaCu: 0, anh: "images/mon-an/27-mam-combo-ga-gion.jpg", chiTiet: "mon-va-gio-hang (Đức)/chi-tiet/combo-ga-gion.html", moTa: "Gà giòn, khoai tây và Coca" },
    { id: "m8", loaiId: 4, hangId: 1, ten: "Phô mai que", gia: 35000, giaCu: 0, anh: "images/mon-an/28-mam-pho-mai-que.jpg", chiTiet: "mon-va-gio-hang (Đức)/chi-tiet/pho-mai-que.html", moTa: "Phô mai kéo sợi, vỏ giòn" },
    { id: "m9", loaiId: 2, hangId: 1, ten: "Burger rau củ", gia: 39000, giaCu: 0, anh: "images/mon-an/29-mam-burger-rau-cu.jpg", chiTiet: "mon-va-gio-hang (Đức)/chi-tiet/burger-rau-cu.html", moTa: "Rau củ tươi và xốt mayo" },
    { id: "m10", loaiId: 5, hangId: 1, ten: "Coca đá", gia: 15000, giaCu: 0, anh: "images/mon-an/30-mam-coca-da.jpg", chiTiet: "mon-va-gio-hang (Đức)/chi-tiet/coca-da.html", moTa: "Coca-Cola thêm đá" },
    { id: "m11", loaiId: 5, hangId: 1, ten: "Trà đào", gia: 25000, giaCu: 0, anh: "images/mon-an/31-mam-tra-dao.jpg", chiTiet: "mon-va-gio-hang (Đức)/chi-tiet/tra-dao-mam.html", moTa: "Trà đào và đào miếng" },
    { id: "m12", loaiId: 5, hangId: 1, ten: "Chanh tươi bạc hà", gia: 22000, giaCu: 0, anh: "images/mon-an/32-mam-chanh-tuoi-bac-ha.jpg", chiTiet: "mon-va-gio-hang (Đức)/chi-tiet/chanh-tuoi-bac-ha.html", moTa: "Chanh tươi, bạc hà và đá" },
    { id: "m13", loaiId: 2, hangId: 2, ten: "Burger Zinger", gia: 59000, giaCu: 0, anh: "images/mon-an/01-kfc-burger-zinger.jpg", chiTiet: "mon-va-gio-hang (Đức)/chi-tiet/kfc-burger-zinger.html", moTa: "Ức gà cay giòn, rau xà lách và xốt mayo" },
    { id: "m14", loaiId: 2, hangId: 3, ten: "Burger Big Mac", gia: 79000, giaCu: 0, anh: "images/mon-an/02-mcdonalds-burger-big-mac.jpg", chiTiet: "mon-va-gio-hang (Đức)/chi-tiet/mcdonalds-burger-big-mac.html", moTa: "Hai lớp bò nướng, phô mai và xốt Big Mac" },
    { id: "m15", loaiId: 2, hangId: 4, ten: "Burger Whopper", gia: 119000, giaCu: 0, anh: "images/mon-an/03-burger-king-burger-whopper.jpg", chiTiet: "mon-va-gio-hang (Đức)/chi-tiet/burger-king-burger-whopper.html", moTa: "Thịt bò nướng lửa hồng cỡ lớn" },
    { id: "m16", loaiId: 2, hangId: 5, ten: "Burger gà giòn Jollibee", gia: 39000, giaCu: 0, anh: "images/mon-an/04-jollibee-burger-ga-gion.jpg", chiTiet: "mon-va-gio-hang (Đức)/chi-tiet/jollibee-burger-ga-gion.html", moTa: "Gà rán giòn rụm kèm xốt đặc trưng" },
    { id: "m17", loaiId: 3, hangId: 2, ten: "Cánh gà Hot Wings", gia: 55000, giaCu: 0, anh: "images/mon-an/05-kfc-canh-ga-hot-wings.jpg", chiTiet: "mon-va-gio-hang (Đức)/chi-tiet/kfc-canh-ga-hot-wings.html", moTa: "Cánh gà tẩm vị cay giòn kiểu KFC" },
    { id: "m18", loaiId: 3, hangId: 3, ten: "Gà rán giòn cay", gia: 69000, giaCu: 0, anh: "images/mon-an/06-mcdonalds-ga-ran-gion-cay.jpg", chiTiet: "mon-va-gio-hang (Đức)/chi-tiet/mcdonalds-ga-ran-gion-cay.html", moTa: "Gà rán giòn cay thơm nồng" },
    { id: "m19", loaiId: 3, hangId: 4, ten: "Cánh gà chiên giòn", gia: 65000, giaCu: 0, anh: "images/mon-an/07-burger-king-canh-ga-chien-gion.jpg", chiTiet: "mon-va-gio-hang (Đức)/chi-tiet/burger-king-canh-ga-chien-gion.html", moTa: "Cánh gà chiên vàng giòn rụm" },
    { id: "m20", loaiId: 3, hangId: 5, ten: "Gà xốt cay", gia: 79000, giaCu: 0, anh: "images/mon-an/08-jollibee-ga-xot-cay.jpg", chiTiet: "mon-va-gio-hang (Đức)/chi-tiet/jollibee-ga-xot-cay.html", moTa: "Gà giòn phủ xốt cay đậm đà" },
    { id: "m21", loaiId: 1, hangId: 2, ten: "Combo Zinger", gia: 89000, giaCu: 0, anh: "images/mon-an/09-kfc-combo-zinger.jpg", chiTiet: "mon-va-gio-hang (Đức)/chi-tiet/kfc-combo-zinger.html", moTa: "Burger Zinger, khoai tây chiên và nước ngọt" },
    { id: "m22", loaiId: 1, hangId: 3, ten: "Combo Big Mac", gia: 109000, giaCu: 0, anh: "images/mon-an/10-mcdonalds-combo-big-mac.jpg", chiTiet: "mon-va-gio-hang (Đức)/chi-tiet/mcdonalds-combo-big-mac.html", moTa: "Big Mac, khoai tây chiên và Coca" },
    { id: "m23", loaiId: 1, hangId: 4, ten: "Combo Whopper", gia: 154000, giaCu: 0, anh: "images/mon-an/11-burger-king-combo-whopper.jpg", chiTiet: "mon-va-gio-hang (Đức)/chi-tiet/burger-king-combo-whopper.html", moTa: "Burger Whopper, khoai tây và Coca" },
    { id: "m24", loaiId: 1, hangId: 5, ten: "Combo burger gà", gia: 85000, giaCu: 0, anh: "images/mon-an/12-jollibee-combo-burger-ga.jpg", chiTiet: "mon-va-gio-hang (Đức)/chi-tiet/jollibee-combo-burger-ga.html", moTa: "Burger gà giòn, khoai tây và nước ngọt" },
    { id: "m25", loaiId: 4, hangId: 3, ten: "Gà viên McNuggets", gia: 59000, giaCu: 0, anh: "images/mon-an/13-mcdonalds-ga-vien-mcnuggets.jpg", chiTiet: "mon-va-gio-hang (Đức)/chi-tiet/mcdonalds-ga-vien-mcnuggets.html", moTa: "6 miếng gà viên chiên giòn kèm xốt" },
    { id: "m26", loaiId: 4, hangId: 4, ten: "Hành tây chiên vòng", gia: 39000, giaCu: 0, anh: "images/mon-an/14-burger-king-hanh-tay-chien-vong.jpg", chiTiet: "mon-va-gio-hang (Đức)/chi-tiet/burger-king-hanh-tay-chien-vong.html", moTa: "Hành tây vòng chiên giòn thơm ngọt" },
    { id: "m27", loaiId: 4, hangId: 2, ten: "Salad bắp cải", gia: 22000, giaCu: 0, anh: "images/mon-an/15-kfc-salad-bap-cai.jpg", chiTiet: "mon-va-gio-hang (Đức)/chi-tiet/kfc-salad-bap-cai.html", moTa: "Salad bắp cải trộn xốt chua béo mát" },
    { id: "m28", loaiId: 4, hangId: 5, ten: "Bánh xoài đào", gia: 20000, giaCu: 0, anh: "images/mon-an/16-jollibee-banh-xoai-dao.jpg", chiTiet: "mon-va-gio-hang (Đức)/chi-tiet/jollibee-banh-xoai-dao.html", moTa: "Bánh nướng nhân xoài đào nóng giòn" },
    { id: "m29", loaiId: 5, hangId: 2, ten: "Trà đào KFC", gia: 25000, giaCu: 0, anh: "images/mon-an/17-kfc-tra-dao.jpg", chiTiet: "mon-va-gio-hang (Đức)/chi-tiet/kfc-tra-dao.html", moTa: "Trà đào thanh mát kèm lát đào" },
    { id: "m30", loaiId: 5, hangId: 5, ten: "Ca cao đá", gia: 25000, giaCu: 0, anh: "images/mon-an/18-jollibee-ca-cao-da.jpg", chiTiet: "mon-va-gio-hang (Đức)/chi-tiet/jollibee-ca-cao-da.html", moTa: "Ca cao sữa đá thơm béo" },
    { id: "m31", loaiId: 5, hangId: 3, ten: "Cà phê đen đá", gia: 29000, giaCu: 0, anh: "images/mon-an/19-mcdonalds-ca-phe-den-da.jpg", chiTiet: "mon-va-gio-hang (Đức)/chi-tiet/mcdonalds-ca-phe-den-da.html", moTa: "Cà phê rang xay đậm vị" },
    { id: "m32", loaiId: 5, hangId: 4, ten: "Coca-Cola", gia: 19000, giaCu: 0, anh: "images/mon-an/20-burger-king-coca-cola.jpg", chiTiet: "mon-va-gio-hang (Đức)/chi-tiet/burger-king-coca-cola.html", moTa: "Nước ngọt có ga mát lạnh" }
  ];

  MON_AN.forEach(function (m) {
    m.quan = TEN_HANG[m.hangId];
    m.loai = TEN_LOAI[m.loaiId];
    m.slug = m.chiTiet.split("/").pop().replace(/\.html$/i, "");
  });

  var MA_GIAM_GIA = {
    "": { ma: "", ten: "Không dùng mã", moTa: "Chưa áp dụng ưu đãi", kieu: "khong", giaTri: 0, toiThieu: 0, toiDa: 0 },
    "MAM10": { ma: "MAM10", ten: "MAM10 · Giảm 10%", moTa: "Giảm 10% giá trị món (tối đa 30.000đ)", kieu: "phanTram", giaTri: 10, toiThieu: 0, toiDa: 30000 },
    "FREESHIP": { ma: "FREESHIP", ten: "FREESHIP · Miễn phí giao", moTa: "Miễn 100% phí vận chuyển cho đơn hàng", kieu: "freeship", giaTri: 0, toiThieu: 0, toiDa: 0 },
    "COMBO20": { ma: "COMBO20", ten: "COMBO20 · Giảm 20.000đ", moTa: "Giảm thẳng 20.000đ cho đơn từ 149.000đ", kieu: "tien", giaTri: 20000, toiThieu: 149000, toiDa: 20000 },
    "MAM30": { ma: "MAM30", ten: "MAM30 · Giảm 30.000đ", moTa: "Giảm thẳng 30.000đ cho đơn từ 200.000đ", kieu: "tien", giaTri: 30000, toiThieu: 200000, toiDa: 30000 }
  };

  var DIA_CHI_MAC_DINH = [
    {
      id: "nha-rieng",
      nhan: "Nhà riêng",
      nguoiNhan: "Nguyễn Minh Anh",
      sdt: "0901 234 567",
      diaChi: "96A Trần Phú, Hà Đông",
      ghiChu: "Cổng chính",
      phiGiao: 15000,
      thoiGian: "20–30 phút"
    },
    {
      id: "cong-ty",
      nhan: "Công ty",
      nguoiNhan: "Nguyễn Minh Anh",
      sdt: "0901 234 567",
      diaChi: "12 Nguyễn Trãi, Hà Nội",
      ghiChu: "Tầng 5, tòa nhà văn phòng",
      phiGiao: 25000,
      thoiGian: "25–35 phút"
    }
  ];

  var DON_HANG_MAU = [
    {
      maDon: "#MAM0826",
      thoiGian: "24/12/2026 10:30",
      trangThai: "dang-xu-ly",
      nhanTrangThai: "Đang chuẩn bị",
      buoc: 2,
      duKien: "20–30 phút",
      nguoiNhan: "Nguyễn Minh Anh",
      sdt: "0901 234 567",
      diaChi: "96A Trần Phú, Hà Đông (Cổng chính)",
      phuongThuc: "Tiền mặt",
      maGiam: "",
      tamTinh: 79000,
      phiGiao: 15000,
      giamGia: 0,
      tongCong: 94000,
      cacMon: [{ id: "m1", ten: "Combo bò đôi", quan: "Măm!", gia: 79000, soLuong: 1 }]
    },
    {
      maDon: "#MAM0825",
      thoiGian: "23/12/2026 18:40",
      trangThai: "hoan-thanh",
      nhanTrangThai: "Hoàn thành",
      buoc: 4,
      duKien: "Đã giao",
      nguoiNhan: "Nguyễn Minh Anh",
      sdt: "0901 234 567",
      diaChi: "96A Trần Phú, Hà Đông",
      phuongThuc: "Visa •••• 4242",
      maGiam: "",
      tamTinh: 69000,
      phiGiao: 15000,
      giamGia: 0,
      tongCong: 84000,
      cacMon: [{ id: "m2", ten: "Gà giòn nguyên vị", quan: "Măm!", gia: 69000, soLuong: 1 }]
    },
    {
      maDon: "#MAM0824",
      thoiGian: "22/12/2026 11:20",
      trangThai: "hoan-thanh",
      nhanTrangThai: "Hoàn thành",
      buoc: 4,
      duKien: "Đã giao",
      nguoiNhan: "Nguyễn Minh Anh",
      sdt: "0901 234 567",
      diaChi: "96A Trần Phú, Hà Đông",
      phuongThuc: "Tiền mặt",
      maGiam: "",
      tamTinh: 45000,
      phiGiao: 15000,
      giamGia: 0,
      tongCong: 60000,
      cacMon: [{ id: "m3", ten: "Burger gà giòn", quan: "Măm!", gia: 45000, soLuong: 1 }]
    }
  ];

  function boDau(chuoi) {
    if (!chuoi) return "";
    return String(chuoi)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase()
      .trim();
  }

  function dinhDangTien(so) {
    var n = Math.round(Number(so) || 0);
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "đ";
  }

  function timMonTheoId(id) {
    for (var i = 0; i < MON_AN.length; i++) {
      if (MON_AN[i].id === id) return MON_AN[i];
    }
    return null;
  }

  function timMonTheoFile(fileName) {
    var f = (fileName || "").toLowerCase().replace(/\.html$/, "");
    if (f === "combo-bo-doi-tim-kiem" || f === "combo-bo-doi-don-hang") f = "combo-bo-doi";
    if (f === "kfc-burger-zinger-trang-chu") f = "kfc-burger-zinger";
    for (var i = 0; i < MON_AN.length; i++) {
      if (MON_AN[i].slug === f) return MON_AN[i];
    }
    return null;
  }

  function timMonTheoHref(href) {
    if (!href) return null;
    var clean = href.split("?")[0].split("#")[0];
    var file = clean.split("/").pop();
    return timMonTheoFile(file);
  }

  function timKiemMon(tuKhoa, loaiId, hangId) {
    var kw = boDau(tuKhoa);
    var lId = Number(loaiId) || 0;
    var hId = Number(hangId) || 0;
    return MON_AN.filter(function (m) {
      if (lId && m.loaiId !== lId) return false;
      if (hId && m.hangId !== hId) return false;
      if (!kw) return true;
      var hay = boDau(m.ten + " " + m.quan + " " + m.loai + " " + m.moTa + " " + m.gia);
      var tuList = kw.split(/\s+/);
      for (var i = 0; i < tuList.length; i++) {
        if (tuList[i] && hay.indexOf(tuList[i]) === -1) return false;
      }
      return true;
    });
  }

  global.MAM_DU_LIEU = {
    TEN_HANG: TEN_HANG,
    TEN_LOAI: TEN_LOAI,
    MON_AN: MON_AN,
    MA_GIAM_GIA: MA_GIAM_GIA,
    DIA_CHI_MAC_DINH: DIA_CHI_MAC_DINH,
    DON_HANG_MAU: DON_HANG_MAU,
    boDau: boDau,
    dinhDangTien: dinhDangTien,
    timMonTheoId: timMonTheoId,
    timMonTheoFile: timMonTheoFile,
    timMonTheoHref: timMonTheoHref,
    timKiemMon: timKiemMon
  };
})(window);
