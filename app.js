/* ==========================================================================
   Dawn Bridge CareMIL Landing Page — Interactive Behavior
   All nutrition facts strictly match PRD-001 / 25 June 2026 label artwork.
   ========================================================================== */

(() => {
  'use strict';

  /* ---------- 1. Verified Label Data (Per 100g | Per 36g Serving) ---------- */
  const NUTRITION_ROWS = [
    { type: 'sec', name: 'Năng lượng & Đa lượng' },
    { name: 'Năng lượng (Energy)', p100: '389 kcal', p36: '140 kcal' },
    { name: 'Chất béo (Fat)', p100: '10.8 g', p36: '3.9 g' },
    { name: 'Acid béo không bão hòa đơn', p100: '0.4 g', p36: '0.1 g', sub: true },
    { name: 'Acid béo không bão hòa đa', p100: '1.3 g', p36: '0.5 g', sub: true },
    { name: 'Acid béo bão hòa', p100: '9.3 g', p36: '3.3 g', sub: true },
    { name: 'Acid béo trans', p100: '0 g', p36: '0 g', sub: true },
    { name: 'Cholesterol', p100: '0 mg', p36: '0 mg' },
    { name: 'Chất đạm (Protein)', p100: '14.6 g', p36: '5.3 g' },
    { name: 'Carbohydrate', p100: '52.3 g', p36: '18.8 g' },
    { name: 'Đường tổng (Total Sugars)', p100: '7.7 g', p36: '2.8 g', sub: true },
    { name: 'Chất xơ (Dietary Fibre)', p100: '10.5 g', p36: '3.8 g' },
    { name: 'Fructooligosaccharides (FOS)', p100: '1.1 g', p36: '0.4 g', sub: true },

    { type: 'sec', name: '13 Vitamin' },
    { name: 'Vitamin A', p100: '540.0 µg', p36: '194.4 µg' },
    { name: 'Vitamin D3', p100: '9.4 µg', p36: '3.4 µg' },
    { name: 'Vitamin E', p100: '6.3 mg', p36: '2.3 mg' },
    { name: 'Vitamin K1', p100: '30.0 µg', p36: '10.8 µg' },
    { name: 'Vitamin C', p100: '67.5 mg', p36: '24.3 mg' },
    { name: 'Vitamin B9 (Folic Acid)', p100: '165.0 µg', p36: '59.4 µg' },
    { name: 'Vitamin B1 (Thiamine)', p100: '0.8 mg', p36: '0.3 mg' },
    { name: 'Vitamin B2 (Riboflavin)', p100: '1.1 mg', p36: '0.4 mg' },
    { name: 'Vitamin B6 (Pyridoxine)', p100: '7.2 mg', p36: '2.6 mg' },
    { name: 'Vitamin B12 (Cyanocobalamin)', p100: '2.7 µg', p36: '1.0 µg' },
    { name: 'Vitamin B3 (Niacin)', p100: '6.0 mg', p36: '2.2 mg' },
    { name: 'Vitamin B5 (Pantothenic Acid)', p100: '4.2 mg', p36: '1.5 mg' },
    { name: 'Vitamin B7 (Biotin)', p100: '16.5 µg', p36: '5.9 µg' },

    { type: 'sec', name: '10 Khoáng chất' },
    { name: 'Natri (Sodium)', p100: '84 mg', p36: '30.2 mg' },
    { name: 'Kali (Potassium)', p100: '370.0 mg', p36: '133.2 mg' },
    { name: 'Clorua (Chloride)', p100: '215 mg', p36: '77 mg' },
    { name: 'Canxi (Calcium)', p100: '535.7 mg', p36: '192.9 mg' },
    { name: 'Phốt pho (Phosphorus)', p100: '234 mg', p36: '84 mg' },
    { name: 'Magie (Magnesium)', p100: '88.9 mg', p36: '32.0 mg' },
    { name: 'Sắt (Iron)', p100: '7.5 mg', p36: '2.7 mg' },
    { name: 'Kẽm (Zinc)', p100: '8.1 mg', p36: '2.9 mg' },
    { name: 'I-ốt (Iodine)', p100: '80.4 µg', p36: '28.9 µg' },
    { name: 'Selen (Selenium)', p100: '12.9 µg', p36: '4.6 µg' },

    { type: 'sec', name: 'Dưỡng chất chuyên biệt' },
    { name: 'Choline', p100: '150.0 mg', p36: '54.0 mg' },
    { name: 'L-lysine (ghi riêng trên bảng)', p100: '67.0 mg', p36: '24.1 mg' },
    { name: 'L-glutamine', p100: '5000 mg', p36: '1800 mg' },
    { name: 'Probiotic (NCFM & Bi-07)*', p100: 'Cần xác nhận*', p36: 'Cần xác nhận*' },
  ];

  const ORBITAL_DATA = {
    freefrom: {
      centerTitle: 'CAM KẾT<br />TINH KHIẾT',
      items: [
        { code: '01', glyph: '✕G', label: 'Không Gluten', desc: 'Không sử dụng lúa mì, lúa mạch hay lúa mạch đen — phù hợp chế độ ăn hạn chế Gluten cho trẻ nhạy cảm.' },
        { code: '02', glyph: '✕C', label: 'Không Casein', desc: 'Hoàn toàn không chứa đạm Casein từ sữa động vật; nền đạm đến từ đậu Hà Lan phân lập và gạo nảy mầm.' },
        { code: '03', glyph: '✕L', label: 'Không Lactose', desc: 'Loại bỏ hoàn toàn đường sữa Lactose, giảm nguy cơ đầy hơi, khó chịu ở trẻ bất dung nạp Lactose.' },
        { code: '04', glyph: '✕S', label: 'Không Đậu nành', desc: 'Soy-Free — phù hợp cả với trẻ cần tránh đậu nành trong khẩu phần hàng ngày.' },
        { code: '05', glyph: '0đ', label: 'Không Đường Bổ Sung', desc: 'Không thêm đường tinh luyện (No Added Sugar); vị ngọt dịu nhẹ từ Erythritol và nguyên liệu thực vật tự nhiên.' },
        { code: '06', glyph: '✓', label: 'Không Màu & Bảo Quản', desc: 'Không phẩm màu tổng hợp, không chất bảo quản — hương vị dịu nhẹ từ bột hạt Vanilla tự nhiên.' },
      ],
    },
    pillars: {
      centerTitle: 'TRỤ CỘT<br />DINH DƯỠNG',
      items: [
        { code: '01', glyph: 'P', label: 'Đạm Thực Vật Cao', desc: '14,6 g protein / 100g bột (5,3 g / ly 36g) từ đậu Hà Lan phân lập (Pea Protein Isolate) kết hợp gạo nảy mầm.' },
        { code: '02', glyph: 'B', label: 'Lợi Khuẩn Kép', desc: 'Kết hợp Lactobacillus acidophilus NCFM và Bifidobacterium lactis Bi-07 theo công bố nhãn 25/06/2026.' },
        { code: '03', glyph: 'F', label: 'Hệ Xơ FOS & Fibregum™', desc: '10,5 g chất xơ / 100g bột gồm chất xơ hòa tan từ sắn, FOS (1,1 g/100g) và gôm Acacia Fibregum™ (Nexira, Pháp).' },
        { code: '04', glyph: '23', label: '23 Vitamin & Khoáng', desc: 'Đầy đủ 13 vitamin (A, D3, E, K1, C và nhóm B) cùng 10 khoáng chất (Canxi, Sắt, Kẽm, Magie, I-ốt, Selen...).' },
        { code: '05', glyph: 'M', label: 'Dầu Thực Vật & MCT', desc: 'Nguồn năng lượng chất béo sạch từ dầu hướng dương và MCT dầu dừa — 0 mg cholesterol, 0 g chất béo trans.' },
        { code: '06', glyph: 'A', label: 'Choline & Acid Amin', desc: 'Bổ sung bộ 3 L-glutamine (1.800 mg/ly), Choline (54 mg/ly) và L-lysine (24,1 mg/ly).' },
      ],
    },
  };

  const AMINO_DATA = {
    glutamine: {
      title: 'L-glutamine',
      subtitle: 'Nguồn năng lượng ưu tiên cho niêm mạc ruột & miễn dịch',
      p100: '5.000 mg',
      p36: '1.800 mg',
      body: 'L-glutamine là acid amin dồi dào nhất trong cơ thể, đóng vai trò quan trọng trong việc duy trì cấu trúc hàng rào niêm mạc ruột, hỗ trợ hệ thống miễn dịch tự nhiên, phát triển cơ bắp và phục hồi thể chất.',
      points: [
        'Hỗ trợ bảo vệ toàn vẹn niêm mạc tiêu hóa',
        'Đồng hành cùng hệ miễn dịch khỏe mạnh',
        'Góp phần phát triển khối cơ và cân nặng lành mạnh',
      ],
      note: '* Thông tin mang tính giáo dục dinh dưỡng về thành phần đơn lẻ, không thay thế tư vấn y khoa cá nhân hóa.',
    },
    choline: {
      title: 'Choline',
      subtitle: 'Tiền chất dẫn truyền thần kinh & phát triển não bộ',
      p100: '150,0 mg',
      p36: '54,0 mg',
      body: 'Choline (dạng Choline Bitartrate trên nhãn CareMIL) tham gia cấu tạo màng tế bào và tổng hợp acetylcholine — chất dẫn truyền thần kinh liên quan đến trí nhớ, học tập, kiểm soát vận động và sự tập trung ở trẻ.',
      points: [
        'Hỗ trợ cân bằng kết nối và dẫn truyền thần kinh',
        'Đồng hành cùng kỹ năng vận động và khả năng tập trung',
        'Góp phần vào nền tảng dinh dưỡng não bộ cho trẻ nhỏ',
      ],
      note: '* CareMIL là thực phẩm bổ sung dinh dưỡng; không thay thế chẩn đoán hay trị liệu đối với ASD/ADHD.',
    },
    lysine: {
      title: 'L-lysine',
      subtitle: 'Acid amin thiết yếu cho hấp thu Canxi & tăng trưởng',
      p100: '67,0 mg',
      p36: '24,1 mg',
      body: 'L-lysine là acid amin thiết yếu cơ thể không tự tổng hợp được, tham gia tổng hợp collagen, hỗ trợ hấp thu Canxi và phát triển khối cơ. Số liệu 67 mg/100g là lượng L-lysine tự do bổ sung ghi riêng trên bảng nhãn (chưa tính lượng lysine có sẵn trong protein đậu Hà Lan).',
      points: [
        'Hỗ trợ tăng cường hấp thu Canxi & tạo collagen',
        'Góp phần phát triển cơ bắp và cảm giác ăn ngon',
        'Đồng hành cân bằng cảm xúc trong sinh hoạt hằng ngày',
      ],
      note: '* Lượng L-lysine tổng hợp trong toàn khẩu phần thực tế cao hơn do có thêm protein nền đậu Hà Lan & gạo nảy mầm.',
    },
  };

  const NUTRIENT_BUBBLES = [
    { cat: 'core', name: 'Đạm thực vật', p100: '14.6 g', p36: '5.3 g', desc: 'Cung cấp từ protein đậu Hà Lan phân lập (Pea Protein Isolate) kết hợp nền gạo nảy mầm, dễ dung nạp cho trẻ kiêng sữa động vật.' },
    { cat: 'core', name: 'L. acidophilus NCFM', p100: 'Theo nhãn gốc*', p36: 'Theo nhãn gốc*', desc: 'Chủng lợi khuẩn được ghi rõ trên bản thiết kế nhãn CareMIL 25/06/2026. Cần đối chiếu artwork PDF gốc để khóa chính xác số mũ CFU.' },
    { cat: 'core', name: 'B. lactis Bi-07', p100: 'Theo nhãn gốc*', p36: 'Theo nhãn gốc*', desc: 'Chủng lợi khuẩn thứ hai đi cùng NCFM trên nhãn CareMIL 25/06/2026, đồng hành cân bằng hệ vi sinh đường ruột.' },
    { cat: 'core', name: 'Chất xơ & FOS', p100: '10.5 g (FOS 1.1g)', p36: '3.8 g (FOS 0.4g)', desc: 'Hệ chất xơ hòa tan kép gồm chất xơ từ sắn, FOS và gôm Acacia Fibregum™ (nhãn hiệu của Nexira, Pháp).' },
    { cat: 'core', name: 'MCT & Dầu hướng dương', p100: 'Chất béo 10.8 g', p36: 'Chất béo 3.9 g', desc: 'Bột dầu thực vật cung cấp năng lượng nhanh từ MCT dầu dừa và acid béo thiết yếu từ dầu hướng dương. 0 mg Cholesterol.' },

    { cat: 'amino', name: 'L-glutamine', p100: '5000 mg', p36: '1800 mg', desc: 'Acid amin hỗ trợ hàng rào niêm mạc ruột, hệ miễn dịch tự nhiên và phát triển cơ bắp ở trẻ em.' },
    { cat: 'amino', name: 'Choline', p100: '150.0 mg', p36: '54.0 mg', desc: 'Tiền chất dẫn truyền thần kinh acetylcholine, góp phần hỗ trợ phát triển não bộ, trí nhớ và vận động.' },
    { cat: 'amino', name: 'L-lysine', p100: '67.0 mg', p36: '24.1 mg', desc: 'Ghi riêng trên bảng nhãn (chưa tính lysine trong protein nền). Hỗ trợ hấp thu Canxi, tạo collagen và phát triển cơ.' },

    { cat: 'mineral', name: 'Canxi', p100: '535.7 mg', p36: '192.9 mg', desc: 'Khoáng chất thiết yếu hình thành hệ xương, răng chắc khỏe ở trẻ đang lớn (từ Calcium carbonate & Tricalcium phosphate).' },
    { cat: 'mineral', name: 'Phốt pho', p100: '234 mg', p36: '84 mg', desc: 'Phối hợp cùng Canxi duy trì cấu trúc xương răng và chuyển hóa năng lượng tế bào.' },
    { cat: 'mineral', name: 'Magie', p100: '88.9 mg', p36: '32.0 mg', desc: 'Tham gia hơn 300 phản ứng enzyme, hỗ trợ chức năng cơ, dẫn truyền thần kinh và thư giãn.' },
    { cat: 'mineral', name: 'Sắt', p100: '7.5 mg', p36: '2.7 mg', desc: 'Hỗ trợ tạo hồng cầu, vận chuyển oxy và duy trì năng lượng tỉnh táo mỗi ngày.' },
    { cat: 'mineral', name: 'Kẽm', p100: '8.1 mg', p36: '2.9 mg', desc: 'Đóng vai trò quan trọng đối với hệ miễn dịch, vị giác (ăn ngon miệng) và phát triển thể chất.' },
    { cat: 'mineral', name: 'Kali', p100: '370.0 mg', p36: '133.2 mg', desc: 'Khoáng chất điện giải duy trì cân bằng dịch và hoạt động bình thường của cơ.' },
    { cat: 'mineral', name: 'Natri', p100: '84 mg', p36: '30.2 mg', desc: 'Hàm lượng natri thấp, cân đối điện giải tự nhiên cho trẻ nhỏ.' },
    { cat: 'mineral', name: 'Clorua', p100: '215 mg', p36: '77 mg', desc: 'Hỗ trợ cân bằng điện giải và môi trường dịch vị tiêu hóa.' },
    { cat: 'mineral', name: 'I-ốt', p100: '80.4 µg', p36: '28.9 µg', desc: 'Thiết yếu cho tổng hợp hormone tuyến giáp, tăng trưởng thể chất và phát triển nhận thức.' },
    { cat: 'mineral', name: 'Selen', p100: '12.9 µg', p36: '4.6 µg', desc: 'Chất chống oxy hóa vi lượng bảo vệ tế bào và hỗ trợ miễn dịch.' },

    { cat: 'vitamin', name: 'Vitamin A', p100: '540.0 µg', p36: '194.4 µg', desc: 'Hỗ trợ thị lực khỏe mạnh, biểu mô niêm mạc và sức đề kháng.' },
    { cat: 'vitamin', name: 'Vitamin D3', p100: '9.4 µg', p36: '3.4 µg', desc: 'Tăng cường hấp thu Canxi và Phốt pho, hỗ trợ hệ xương và miễn dịch.' },
    { cat: 'vitamin', name: 'Vitamin E', p100: '6.3 mg', p36: '2.3 mg', desc: 'Chống oxy hóa, góp phần bảo vệ màng tế bào trước gốc tự do.' },
    { cat: 'vitamin', name: 'Vitamin K1', p100: '30.0 µg', p36: '10.8 µg', desc: 'Tham gia vào quá trình đông máu bình thường và khoáng hóa xương.' },
    { cat: 'vitamin', name: 'Vitamin C', p100: '67.5 mg', p36: '24.3 mg', desc: 'Tăng cường sức đề kháng tự nhiên, hỗ trợ tổng hợp collagen và hấp thu sắt thực vật.' },
    { cat: 'vitamin', name: 'Vitamin B1', p100: '0.8 mg', p36: '0.3 mg', desc: 'Thiamine hỗ trợ chuyển hóa carbohydrate thành năng lượng.' },
    { cat: 'vitamin', name: 'Vitamin B2', p100: '1.1 mg', p36: '0.4 mg', desc: 'Riboflavin giúp duy trì chuyển hóa năng lượng và sức khỏe da, niêm mạc.' },
    { cat: 'vitamin', name: 'Vitamin B3', p100: '6.0 mg', p36: '2.2 mg', desc: 'Niacin góp phần duy trì chức năng hệ thần kinh và giảm mệt mỏi.' },
    { cat: 'vitamin', name: 'Vitamin B5', p100: '4.2 mg', p36: '1.5 mg', desc: 'Pantothenic acid tham gia tổng hợp năng lượng và hoạt động tinh thần.' },
    { cat: 'vitamin', name: 'Vitamin B6', p100: '7.2 mg', p36: '2.6 mg', desc: 'Hỗ trợ chuyển hóa protein và tổng hợp chất dẫn truyền thần kinh.' },
    { cat: 'vitamin', name: 'Vitamin B7', p100: '16.5 µg', p36: '5.9 µg', desc: 'Biotin góp phần duy trì chuyển hóa đa lượng và sức khỏe tóc, da.' },
    { cat: 'vitamin', name: 'Folic Acid (B9)', p100: '165.0 µg', p36: '59.4 µg', desc: 'Quan trọng cho quá trình phân chia tế bào và tạo máu.' },
    { cat: 'vitamin', name: 'Vitamin B12', p100: '2.7 µg', p36: '1.0 µg', desc: 'Vitamin nhóm B thiết yếu trong chế độ ăn thực vật, hỗ trợ tạo máu và thần kinh.' },
  ];

  const CAT_LABELS = {
    core: 'Nền & Lợi khuẩn',
    vitamin: 'Vitamin',
    mineral: 'Khoáng chất',
    amino: 'Acid amin & Choline',
  };

  const DOC_DETAILS = {
    label: {
      badge: 'THIẾT KẾ NHÃN 25/06/2026',
      title: 'Thông số nhãn lon CareMIL 800g',
      html: `
        <div class="modal-kv">
          <strong>Tên nhãn:</strong> DAWN BRIDGE CareMIL – Plant-Based Nutrition (Vanilla Flavour)<br />
          <strong>Khối lượng tịnh trên mặt nhãn:</strong> 800 g (22 khẩu phần × 36 g)<br />
          <strong>Mã vạch:</strong> 9 555730 902427<br />
          <strong>Kích thước nhãn thiết kế:</strong> 150 mm × 415 mm (RCD Composite can)<br />
          <strong>Ngày bản vẽ:</strong> 25 JUNE 2026
        </div>
        <p><strong>8 biểu tượng công bố mặt sau:</strong> Gluten Free, Lactose Free, Dairy Free, Casein Free, No Colouring, No Added Sugar, No Preservative, Soy Free.</p>
        <p><strong>Chú thích:</strong> Dòng tiêu đề trên file PDF nhãn ghi “Canister 700g” trong khi artwork và bảng khẩu phần (22 × 36g = 792g) ghi “Net Weight 800g”. Cần xác nhận chính xác quy cách trước khi in và công bố.</p>
      `,
    },
    gmp: {
      badge: 'XUẤT XỨ & SẢN XUẤT',
      title: 'Chủ sở hữu & Nhà sản xuất tại Malaysia',
      html: `
        <div class="modal-kv">
          <strong>Chủ sở hữu sản phẩm (Product Holder):</strong><br />
          DAWN BRIDGE SDN BHD (202001041041 / 1397362-A)<br />
          Số 13, Jalan Ekoperniagaan 2/3, Taman Ekoperniagaan, 81100 Johor Bahru, Johor, Malaysia.<br />
          Email: <a href="mailto:enquiry@dawnbridge.com.my">enquiry@dawnbridge.com.my</a><br />
          Website: www.dawnbridge.com.my
        </div>
        <div class="modal-kv">
          <strong>Nhà sản xuất (Manufactured by):</strong><br />
          OMEGA HEALTH PRODUCTS SDN BHD (201001010511 / 919435-V)<br />
          No. 30, Jalan Mega A, Bandar Teknologi Kajang, 43500 Semenyih, Selangor, Malaysia.
        </div>
        <p>Chứng nhận in trên nhãn: <strong>GMP</strong> và <strong>Buatan Malaysia / Made in Malaysia</strong>.</p>
      `,
    },
    verify: {
      badge: 'ĐỐI CHIẾU NỘI BỘ (PRD-001)',
      title: 'Checklist điểm khác biệt giữa Brochure & Nhãn mới',
      html: `
        <p>Để đảm bảo tính minh bạch khoa học trước khi phát hành chính thức, đội ngũ cần xác minh 5 điểm sau:</p>
        <ul>
          <li><strong>Khối lượng tịnh:</strong> Tiêu đề file nhãn ghi 700g vs artwork ghi 800g (khớp 22 × 36g).</li>
          <li><strong>Chủng lợi khuẩn:</strong> Brochure cũ ghi <em>B. lactis</em> BB-12; nhãn 25/06/2026 ghi <em>L. acidophilus</em> NCFM &amp; <em>B. lactis</em> Bi-07.</li>
          <li><strong>Số vitamin &amp; khoáng:</strong> Brochure ghi 24; nhãn 25/06/2026 ghi 23 (13 vitamin + 10 khoáng chất).</li>
          <li><strong>Độ tuổi khuyến nghị:</strong> Brochure ghi “AGE 1+”; nhãn ghi khẩu phần cho 3–4 tuổi &amp; 5–12 tuổi.</li>
          <li><strong>Số mũ CFU lợi khuẩn:</strong> Cần đối chiếu file PDF vector gốc &amp; phiếu kiểm nghiệm (đọc sơ bộ từ ảnh thu nhỏ là ~1×10⁹ cfu/100g).</li>
        </ul>
      `,
    },
  };

  /* ---------- 2. Header Scroll & Mobile Drawer ---------- */
  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  const updateHeaderScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 36);
  };
  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  window.addEventListener('hashchange', updateHeaderScroll);
  window.addEventListener('load', updateHeaderScroll);
  updateHeaderScroll();

  menuToggle.addEventListener('click', () => {
    const open = mobileDrawer.classList.toggle('is-open');
    menuToggle.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.setAttribute('aria-hidden', String(!open));
  });

  document.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer.classList.remove('is-open');
      menuToggle.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileDrawer.setAttribute('aria-hidden', 'true');
    });
  });

  /* ---------- 3. Hero Carousel ---------- */
  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  const dots = Array.from(document.querySelectorAll('.hero-dot'));
  let currentSlide = 0;
  let slideTimer = null;

  function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === currentSlide));
    dots.forEach((d, i) => {
      d.classList.toggle('is-active', i === currentSlide);
      d.setAttribute('aria-selected', String(i === currentSlide));
    });
  }

  function startAutoSlide() {
    clearInterval(slideTimer);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    slideTimer = setInterval(() => showSlide(currentSlide + 1), 6500);
  }

  document.getElementById('heroPrev').addEventListener('click', () => {
    showSlide(currentSlide - 1);
    startAutoSlide();
  });
  document.getElementById('heroNext').addEventListener('click', () => {
    showSlide(currentSlide + 1);
    startAutoSlide();
  });
  dots.forEach((d) => {
    d.addEventListener('click', () => {
      showSlide(Number(d.dataset.goto));
      startAutoSlide();
    });
  });
  startAutoSlide();
  const heroSection = document.getElementById('home');
  if (heroSection) {
    heroSection.addEventListener('mouseenter', () => clearInterval(slideTimer));
    heroSection.addEventListener('mouseleave', startAutoSlide);
  }

  /* ---------- 4. Populate Nutrition Table & Unit Toggle ---------- */
  const nutriBody = document.getElementById('nutriTableBody');
  nutriBody.innerHTML = NUTRITION_ROWS.map((row) => {
    if (row.type === 'sec') {
      return `<tr class="nutri-sec"><td colspan="3">${row.name}</td></tr>`;
    }
    return `<tr class="${row.sub ? 'nutri-sub' : ''}">
      <td>${row.name}</td>
      <td class="col-100g">${row.p100}</td>
      <td class="col-serving">${row.p36}</td>
    </tr>`;
  }).join('');

  const nutriTable = document.getElementById('nutriTable');
  document.querySelectorAll('.unit-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.unit-pill').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      nutriTable.dataset.mode = btn.dataset.unit;
    });
  });

  /* ---------- 5. Veyo Signature 3-Tab Panel ---------- */
  const tabBtns = Array.from(document.querySelectorAll('.tab-btn'));
  const tabPanels = Array.from(document.querySelectorAll('.tab-panel'));
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = `panel-${btn.dataset.tab}`;
      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      tabPanels.forEach((p) => {
        const active = p.id === target;
        p.classList.toggle('is-active', active);
        p.hidden = !active;
      });
    });
  });

  /* ---------- 6. Orbital Infographic Ring (6 Commitments / 6 Pillars) ---------- */
  const orbitalNodes = document.getElementById('orbitalNodes');
  const orbitalCenterTitle = document.getElementById('orbitalCenterTitle');
  const odcBadge = document.getElementById('odcBadge');
  const odcTitle = document.getElementById('odcTitle');
  const odcDesc = document.getElementById('odcDesc');
  const orbitalStage = document.getElementById('orbitalStage');

  function renderOrbital(mode) {
    const data = ORBITAL_DATA[mode];
    orbitalCenterTitle.innerHTML = data.centerTitle;
    const radius = 258;
    const angles = [-90, -30, 30, 90, 150, 210];
    orbitalNodes.innerHTML = data.items.map((item, idx) => {
      const rad = (angles[idx] * Math.PI) / 180;
      const tx = Math.round(Math.cos(rad) * radius);
      const ty = Math.round(Math.sin(rad) * radius);
      return `<button type="button" class="orbit-node ${idx === 0 ? 'is-selected' : ''}" data-idx="${idx}" style="--tx:${tx}px;--ty:${ty}px;transition-delay:${idx * 55}ms">
        <span class="orbit-node-icon">${item.glyph}</span>
        <span class="orbit-node-label">${item.label}</span>
      </button>`;
    }).join('');

    const selectItem = (idx) => {
      const item = data.items[idx];
      odcBadge.textContent = item.code;
      odcTitle.textContent = item.label;
      odcDesc.textContent = item.desc;
      orbitalNodes.querySelectorAll('.orbit-node').forEach((n, i) => {
        n.classList.toggle('is-selected', i === idx);
      });
    };

    orbitalNodes.querySelectorAll('.orbit-node').forEach((node) => {
      node.addEventListener('click', () => selectItem(Number(node.dataset.idx)));
    });
    selectItem(0);
  }

  renderOrbital('freefrom');
  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mode-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderOrbital(btn.dataset.orbital);
    });
  });

  /* ---------- 7. Amino Trio Interactive Switcher ---------- */
  const adbTitle = document.getElementById('adbTitle');
  const adbSubtitle = document.getElementById('adbSubtitle');
  const adb100g = document.getElementById('adb100g');
  const adb36g = document.getElementById('adb36g');
  const adbBody = document.getElementById('adbBody');
  const adbPoints = document.getElementById('adbPoints');
  const adbNote = document.getElementById('adbNote');
  const labValue = document.getElementById('labValue');
  const labName = document.getElementById('labName');

  document.querySelectorAll('.amino-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      const key = pill.dataset.amino;
      const item = AMINO_DATA[key];
      document.querySelectorAll('.amino-pill').forEach((p) => {
        const active = p === pill;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-selected', String(active));
      });
      adbTitle.textContent = item.title;
      adbSubtitle.textContent = item.subtitle;
      adb100g.textContent = item.p100;
      adb36g.textContent = item.p36;
      adbBody.textContent = item.body;
      adbPoints.innerHTML = item.points.map((pt) => `<li>${pt}</li>`).join('');
      adbNote.textContent = item.note;
      labValue.textContent = item.p36;
      labName.textContent = item.title;
    });
  });

  /* ---------- 8. Age Serving Calculator ---------- */
  const AGE_PLANS = {
    '3-4': { servings: '2 khẩu phần', powder: '72 g (6 muỗng)', water: '360 ml', kcal: '280 kcal' },
    '5-12': { servings: '3 khẩu phần', powder: '108 g (9 muỗng)', water: '540 ml', kcal: '420 kcal' },
  };
  document.querySelectorAll('.age-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.age-pill').forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      const plan = AGE_PLANS[pill.dataset.age];
      document.getElementById('calcServings').textContent = plan.servings;
      document.getElementById('calcPowder').textContent = plan.powder;
      document.getElementById('calcWater').textContent = plan.water;
      document.getElementById('calcKcal').textContent = plan.kcal;
    });
  });

  /* ---------- 9. Interactive Nutrient Bubble Cloud (Brochure Page 2) ---------- */
  const bubbleCloud = document.getElementById('bubbleCloud');
  const biCat = document.getElementById('biCat');
  const biName = document.getElementById('biName');
  const bi100g = document.getElementById('bi100g');
  const bi36g = document.getElementById('bi36g');
  const biDesc = document.getElementById('biDesc');

  function renderBubbles(filter) {
    const list = filter === 'all' ? NUTRIENT_BUBBLES : NUTRIENT_BUBBLES.filter((n) => n.cat === filter);
    bubbleCloud.innerHTML = list.map((n, i) => `
      <button type="button" class="nutri-bubble nb-${n.cat} ${i === 0 ? 'is-selected' : ''}" data-name="${n.name}">
        ${n.name}
      </button>
    `).join('');

    const showNutrient = (name) => {
      const item = NUTRIENT_BUBBLES.find((x) => x.name === name);
      if (!item) return;
      biCat.textContent = CAT_LABELS[item.cat];
      biName.textContent = item.name;
      bi100g.textContent = item.p100;
      bi36g.textContent = item.p36;
      biDesc.textContent = item.desc;
      bubbleCloud.querySelectorAll('.nutri-bubble').forEach((b) => {
        b.classList.toggle('is-selected', b.dataset.name === name);
      });
    };

    bubbleCloud.querySelectorAll('.nutri-bubble').forEach((btn) => {
      btn.addEventListener('click', () => showNutrient(btn.dataset.name));
    });
    if (list[0]) showNutrient(list[0].name);
  }

  // Update count badge on "Tất cả" button dynamically
  const allFilterBtn = document.querySelector('.filter-pill[data-filter="all"]');
  if (allFilterBtn) allFilterBtn.textContent = `Tất cả (${NUTRIENT_BUBBLES.length})`;
  renderBubbles('all');

  document.querySelectorAll('.filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      renderBubbles(pill.dataset.filter);
    });
  });

  /* ---------- 10. FAQ Accordion ---------- */
  document.querySelectorAll('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-a');
      const willOpen = !item.classList.contains('is-open');
      document.querySelectorAll('.faq-item.is-open').forEach((openItem) => {
        openItem.classList.remove('is-open');
        openItem.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
        openItem.querySelector('.faq-a').style.maxHeight = null;
      });
      if (willOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = `${answer.scrollHeight}px`;
      }
    });
  });

  /* ---------- 11. Modals (Document Preview + Contact Form) ---------- */
  const docModal = document.getElementById('docModal');
  const docModalBadge = document.getElementById('docModalBadge');
  const docModalTitle = document.getElementById('docModalTitle');
  const docModalBody = document.getElementById('docModalBody');
  const contactModal = document.getElementById('contactModal');

  function openModal(el) { el.hidden = false; document.body.style.overflow = 'hidden'; }
  function closeModal(el) { el.hidden = true; document.body.style.overflow = ''; }

  document.querySelectorAll('.doc-card').forEach((card) => {
    card.addEventListener('click', () => {
      const info = DOC_DETAILS[card.dataset.doc];
      if (!info) return;
      docModalBadge.textContent = info.badge;
      docModalTitle.textContent = info.title;
      docModalBody.innerHTML = info.html;
      openModal(docModal);
    });
  });

  document.getElementById('docModalClose').addEventListener('click', () => closeModal(docModal));
  document.getElementById('contactModalClose').addEventListener('click', () => closeModal(contactModal));
  document.getElementById('openContactModalBtn').addEventListener('click', () => openModal(contactModal));
  document.getElementById('openContactIconBtn').addEventListener('click', () => openModal(contactModal));

  [docModal, contactModal].forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal(docModal);
      closeModal(contactModal);
    }
  });

  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const fullname = contactForm.fullname.value.trim();
    const phone = contactForm.phone.value.trim();
    if (!fullname || phone.length < 8) {
      formFeedback.className = 'form-feedback err';
      formFeedback.textContent = 'Vui lòng nhập đầy đủ họ tên và số điện thoại hợp lệ.';
      return;
    }
    formFeedback.className = 'form-feedback ok';
    formFeedback.textContent = `Cảm ơn ${fullname}! Yêu cầu tư vấn CareMIL đã được ghi nhận trên bản demo.`;
    contactForm.reset();
  });

  /* ---------- 12. Scroll Reveal & Active Nav Highlight ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  if (orbitalStage) io.observe(orbitalStage);

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      navLinks.forEach((link) => {
        if (link.classList.contains('nav-cta')) return;
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    });
  }, { rootMargin: '-45% 0px -45% 0px' });

  ['home', 'story', 'detail-formula', 'nutrients-map', 'faq'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) sectionObserver.observe(el);
  });
})();
