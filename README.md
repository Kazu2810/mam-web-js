# Măm! — Website đặt đồ ăn nhanh (Phiên bản JavaScript tương tác thật, chạy offline & GitHub Pages)

Phiên bản nâng cấp có **JavaScript thuần (Vanilla JS + `localStorage`)** được tách riêng tại thư mục `Phát Triển - JS/` (giữ nguyên 100% bản HTML & CSS thuần trong `Phat trien/`). Mở [index.html](index.html) bằng trình duyệt là chạy ngay, không cần cài máy chủ hay kết nối mạng.

## Tính năng JavaScript nổi bật (học theo cấu trúc ABOPC-static)
- **Thanh tìm kiếm nhập trực tiếp ngay trên Header:** Gõ tiếng Việt có dấu hoặc không dấu (`burger`, `gà`, `kfc`, `trà đào`, `79`...) hiện ngay bảng gợi ý kèm ảnh, giá, nút `+` thêm nhanh và bấm `Enter` sang trang lọc 3 chiều (`?q=`, `?hang=`, `?danh-muc=`).
- **Giỏ hàng thật đồng bộ mọi trang (`localStorage`):** Thêm nhiều món từ trang chủ, tìm kiếm, chi tiết món hay bảng gợi ý → số lượng ở header tự nhảy → mở giỏ hàng tăng/giảm số lượng tự do (`1–99`), xóa món, tự tính `Tạm tính`.
- **Tính toán giá thật & tạo đơn hàng thật:** Trang xác nhận đơn tự tính `Tạm tính + Phí giao hàng (15.000đ Hà Đông / 25.000đ nội thành) − Giảm giá (MAM10, FREESHIP, COMBO20, MAM30)` kèm kiểm tra điều kiện đơn tối thiểu; bấm **Đặt hàng** tạo mã đơn mới (`#MAM0827...`) lưu vào lịch sử đơn.
- **Tra cứu đơn hàng & Món yêu thích đồng bộ thật:** Gõ mã đơn (`#MAM0826`, `#MAM0827`...), tên món hoặc SĐT ở `tra-cuu-don.html` để xem tiến trình 4 bước và chi tiết giá; bấm tim `♥` ở tìm kiếm hoặc chi tiết món sẽ đồng bộ sang `yeu-thich.html`.

### 4 file JavaScript trong thư mục `js/`
- `js/du-lieu.js`: Dữ liệu 32 món ăn, 5 thương hiệu, mã giảm giá, địa chỉ, đơn mẫu & hàm bỏ dấu tiếng Việt.
- `js/kho-luu-tru.js`: Đọc/ghi `localStorage`, động cơ tính toán giá (`tinhToanDon`) và quản lý đơn hàng.
- `js/giao-dien.js`: Thanh tìm kiếm sống trên Header + gợi ý thả xuống + Modal giỏ hàng động toàn cục + Toast thông báo.
- `js/ung-dung.js`: Bộ điều khiển cho Trang chủ, Tìm kiếm 3 chiều, 35 trang Chi tiết món (SL động + gửi đánh giá thật), Yêu thích, Xác nhận đơn, Thành công, Danh sách đơn & Tra cứu đơn.

---

## 1. Cấu trúc thư mục theo 4 vai trò thành viên

Tổng cộng **97 trang HTML** (96 trang nội dung + `tong-hop-trang.html`), **6 file CSS**, **5 file font `Be Vietnam Pro`**, **114 ảnh/SVG** — 100% offline, không dùng JavaScript:

```text
Phat trien/
├── index.html                        Trang chủ khách (Hưng — đặt ở gốc để mở web ngay)
├── tong-hop-trang.html               Mục lục tra cứu toàn bộ 96 trang nội dung (Đức ghép)
├── README.md                         Bản đồ code, kịch bản demo & câu hỏi vấn đáp (file này)
│
├── trang-chu-dang-nhap (Hung)/       [Hưng — 13 trang + index.html = 14 trang]
│   ├── trang-chu-thanh-vien.html     Trang chủ đã đăng nhập Nguyễn Minh Anh
│   ├── tim-kiem.html                 Tìm kiếm & lọc 2 chiều danh mục × quán
│   ├── yeu-thich.html                Danh sách món ăn yêu thích (bỏ tim & trạng thái trống thuần CSS)
│   ├── tro-chuyen.html               Hộp trò chuyện hỗ trợ (+ bản từ chi tiết đơn)
│   ├── dang-nhap.html                Đăng nhập (có liên kết Quên mật khẩu)
│   ├── dang-ky.html                  Đăng ký tài khoản
│   ├── quen-mat-khau.html            Khôi phục mật khẩu thuần CSS
│   ├── gioi-thieu.html               Giới thiệu dịch vụ Măm!
│   ├── bang-mau-giao-dien.html       Bảng mẫu màu sắc, nút bấm & kiểu chữ (Design System)
│   └── xoa-the-*.html                3 hộp xác nhận xóa thẻ (Visa 4242, MC 8036, Visa 9012)
│
├── mon-va-gio-hang (Duc)/            [Đức — 44 trang]
│   ├── chi-tiet/                     35 trang chi tiết món đặt theo tên món thật (đủ 32 món)
│   ├── gio-hang*.html                5 trạng thái giỏ hàng độc lập
│   ├── xac-nhan-don.html             Xác nhận đơn hàng (cộng/trừ SL & mã giảm giá trực tiếp)
│   ├── khuyen-mai.html               Khuyến mãi & mã giảm giá
│   ├── kho-voucher.html              Kho Voucher của tôi (6 tab lọc + hộp điều kiện)
│   └── mam-xu.html                   Măm! Xu (điểm danh 7 ngày, đổi xu, lọc lịch sử)
│
├── tai-khoan (Hieu)/                 [Hiệu — 17 trang]
│   ├── thong-tin-tai-khoan.html      Hồ sơ Nguyễn Minh Anh
│   ├── chon-dia-chi*.html            Chọn địa chỉ giao hàng
│   ├── them-dia-chi*.html            Thêm địa chỉ mới (gợi ý & khóa ngoài khu vực)
│   ├── so-dia-chi*.html              Sổ địa chỉ & các trạng thái thêm/xóa
│   ├── xoa-dia-chi-*.html            Xác nhận xóa địa chỉ Nhà riêng / Công ty
│   ├── xac-nhan-chua-co-dia-chi.html Xác nhận đơn (khách chưa chọn địa chỉ)
│   ├── dang-nhap-khi-dat.html        Đăng nhập nhanh trong lúc đặt hàng
│   ├── them-the.html                 Thêm thẻ thanh toán
│   └── cai-dat.html                  Cài đặt tài khoản (#mat-khau, #xoa-tai-khoan)
│
├── don-va-thanh-toan (Dung)/         [Dũng — 21 trang]
│   ├── dat-hang-thanh-cong.html      Đặt hàng thành công (luồng chuẩn)
│   ├── theo-doi-don.html             Theo dõi đơn hàng (luồng chuẩn)
│   ├── tra-cuu-don.html              Tra cứu đơn hàng theo mã (#MAM0826, #MAM0825, #MAM0824)
│   ├── xac-nhan-khach*.html          Xác nhận đơn khách (Nhà riêng / Công ty)
│   ├── thanh-cong-khach*.html        Đặt hàng thành công khách (Nhà riêng / Công ty)
│   ├── don-hang-cua-toi.html         Danh sách 3 đơn mẫu (+ bản thành viên)
│   ├── chi-tiet-don*.html            Chi tiết & theo dõi đơn hàng
│   ├── xac-nhan-thanh-vien*.html     Xác nhận đơn thành viên (Nhà riêng / Công ty)
│   ├── thanh-cong-thanh-vien*.html   Đặt hàng thành công thành viên
│   └── thanh-toan*.html              Phương thức thanh toán & 5 biến thể thẻ
│
├── css/                              6 file CSS (khớp 1-1 với 4 vai trò)
│   ├── phong-chu.css                 @font-face Be Vietnam Pro offline (5 trọng số)
│   ├── chung.css                     Dùng chung toàn web (Header dính, skip-link, focus-visible, nút, hộp nổi, popup giỏ hàng)
│   ├── trang-chu-dang-nhap (Hung).css       [Hưng]  Trang chủ, giỏ đa món, dải Măm! Xu, tìm kiếm, món yêu thích, đăng nhập, giới thiệu, bảng mẫu
│   ├── mon-va-gio-hang (Duc).css            [Đức]   Chi tiết món, giỏ hàng, xác nhận đơn, khuyến mãi, Kho Voucher, Măm! Xu
│   ├── tai-khoan (Hieu).css                 [Hiệu]  Hồ sơ, sổ địa chỉ, đăng nhập khi đặt, thêm thẻ, cài đặt
│   └── don-va-thanh-toan (Dung).css         [Dũng]  Xác nhận đơn, đặt thành công, danh sách/theo dõi/tra cứu đơn, thanh toán
│
├── images/                           114 ảnh & icon SVG (dung-chung/, mon-an/, tai-khoan/, dat-hang/)
└── fonts/                            5 file BeVietnamPro-*.ttf chạy offline
```

---

## 2. Bảng phân công 4 thành viên

| Thành viên | Vai trò & thư mục | Frame số & mở rộng | Số file HTML | File CSS riêng |
|---|---|---|:---:|---|
| **Hưng** | `trang-chu-dang-nhap (Hung)/` *(+ `index.html`)* | `01–02, 05, 15–16, 33–35` + Món yêu thích, Quên MK, Giới thiệu, Bảng mẫu | **14** | `css/trang-chu-dang-nhap (Hung).css` *(+ `chung.css`, `phong-chu.css`)* |
| **Đức** | `mon-va-gio-hang (Duc)/` *(+ `tong-hop-trang.html`)* | `03–04, 06–11, 37–39` | **44** *(+1)* | `css/mon-va-gio-hang (Duc).css` |
| **Hiệu** | `tai-khoan (Hieu)/` *(+ Menu 17 Header B)* | `17–24, 32, 36` | **17** | `css/tai-khoan (Hieu).css` |
| **Dũng** | `don-va-thanh-toan (Dung)/` | `12–13, 25–31` + Tra cứu đơn | **21** | `css/don-va-thanh-toan (Dung).css` |

---

## 3. Quy ước kỹ thuật

- **100% HTML & CSS thuần offline:** Không JavaScript, không thư viện/CDN ngoài, không `style=` inline, không `!important`.
- **Mỗi trang nội dung nạp đúng 2 file CSS:** `css/chung.css` trước, file CSS đúng vai trò thành viên sau *(riêng `tong-hop-trang.html` chỉ nạp `css/chung.css`)*.
- **Đặt tên class tiếng Việt không dấu rõ nghĩa:** `.khung`, `.dau-trang`, `.an-di`, `.trang-chu-*`, `.mon-*`, `.gio-*`, `.xac-nhan-*`, `.khuyen-mai-*`, `.voucher-*`, `.xu-*`, `.tai-khoan-*`, `.dia-chi-*`, `.cai-dat-*`, `.don-hang-*`, `.thanh-toan-*`.
- **Tương tác thuần CSS:** `radio`/`checkbox` + `:checked ~`, CSS `counter-increment` (giỏ đa món 1–5 phần), `<details>/<summary>`, `:target` + neo cố định.
- **Responsive toàn bộ trang & ẩn thanh cuộn:** Hỗ trợ mượt màn hình máy tính, máy tính bảng và di động.
- **Trợ năng (Accessibility) & đầu trang dính:** Thanh đầu trang giữ cố định khi cuộn (`position: sticky; top: 0`), liên kết bỏ qua đầu trang (`.bo-qua`), viền `:focus-visible` rõ nét khi dùng bàn phím `Tab`.

---

## 4. Kịch bản bấm thử demo (12 luồng trực tiếp trên trình duyệt)

1. **Giỏ hàng đa món thuần CSS:** Ở `index.html`, bấm nút `+` trên nhiều món khác nhau → số đỏ trên nút **Giỏ hàng** tự cộng → mở giỏ hàng để tăng/giảm `1–5` phần từng món hoặc bấm **Xóa**, tổng tiền tự tính bằng `CSS counter-increment`.
2. **Lọc 2 chiều danh mục × thương hiệu:** Mở `trang-chu-dang-nhap (Hung)/tim-kiem.html`, chọn đồng thời danh mục bên trái và quán phía trên → lưới 32 món và bộ đếm số lượng đổi tức thì; bấm **Xóa bộ lọc** để khôi phục.
3. **Chi tiết 32 món ăn:** Bấm vào bất kỳ món nào để xem trang chi tiết riêng trong `mon-va-gio-hang (Duc)/chi-tiet/` kèm lựa chọn kích cỡ, topping và popup giỏ hàng.
4. **Cộng/trừ số lượng & mã giảm giá khi đặt hàng:** Vào `mon-va-gio-hang (Duc)/xac-nhan-don.html` hoặc `don-va-thanh-toan (Dung)/xac-nhan-thanh-vien.html`, bấm `− / +` (1↔2 phần) và chọn mã `MAM10`, `FREESHIP`, `COMBO20` → Tạm tính, Phí giao hàng, Giảm giá và Tổng cộng tự cập nhật.
5. **Điểm danh Măm! Xu & Kho Voucher:** Từ dải **Măm! Xu • Điểm danh** trên trang chủ → `mon-va-gio-hang (Duc)/mam-xu.html` (bấm điểm danh ngày thứ 4, đổi xu lấy voucher, lọc lịch sử xu) và `kho-voucher.html` (lọc 6 nhóm voucher).
6. **Đăng nhập, Đăng ký & Quên mật khẩu:** Vào `trang-chu-dang-nhap (Hung)/dang-nhap.html` (thử nút hiện/ẩn mật khẩu, bấm **Quên mật khẩu?** → `quen-mat-khau.html` để nhận thông báo xác nhận).
7. **Sổ địa chỉ & kiểm tra ngoài khu vực:** Vào `tai-khoan (Hieu)/so-dia-chi.html` (đổi địa chỉ mặc định bằng radio thuần CSS) và `them-dia-chi.html` (chọn Hải Phòng để thấy trạng thái khóa nút lưu ngoài phạm vi giao).
8. **Quản lý thẻ & thanh toán:** Vào `don-va-thanh-toan (Dung)/thanh-toan.html`, đổi phương thức mặc định, thêm thẻ ở `tai-khoan (Hieu)/them-the.html` hoặc xóa thẻ qua 3 hộp xác nhận `xoa-the-*.html`.
9. **Đánh giá 1–5 sao & theo dõi đơn:** Vào `don-va-thanh-toan (Dung)/don-hang-cua-toi.html`, bấm **Đánh giá** để mở hộp chọn sao thuần CSS; vào `chi-tiet-don.html` xem tiến trình giao hàng 4 bước.
10. **Tra cứu đơn hàng theo mã:** Mở `don-va-thanh-toan (Dung)/tra-cuu-don.html`, chuyển qua lại 3 mã `#MAM0826`, `#MAM0825`, `#MAM0824` để xem chi tiết từng đơn.
11. **Món ăn yêu thích:** Mở trực tiếp từ menu tài khoản thả xuống (**Minh Anh ▾ → Món yêu thích**) hoặc cột trái trang Tìm kiếm (`tim-kiem.html`), bấm **Bỏ ♥** từng món — khi bỏ hết 4 món sẽ tự hiện màn hình trạng thái trống.
12. **Trang nội bộ & mở rộng (mở trực tiếp cho dev/vấn đáp, không gắn trên giao diện sản phẩm):** `tong-hop-trang.html` (mục lục đủ 97 trang), `trang-chu-dang-nhap (Hung)/bang-mau-giao-dien.html`, `trang-chu-dang-nhap (Hung)/gioi-thieu.html`.

---

## 5. Câu hỏi vấn đáp giảng viên thường hỏi

- **Hỏi: Không dùng JavaScript thì làm sao giỏ hàng tự đếm số món và cộng tổng tiền?**
  *Đáp:* Mỗi món có 6 nút `input[type="radio"]` (số lượng `0` đến `5`) đặt làm phần tử anh em phía trên header và popup giỏ. Khi người dùng bấm `<label>` trên thẻ món hoặc nút `− / +`, CSS dùng `counter-increment` trên các radio đang `:checked` để cộng dồn `gio-dem` (số lượng) và `gio-tien` (tổng tiền theo đơn vị nghìn đồng) rồi hiển thị qua `::after { content: counter(...) }`.
- **Hỏi: Trang xác nhận đơn tính giảm giá (`MAM10`, `FREESHIP`, `COMBO20`) bằng cách nào?**
  *Đáp:* Kết hợp 2 nhóm radio thuần CSS (nhóm số lượng `1`/`2` và nhóm mã giảm giá `0`/`1`/`2`/`3`), sử dụng tổ hợp chọn anh em `:checked ~ :checked ~` để hiển thị đúng dòng giá trị tương ứng mà không cần 1 dòng JavaScript nào.
- **Hỏi: Vì sao tách 6 file CSS và mỗi trang chỉ nạp đúng 2 file?**
  *Đáp:* `phong-chu.css` (nạp qua `@import` trong `chung.css`) và `chung.css` quản lý toàn bộ phần dùng chung (reset, header dính, nút, popup, lưới chuẩn), còn 4 file CSS gắn tên 4 thành viên (`Hưng`, `Đức`, `Hiệu`, `Dũng`) tách biệt tuyệt đối phạm vi CSS bằng tiền tố class riêng nên ghép nhóm không bao giờ xung đột style.
- **Hỏi: Làm sao đảm bảo web mở offline 100% ở mọi máy không có mạng?**
  *Đáp:* Toàn bộ 5 tệp font `Be Vietnam Pro` được tải cục bộ vào thư mục `fonts/`, 114 ảnh/icon SVG nằm trong `images/`, mọi liên kết đều là đường dẫn tương đối, không nhúng CDN, Google Fonts hay đường dẫn `http(s)://`.
- **Hỏi: Khi đặt `position: sticky` cho đầu trang, vì sao dùng `overflow-x: clip` thay cho `overflow-x: hidden` trên `html, body`?**
  *Đáp:* Theo đặc tả CSS, `overflow-x: hidden` trên phần tử cha tạo scroll container mới khiến `position: sticky` không thể dính khi cuộn trang. `overflow-x: clip` vẫn chặn tràn ngang sạch sẽ nhưng giữ nguyên khả năng dính của đầu trang.
