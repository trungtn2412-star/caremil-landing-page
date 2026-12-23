# Dawn Bridge® CareMIL – Landing Page (Tham khảo cấu trúc Vinasoy Veyo)

Thư mục này chứa bản dựng landing page HTML/CSS/JS thuần, không cần build tool, mô phỏng bố cục, nhịp điệu sóng sữa và tương tác của [trang Sữa hạt Veyo (Vinasoy)](https://vinasoy.com/nhan-hieu/sua-hat-veyo/) nhưng được thiết kế lại theo nhận diện **Dawn Bridge® CareMIL** (xanh dương bầu trời – xanh navy – vàng đồng – nền kem sữa `#FFFAF0`).

## Cấu trúc tệp
- `index.html` – Giao diện đầy đủ các khu vực: Header, Hero Carousel, Câu chuyện CareMIL + Kệ trụ cột, Vòng tròn tương tác 6 Cam kết / 6 Trụ cột, 4 khối chi tiết xen kẽ (gồm 3-Tab `Thành phần | Thông tin dinh dưỡng | Bản công bố`, So sánh trục Ruột–Não, Chuyển đổi `L-glutamine / Choline / L-lysine`, Hướng dẫn pha 4 bước + Tính khẩu phần theo độ tuổi), Bản đồ bong bóng dinh dưỡng (lọc theo nhóm), FAQ Accordion, Ảnh gia đình Pre-footer, Footer Dawn Bridge & 2 Modal.
- `styles.css` – Hệ thống màu, typography (`Baloo 2` + `Nunito` hỗ trợ đầy đủ dấu tiếng Việt), sóng sữa SVG, hiệu ứng orbital và responsive mobile/tablet/desktop.
- `app.js` – Toàn bộ dữ liệu dinh dưỡng đối chiếu từ `PRD-001_CareMIL.md` / nhãn 25/06/2026 và logic tương tác.
- `assets/img/` – Bộ 8 hình ảnh studio tạo riêng cho CareMIL.

## Cách xem nhanh
Mở trực tiếp `index.html` bằng trình duyệt bất kỳ (Chrome/Edge/Safari). Nếu muốn chạy qua HTTP server cục bộ:
```powershell
python -m http.server 8080
```
Sau đó mở `http://localhost:8080`.

## Checklist xác minh trước khi công bố thương mại
Tài liệu nguồn (Brochure 2 trang & Bản vẽ nhãn ngày `25 JUNE 2026`) hiện có một số điểm khác biệt cần đội ngũ xác nhận lại với artwork gốc/hồ sơ công bố tại Việt Nam:
1. **Khối lượng tịnh:** Dòng tiêu đề trên file PDF nhãn ghi `Canister 700g`, trong khi artwork và bảng khẩu phần (`22 × 36g = 792g`) ghi `Net Weight 800g`.
2. **Chủng lợi khuẩn:** Brochure cũ ghi `Bifidobacterium lactis BB-12`; bản vẽ nhãn 25/06/2026 ghi `Lactobacillus acidophilus NCFM` và `Bifidobacterium lactis Bi-07`.
3. **Số lượng vitamin & khoáng chất:** Brochure ghi `24 Vitamins & Minerals`; nhãn mới ghi `23 Vitamins & Minerals` (13 vitamin + 10 khoáng chất).
4. **Độ tuổi khuyến nghị:** Brochure in `AGE 1+`; nhãn mới ghi bảng khẩu phần cho `3–4 tuổi` (2 ly/ngày) và `5–12 tuổi` (3 ly/ngày).
5. **Số mũ CFU lợi khuẩn:** Bản vẽ nhãn thu nhỏ đọc sơ bộ `~1 × 10⁹ cfu/100g` (`3.60 × 10⁸ cfu/36g`) — cần xác nhận từ file vector PDF gốc và phiếu kiểm nghiệm.
6. **Thuật ngữ công bố / pháp lý:** Ngôn từ trên trang đã được điều chỉnh theo hướng dinh dưỡng bổ sung, không cam kết điều trị bệnh lý (như ASD/ADHD hay bệnh tiêu hóa). Cần gắn link PDF *Bản tự công bố sản phẩm*, số hotline thực tế và API lưu form liên hệ khi go-live.
